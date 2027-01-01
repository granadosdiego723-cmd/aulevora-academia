import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import test from 'node:test';
import express, { type NextFunction, type Request, type Response } from 'express';
import {
  COLLECTION_TO_CATALOG_ID,
  COURSE_MODULE_COUNTS,
  ORDERED_COURSE_CODES,
  extractQuizAnswerKey,
  sanitizePublicCourseMarkdown,
  type CollectionQuizId,
} from '../src/server/collectionQuizEngine.ts';
import {
  ALL_COURSES,
  ARCHIVED_COURSES,
  COURSES,
  getCourseById,
  isActiveCourseId,
} from '../src/data/academyData.ts';
import { getDecisionSimulation, getPedagogicalKit } from '../src/data/pedagogicalVisuals.ts';
import { registerCollectionRoutes } from '../src/server/collectionRoutes.ts';
import {
  getRequiredModuleKeys,
  registerFinalCertificationRoutes,
} from '../src/server/finalCertificationRoutes.ts';
import {
  getCohortConfigForCourse,
  getFinalAssessmentUnlockDateIso,
  isFinalAssessmentUnlockedAt,
} from '../src/config/cohortConfig.ts';
import { registerSalesRoutes } from '../src/server/salesRoutes.ts';
import { registerSmartLabRoutes } from '../src/server/smartLabRoutes.ts';
import type {
  AuthenticatedRequest,
  FirestoreCommitWrite,
  FirestoreRestDocument,
  ResolvedAuthContext,
} from '../src/server/firebaseAuthVerify.ts';
import { MemoryRateLimitStore, createRateLimitMiddleware } from '../src/server/rateLimiter.ts';
import {
  calculateStudentProgressPercent,
  getModuleCountForCourse,
  makeCanonicalUnitKey,
  mergeCourseProgressSafely,
} from '../src/utils/progressMerge.ts';
import { extractStudentManualSections } from '../src/utils/courseDocParser.ts';

// Synthetic test personas (zero real student accounts or production data)
const TEST_USERS: Record<string, ResolvedAuthContext> = {
  student_a: {
    uid: 'uid_test_student_a',
    email: 'student.a@test.invalid',
    emailVerified: true,
    displayName: 'Estudiante A (Test)',
    role: 'STUDENT',
    roleSource: 'default_student',
    firestoreProfileRole: 'STUDENT',
    customClaimsDetected: false,
    tokenIssuedAt: new Date().toISOString(),
    status: 'active',
    defaultPortal: 'campus',
    allowedPortals: ['campus'],
    bearerToken: 'token_student_a',
  },
  student_b: {
    uid: 'uid_test_student_b',
    email: 'student.b@test.invalid',
    emailVerified: true,
    displayName: 'Estudiante B (Test)',
    role: 'STUDENT',
    roleSource: 'default_student',
    firestoreProfileRole: 'STUDENT',
    customClaimsDetected: false,
    tokenIssuedAt: new Date().toISOString(),
    status: 'active',
    defaultPortal: 'campus',
    allowedPortals: ['campus'],
    bearerToken: 'token_student_b',
  },
  instructor_ai_only: {
    uid: 'uid_test_instructor_1',
    email: 'instructor.ai@test.invalid',
    emailVerified: true,
    displayName: 'Docente AI (Test)',
    role: 'INSTRUCTOR',
    roleSource: 'firestore_profile',
    firestoreProfileRole: 'INSTRUCTOR',
    customClaimsDetected: false,
    tokenIssuedAt: new Date().toISOString(),
    status: 'active',
    defaultPortal: 'faculty',
    allowedPortals: ['faculty'],
    bearerToken: 'token_instructor_ai',
  },
  super_admin: {
    uid: 'uid_test_super_admin',
    email: 'owner.test@test.invalid',
    emailVerified: true,
    displayName: 'Super Admin (Test)',
    role: 'SUPER_ADMIN',
    roleSource: 'server_owner_policy',
    firestoreProfileRole: 'SUPER_ADMIN',
    customClaimsDetected: false,
    tokenIssuedAt: new Date().toISOString(),
    status: 'active',
    defaultPortal: 'control',
    allowedPortals: ['control', 'admin'],
    bearerToken: 'token_super_admin',
  },
};

function createTestCollectionServer(cohortNow: Date = new Date('2027-02-01T12:00:00-06:00')) {
  const app = express();
  app.use(express.json());

  const persistedAttempts: Array<{
    uid: string;
    courseCode: string;
    quizId: string;
    scorePercent: number;
  }> = [];

  const mockRequireAuth = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();
    const user = Object.values(TEST_USERS).find((u) => u.bearerToken === token);
    if (!user) {
      res.status(401).json({ error: 'Token de sesión inválido o ausente.' });
      return;
    }
    (req as AuthenticatedRequest).rbac = user;
    next();
  };

  const mockRequireFacultyOrAdmin = (req: Request, res: Response, next: NextFunction) => {
    const rbac = (req as AuthenticatedRequest).rbac;
    if (!rbac) {
      res.status(401).json({ error: 'Autenticación requerida.' });
      return;
    }
    if (rbac.role !== 'INSTRUCTOR' && rbac.role !== 'SUPER_ADMIN') {
      res.status(403).json({ error: 'Acceso denegado: requiere rol docente o administrativo.' });
      return;
    }
    next();
  };

  registerCollectionRoutes(app, {
    requireAuth: mockRequireAuth,
    requireFacultyOrAdmin: mockRequireFacultyOrAdmin,
    getCohortNow: () => cohortNow,
    // Instructor is assigned ONLY to NX-AI-101 ('ai-intro-ia-cero')
    checkInstructorCourseAssignment: async (instructorUid, catalogCourseId) => {
      return (
        instructorUid === TEST_USERS.instructor_ai_only.uid &&
        catalogCourseId === COLLECTION_TO_CATALOG_ID['NX-AI-101']
      );
    },
    // Student A is authorized in baseline suite; Student B has 0 authorized courses
    checkStudentCourseAuthorization: async (studentUid) => {
      return studentUid === TEST_USERS.student_a.uid;
    },
    persistQuizAttempt: async (params) => {
      persistedAttempts.push({
        uid: params.uid,
        courseCode: params.courseCode,
        quizId: params.quizId,
        scorePercent: params.scorePercent,
      });
      return { persisted: true, attemptNumber: persistedAttempts.length };
    },
  });

  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'Endpoint de API no encontrado.', code: 'NOT_FOUND' });
  });

  return { app, persistedAttempts };
}

test('Phase 1 & 3: All 9 active courses have valid JSON schemas and 100% extractable server quiz keys', () => {
  const allModuleIds: CollectionQuizId[] = [
    '01_MODULO_1',
    '02_MODULO_2',
    '03_MODULO_3',
    '04_MODULO_4',
    '05_MODULO_5',
    '06_MODULO_6',
  ];

  assert.equal(ORDERED_COURSE_CODES.length, 13, 'Exactly 13 active courses must be registered');

  for (const code of ORDERED_COURSE_CODES) {
    // Validate JSON schema parses cleanly
    const schemaPath = path.resolve(
      process.cwd(),
      'docs/primera-coleccion',
      code,
      'nexus-campus-schema.json'
    );
    const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8')) as Record<string, unknown>;
    assert.ok(schema.title, `${code} schema must have a title`);

    const modCount = COURSE_MODULE_COUNTS[code];
    for (let i = 0; i < modCount; i++) {
      const qid = allModuleIds[i];
      const keys = extractQuizAnswerKey(code, qid);
      const expectedModQ = code === 'NX-NV-101' ? 5 : 10;
      assert.equal(keys.length, expectedModQ, `${code} ${qid} must have ${expectedModQ} answers`);
    }
    const finalKeys = extractQuizAnswerKey(code, 'EXAMEN_FINAL');
    assert.equal(finalKeys.length, 20, `${code} EXAMEN_FINAL must have 20 answers`);
  }
});

test('Commercial Catalog & Privacy: Exactly 11 active programs at $250 MXN, 35 archived preserved, visual kits active, zero founder PII in public source', () => {
  assert.equal(COURSES.length, 13, 'Public catalog must expose exactly 13 active programs');
  assert.equal(ARCHIVED_COURSES.length, 35, 'Legacy 35 courses must remain archived without deletion');
  assert.equal(ALL_COURSES.length, 48);

  const uniqueIds = new Set(COURSES.map((c) => c.id));
  assert.equal(uniqueIds.size, 13, 'No duplicate course IDs');

  for (const c of COURSES) {
    assert.equal(/laboratorio/i.test(c.title), false, `${c.code} title must not contain Laboratorio`);
    assert.ok(c.code.startsWith('AU-'), `${c.code} must use official AU- prefix`);
    assert.equal(c.priceMxn, 250, `${c.code} must be priced at 250 MXN`);
    assert.equal(c.priceLabel, '$250 MXN');
    assert.equal(isActiveCourseId(c.id), true);
    assert.ok(getPedagogicalKit(c.code), `${c.code} must have a visual pedagogical kit`);
    assert.ok(getDecisionSimulation(c.code), `${c.code} must have a discipline-specific decision simulation`);
  }

  // Official AULEVORA logo preserved & zero NEXUS ACADEMY brand in public pages
  assert.equal(fs.existsSync(path.resolve(process.cwd(), 'src/assets/aulevora-logo.jpg')), true);
  assert.equal(fs.existsSync(path.resolve(process.cwd(), 'public/aulevora-logo.jpg')), true);
  for (const rel of ['index.html', 'src/components/Navbar.tsx', 'src/components/Footer.tsx', 'src/pages/HomePage.tsx', 'src/pages/CatalogPage.tsx']) {
    const content = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
    assert.equal(/NEXUS ACADEMY/i.test(content), false, `${rel} must not contain old NEXUS ACADEMY brand`);
  }

  // Archived courses remain resolvable by getCourseById for existing students, but are not active for new enrollment
  const sampleArchived = ARCHIVED_COURSES[0];
  assert.ok(getCourseById(sampleArchived.id));
  assert.equal(isActiveCourseId(sampleArchived.id), false);

  // Confirm founder personal data (name, home address, phone) does NOT appear in public marketing/UI source files
  // (Authorized LFPDPPP legal holder details live exclusively in src/data/legalCatalog.ts per owner request)
  const publicFiles = [
    'index.html',
    'src/pages/HomePage.tsx',
    'src/pages/CatalogPage.tsx',
    'src/pages/CollectionPage.tsx',
    'src/components/Footer.tsx',
    'src/components/Navbar.tsx',
    'src/data/academyData.ts',
  ];
  for (const rel of publicFiles) {
    const content = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
    assert.equal(/Villag[oó]mez/i.test(content), false, `${rel} must not contain founder surname`);
    assert.equal(/Ejido\s*68/i.test(content), false, `${rel} must not contain founder home address`);
  }

  // Verify centralized official WhatsApp config (+52 220 469 8077) and semantic WCAG contrast tokens
  const waConfigText = fs.readFileSync(path.resolve(process.cwd(), 'src/config/aulevoraConfig.ts'), 'utf8');
  assert.match(waConfigText, /OFFICIAL_WHATSAPP_NUMBER\s*=\s*'522204698077'/);
  const cssText = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
  assert.match(cssText, /--text-on-light:/);
  assert.match(cssText, /--text-on-dark:/);
  assert.match(cssText, /--accent-blue:/);
  assert.match(cssText, /--accent-red:/);
});

test('Phase 1: Authorized student endpoints NEVER expose teacher answer keys, inline answers, or internal docs (and unauth/unauthorized are blocked)', async () => {
  const { app } = createTestCollectionServer();
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    // 0. Unauthenticated user receives 401 and unauthorized Student B receives 403
    const unauthDoc = await fetch(`${baseUrl}/api/collection/NX-AI-101/doc/01_MODULO_1`);
    assert.equal(unauthDoc.status, 401);
    const unauthStudentDoc = await fetch(`${baseUrl}/api/collection/NX-AI-101/doc/01_MODULO_1`, {
      headers: { Authorization: `Bearer ${TEST_USERS.student_b.bearerToken}` },
    });
    assert.equal(unauthStudentDoc.status, 403);

    const authHeaders = { Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}` };

    for (const code of ORDERED_COURSE_CODES) {
      // 1. Evaluation doc must NEVER leak teacher answer key or inline answers even to authorized students
      const evalRes = await fetch(
        `${baseUrl}/api/collection/${code}/doc/07_EVALUACIONES_Y_PROYECTO`,
        { headers: authHeaders }
      );
      assert.equal(evalRes.status, 200);
      const evalJson = (await evalRes.json()) as { markdown: string; audience: string };
      assert.equal(evalJson.audience, 'student_authorized');
      assert.equal(
        /^#{2,3}\s+.*clave/im.test(evalJson.markdown),
        false,
        `${code} student eval doc must not contain Section 5 / Clave heading`
      );
      assert.equal(
        /\|\s*\*{0,2}1\*{0,2}\s*\|\s*(?:M1|Módulo 1|\*{0,2}[A-D]\*{0,2})\s*\|/i.test(
          evalJson.markdown
        ),
        false,
        `${code} student eval doc must not contain answer-key table rows`
      );
      assert.equal(
        /respuesta correcta\s*:/i.test(evalJson.markdown),
        false,
        `${code} student eval doc must not contain inline Respuesta correcta`
      );

      // 2. Module docs must strip inline answers inside Parte E
      const modCount = COURSE_MODULE_COUNTS[code];
      for (let m = 1; m <= modCount; m++) {
        const modRes = await fetch(`${baseUrl}/api/collection/${code}/doc/0${m}_MODULO_${m}`, {
          headers: authHeaders,
        });
        assert.equal(modRes.status, 200);
        const modJson = (await modRes.json()) as { markdown: string };
        const partEStart = modJson.markdown.search(/^##\s+E\./im);
        const partE = partEStart >= 0 ? modJson.markdown.slice(partEStart) : '';
        assert.equal(
          /respuesta correcta\s*:/i.test(partE),
          false,
          `${code} M${m} Parte E must not leak Respuesta correcta`
        );
      }

      // 3. Manual strips internal administrative sections
      const manRes = await fetch(`${baseUrl}/api/collection/${code}/doc/00_MANUAL_GENERAL`, {
        headers: authHeaders,
      });
      assert.equal(manRes.status, 200);
      const manJson = (await manRes.json()) as { markdown: string };
      assert.equal(/^##\s+4\.\s*justificaci/im.test(manJson.markdown), false);
      assert.equal(/^##\s+14\.\s*resumen acad/im.test(manJson.markdown), false);
    }

    // 4. Old public matrix/schema URLs must return 404 (moved behind faculty/admin auth)
    const oldMatrix = await fetch(`${baseUrl}/api/collection/matrix`);
    assert.equal(oldMatrix.status, 404);
    const oldSchema = await fetch(`${baseUrl}/api/collection/NX-AI-101/schema`);
    assert.equal(oldSchema.status, 404);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('Public Free Preview: GET /api/collection/:code/preview serves ONLY Lesson 1.1 for all 10 courses without leaking paid lessons or quiz keys', async () => {
  const { app } = createTestCollectionServer();
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    for (const code of ORDERED_COURSE_CODES) {
      const auCode = code.replace(/^NX-/, 'AU-');
      const res = await fetch(`${baseUrl}/api/collection/${auCode}/preview`);
      assert.equal(res.status, 200, `${auCode} preview must return 200`);
      const body = (await res.json()) as {
        code: string;
        officialCode: string;
        isFreePreview: boolean;
        lessonTitle: string;
        previewMarkdown: string;
      };
      assert.equal(body.code, code);
      assert.equal(body.officialCode, auCode);
      assert.equal(body.isFreePreview, true);
      assert.ok(body.previewMarkdown.length >= 400, `${auCode} preview must contain real Lesson 1.1 content`);
      assert.equal(/^###\s+Lecci[oó]n\s+1\.2/im.test(body.previewMarkdown), false, `${auCode} preview must NOT leak Lección 1.2`);
      assert.equal(/^###\s+Lecci[oó]n\s+1\.3/im.test(body.previewMarkdown), false, `${auCode} preview must NOT leak Lección 1.3`);
      assert.equal(/^##\s+E\./im.test(body.previewMarkdown), false, `${auCode} preview must NOT leak Parte E quiz`);
      assert.equal(/respuesta correcta\s*:/i.test(body.previewMarkdown), false, `${auCode} preview must NOT leak answer keys`);
    }

    // Reject unknown / path traversal codes cleanly
    const invalidRes = await fetch(`${baseUrl}/api/collection/AU-INVALID-999/preview`);
    assert.equal(invalidRes.status, 404);
    const traversalRes = await fetch(`${baseUrl}/api/collection/..%2F..%2Fetc/preview`);
    assert.equal(traversalRes.status, 404);

    // Full module document MUST remain strictly paywalled (401 unauth, 403 unpaid)
    assert.equal((await fetch(`${baseUrl}/api/collection/AU-SA-101/doc/01_MODULO_1`)).status, 401);
    assert.equal(
      (
        await fetch(`${baseUrl}/api/collection/AU-SA-101/doc/01_MODULO_1`, {
          headers: { Authorization: `Bearer ${TEST_USERS.student_b.bearerToken}` },
        })
      ).status,
      403
    );
    assert.equal((await fetch(`${baseUrl}/api/collection/AU-AC-101/doc/01_MODULO_1`)).status, 401);
    assert.equal(
      (
        await fetch(`${baseUrl}/api/collection/AU-AC-101/doc/01_MODULO_1`, {
          headers: { Authorization: `Bearer ${TEST_USERS.student_b.bearerToken}` },
        })
      ).status,
      403
    );

    // Firestore rules must include NX-SA-101, NX-AC-101 and hardened formativeActivities subcollection
    const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
    assert.match(rulesText, /'NX-SA-101'/, 'firestore.rules must allow NX-SA-101 in isValidCollectionCode');
    assert.match(rulesText, /'NX-AC-101'/, 'firestore.rules must allow NX-AC-101 in isValidCollectionCode');
    assert.match(rulesText, /match \/formativeActivities\/\{courseCode\}/, 'firestore.rules must guard formativeActivities');
    assert.match(rulesText, /function isValidFormativeActivitiesProgress\(data\)/, 'firestore.rules must validate formativeActivities schema');
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('Phase 1 & 8: RBAC Matrix on protected faculty doc endpoint (Unauth, Student A/B, Assigned vs Unassigned Instructor, Super Admin)', async () => {
  const { app } = createTestCollectionServer();
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    const aiEvalUrl = `${baseUrl}/api/faculty/collection/NX-AI-101/doc/07_EVALUACIONES_Y_PROYECTO`;
    const biEvalUrl = `${baseUrl}/api/faculty/collection/NX-BI-103/doc/07_EVALUACIONES_Y_PROYECTO`;

    // 1. Unauthenticated -> 401
    assert.equal((await fetch(aiEvalUrl)).status, 401);

    // 2. Student A -> 403
    assert.equal(
      (
        await fetch(aiEvalUrl, {
          headers: { Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}` },
        })
      ).status,
      403
    );

    // 3. Student B -> 403
    assert.equal(
      (
        await fetch(aiEvalUrl, {
          headers: { Authorization: `Bearer ${TEST_USERS.student_b.bearerToken}` },
        })
      ).status,
      403
    );

    // 4. Instructor assigned to NX-AI-101 -> 200 on NX-AI-101 (with teacher key), 403 on NX-BI-103
    const instAiRes = await fetch(aiEvalUrl, {
      headers: { Authorization: `Bearer ${TEST_USERS.instructor_ai_only.bearerToken}` },
    });
    assert.equal(instAiRes.status, 200);
    const instAiJson = (await instAiRes.json()) as { markdown: string; audience: string };
    assert.equal(instAiJson.audience, 'faculty_admin_internal');
    assert.equal(/clave de respuestas/i.test(instAiJson.markdown), true);

    const instBiRes = await fetch(biEvalUrl, {
      headers: { Authorization: `Bearer ${TEST_USERS.instructor_ai_only.bearerToken}` },
    });
    assert.equal(instBiRes.status, 403);

    // 5. SUPER_ADMIN -> 200 on all courses + matrix + schema
    const adminBiRes = await fetch(biEvalUrl, {
      headers: { Authorization: `Bearer ${TEST_USERS.super_admin.bearerToken}` },
    });
    assert.equal(adminBiRes.status, 200);

    const adminMatrixRes = await fetch(`${baseUrl}/api/faculty/collection/matrix`, {
      headers: { Authorization: `Bearer ${TEST_USERS.super_admin.bearerToken}` },
    });
    assert.equal(adminMatrixRes.status, 200);

    const adminSchemaRes = await fetch(`${baseUrl}/api/faculty/collection/NX-BI-103/schema`, {
      headers: { Authorization: `Bearer ${TEST_USERS.super_admin.bearerToken}` },
    });
    assert.equal(adminSchemaRes.status, 200);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('Phase 3 & 8: POST /api/collection/:code/submit-quiz enforces auth, validates answers, ignores forged scores, and never leaks correct letters', async () => {
  const { app, persistedAttempts } = createTestCollectionServer();
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    const submitUrl = `${baseUrl}/api/collection/NX-AI-101/submit-quiz`;

    // 1. Unauthenticated rejected -> 401
    const unauth = await fetch(submitUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quizId: '01_MODULO_1', answers: ['A', 'A', 'A', 'A', 'A'] }),
    });
    assert.equal(unauth.status, 401);

    // 2. Invalid quizId / invalid length / invalid option rejected -> 400
    const badQuiz = await fetch(submitUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ quizId: 'FAKE_QUIZ', answers: ['A', 'B', 'C', 'D', 'A'] }),
    });
    assert.equal(badQuiz.status, 400);

    const badLen = await fetch(submitUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ quizId: '01_MODULO_1', answers: ['A', 'B'] }),
    });
    assert.equal(badLen.status, 400);

    const badLetter = await fetch(submitUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        quizId: '01_MODULO_1',
        answers: ['A', 'Z', 'B', 'C', 'D', 'A', 'B', 'C', 'D', 'A'],
      }),
    });
    assert.equal(badLetter.status, 400);

    // 3. Student A sends wrong answers AND attempts to forge scorePercent: 100 & userId: student_b
    const realKey = extractQuizAnswerKey('NX-AI-101', '01_MODULO_1');
    const allWrong = realKey.map((k) => (k === 'A' ? 'D' : 'A'));
    const forgedAttempt = await fetch(submitUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        quizId: '01_MODULO_1',
        answers: allWrong,
        scorePercent: 100,
        passed: true,
        userId: TEST_USERS.student_b.uid,
      }),
    });
    assert.equal(forgedAttempt.status, 200);
    const forgedBody = (await forgedAttempt.json()) as Record<string, unknown>;
    assert.equal(forgedBody.scorePercent, 0);
    assert.equal(forgedBody.correctCount, 0);
    assert.equal(forgedBody.passed, false);
    assert.equal(forgedBody.officialGradeAffected, false);
    assert.equal(forgedBody.evaluationType, 'formative_self_assessment');
    // Must never return correct answer letters
    assert.equal(JSON.stringify(forgedBody).includes('correctAnswer'), false);
    // Persisted strictly under Student A's verified UID, ignoring body.userId
    assert.equal(persistedAttempts[0].uid, TEST_USERS.student_a.uid);
    assert.equal(persistedAttempts[0].scorePercent, 0);

    // 4. Unauthorized Student B is rejected (403); authorized Student A submits all correct answers for EXAMEN_FINAL (20 Qs)
    const finalKey = extractQuizAnswerKey('NX-AI-101', 'EXAMEN_FINAL');
    const unauthFinalAttempt = await fetch(submitUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TEST_USERS.student_b.bearerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ quizId: 'EXAMEN_FINAL', answers: finalKey }),
    });
    assert.equal(unauthFinalAttempt.status, 403);

    const finalAttempt = await fetch(submitUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ quizId: 'EXAMEN_FINAL', answers: finalKey }),
    });
    assert.equal(finalAttempt.status, 200);
    const finalBody = (await finalAttempt.json()) as Record<string, unknown>;
    assert.equal(finalBody.scorePercent, 100);
    assert.equal(finalBody.correctCount, 20);
    assert.equal(finalBody.passed, true);
    assert.equal(persistedAttempts[1].uid, TEST_USERS.student_a.uid);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('Phase 2, 4 & 5: Firestore Rules, Storage Rules, and Firebase Client Privacy Guards', () => {
  const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
  const rules = fs.readFileSync(rulesPath, 'utf8');

  // Verify strict owner isolation & immutability in courseProgress
  assert.match(rules, /match \/courseProgress\/\{courseCode\}/);
  assert.match(rules, /incoming\(\)\.userId == existing\(\)\.userId/);
  assert.match(rules, /incoming\(\)\.courseCode == existing\(\)\.courseCode/);
  assert.match(rules, /incoming\(\)\.createdAt == existing\(\)\.createdAt/);
  assert.match(rules, /function isValidQuizScoresMap\(scores\)/);
  assert.match(rules, /function isValidCompletedUnitsList\(units\)/);
  assert.match(rules, /match \/quizAttempts\/\{attemptId\}/);
  assert.match(rules, /allow update, delete: if false;/);

  // Verify users/{userId} update blocks email spoofing and role self-escalation
  assert.match(rules, /incoming\(\)\.email\.lower\(\) == request\.auth\.token\.email\.lower\(\)/);

  // Verify legalDocuments public reads filter drafts
  assert.match(
    rules,
    /allow get: if isValidLegalSlug\(docSlug\) && \(isSuperAdmin\(\) \|\| existing\(\)\.status == 'published'\);/
  );
  assert.match(
    rules,
    /allow list: if isSuperAdmin\(\) \|\| existing\(\)\.status == 'published';/
  );

  // Verify storage.rules enforces global default-deny
  const storageRules = fs.readFileSync(path.resolve(process.cwd(), 'storage.rules'), 'utf8');
  assert.match(storageRules, /allow read, write: if false;/);

  // Verify firebase.ts handleFirestoreError does NOT log email or providerInfo
  const firebaseClient = fs.readFileSync(
    path.resolve(process.cwd(), 'src/services/firebase.ts'),
    'utf8'
  );
  assert.equal(firebaseClient.includes('providerData'), false);
  assert.equal(firebaseClient.includes('providerInfo'), false);
  assert.match(firebaseClient, /correlationId/);
});

test('Phase 6 & 7: Production Server Security Headers, Structured JSON Errors, HTTP 404, and Separated Rate Limiting', async () => {
  const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const srv = spawn(npxCmd, ['tsx', 'server.ts'], {
    env: { ...process.env, NODE_ENV: 'production', PORT: '3458' },
    stdio: 'ignore',
    shell: process.platform === 'win32',
  });

  const base = 'http://127.0.0.1:3458';
  try {
    let healthy = false;
    for (let i = 0; i < 25; i++) {
      try {
        const r = await fetch(`${base}/api/health`);
        if (r.ok) {
          healthy = true;
          break;
        }
      } catch {
        // retry while server boots
      }
      await new Promise((r) => setTimeout(r, 350));
    }
    assert.equal(healthy, true, 'Production server should boot cleanly');

    // 1. Security headers + HSTS over reverse proxy
    const homeRes = await fetch(`${base}/`, { headers: { 'X-Forwarded-Proto': 'https' } });
    assert.equal(homeRes.status, 200);
    assert.equal(homeRes.headers.get('x-powered-by'), null);
    assert.equal(homeRes.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(homeRes.headers.get('x-frame-options'), 'DENY');
    assert.equal(homeRes.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    assert.equal(homeRes.headers.get('cross-origin-opener-policy'), 'same-origin-allow-popups');
    assert.equal(
      homeRes.headers.get('strict-transport-security'),
      'max-age=31536000; includeSubDomains'
    );
    assert.ok(homeRes.headers.get('content-security-policy')?.includes("frame-ancestors 'none'"));
    assert.ok(homeRes.headers.get('permissions-policy')?.includes('camera=()'));

    // 2. Real HTTP 404 on unknown web path and JSON 404 on unknown API path
    const web404 = await fetch(`${base}/ruta-que-no-existe-404`);
    assert.equal(web404.status, 404);
    const api404 = await fetch(`${base}/api/endpoint-inexistente`);
    assert.equal(api404.status, 404);
    const api404Json = (await api404.json()) as { code?: string };
    assert.equal(api404Json.code, 'NOT_FOUND');

    // 3. Structured JSON 400 on malformed JSON (NO HTML, NO stack trace)
    const badJson = await fetch(`${base}/api/assistant`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{invalid json',
    });
    assert.equal(badJson.status, 400);
    assert.ok(badJson.headers.get('content-type')?.includes('application/json'));
    const badJsonBody = (await badJson.json()) as { code?: string; requestId?: string };
    assert.equal(badJsonBody.code, 'INVALID_JSON');
    assert.ok(badJsonBody.requestId);

    // 4. Legitimate GET status checks are NOT throttled (30 consecutive GETs -> all 200)
    for (let i = 0; i < 30; i++) {
      const r = await fetch(`${base}/api/assistant/status`);
      assert.equal(r.status, 200, `GET status #${i + 1} should never be rate-limited`);
    }

    // 5. POST /api/assistant AI generation IS rate-limited (limit 20/min; bad JSON above already used 1 slot)
    let hit429 = false;
    let retryAfter = '';
    for (let i = 0; i < 22; i++) {
      const r = await fetch(`${base}/api/assistant`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'Hola' }),
      });
      if (r.status === 429) {
        hit429 = true;
        retryAfter = r.headers.get('retry-after') || '';
        const body = (await r.json()) as { code?: string };
        assert.equal(body.code, 'RATE_LIMITED');
        break;
      }
    }
    assert.equal(hit429, true, 'POST /api/assistant must return 429 when AI quota exceeded');
    assert.ok(Number(retryAfter) >= 1, '429 response must include Retry-After header');
  } finally {
    srv.kill();
  }
});

test('Phase 7: Rate limiter unit check for separated buckets', async () => {
  const store = new MemoryRateLimitStore();
  const mw = createRateLimitMiddleware({
    store,
    bucket: 'test_bucket',
    maxRequests: 2,
    windowMs: 60_000,
    methods: ['POST'],
  });
  assert.equal(typeof mw, 'function');
  const d1 = await store.increment('k1', 2, 60_000);
  const d2 = await store.increment('k1', 2, 60_000);
  const d3 = await store.increment('k1', 2, 60_000);
  assert.equal(d1.allowed, true);
  assert.equal(d2.allowed, true);
  assert.equal(d3.allowed, false);
});

test('Phase 1 unit check: sanitizePublicCourseMarkdown strips inline answers & teacher key', () => {
  const sample = [
    '## 4. Examen final integrador (20 preguntas)',
    '### Pregunta 1',
    'Enunciado...',
    '- A) Uno',
    '- B) Dos',
    '- **Respuesta correcta:** **B**',
    '- **Explicación de por qué es correcta:** Porque sí.',
    '## 5. Clave de respuestas separada para el equipo docente',
    '| 1 | B |',
  ].join('\n');
  const cleaned = sanitizePublicCourseMarkdown('07_EVALUACIONES_Y_PROYECTO', sample);
  assert.equal(cleaned.includes('Clave de respuestas'), false);
  assert.equal(cleaned.includes('Respuesta correcta'), false);
  assert.equal(cleaned.includes('Enunciado...'), true);
});

test('Phase 4 & Persistence: Idempotent progress merge preserves multi-device progress, blocks duplicates, and prevents stale offline overwrites', () => {
  // 1. Canonical unit key validation
  assert.equal(makeCanonicalUnitKey('01_MODULO_1', 2), '01_MODULO_1::u2');
  assert.equal(makeCanonicalUnitKey('FAKE_MOD', 0), null);
  assert.equal(makeCanonicalUnitKey('01_MODULO_1', 99), null);

  // 2. Multi-device union merge + deduplication (Device A completed M1::u1, Device B offline completed M1::u2 + duplicate M1::u1)
  const cloud = {
    completedUnits: ['01_MODULO_1::u1'],
    visitedUnits: ['01_MODULO_1::u0', '01_MODULO_1::u1'],
    completedModules: ['01_MODULO_1'],
    quizScores: { '01_MODULO_1': 80 },
    lastArea: '02_MODULO_2',
    lastSubtopicIndex: 3,
    readingMode: 'subtopics' as const,
    projectNotes: 'Nota más reciente guardada en la nube desde Laptop A.',
    projectSubmissionUrl: 'https://drive.google.com/file/d/cloud-latest',
    updatedAtMs: 2_000_000,
  };
  const olderOffline = {
    completedUnits: ['01_MODULO_1::u1', '01_MODULO_1::u2', 'INVALID_KEY'],
    visitedUnits: ['01_MODULO_1::u2'],
    completedModules: ['01_MODULO_1', '02_MODULO_2', 'HACKED_MOD'],
    quizScores: { '01_MODULO_1': 100, HACK: 999 }, // must NOT overwrite authoritative cloud quizScores
    lastArea: '01_MODULO_1',
    lastSubtopicIndex: 0,
    readingMode: 'full' as const,
    projectNotes: 'Borrador viejo offline',
    projectSubmissionUrl: 'javascript:alert(1)',
    updatedAtMs: 1_000_000,
  };

  const merged = mergeCourseProgressSafely(cloud, olderOffline);
  // Union of valid units/modules without duplicates or invalid entries
  assert.deepEqual(merged.completedUnits, ['01_MODULO_1::u1', '01_MODULO_1::u2']);
  assert.deepEqual(merged.completedModules, ['01_MODULO_1', '02_MODULO_2']);
  // Cloud quizScores preserved intact
  assert.deepEqual(merged.quizScores, { '01_MODULO_1': 80 });
  // Newer cloud scalar fields preserved over older offline cache
  assert.equal(merged.lastArea, '02_MODULO_2');
  assert.equal(merged.lastSubtopicIndex, 3);
  assert.equal(merged.projectNotes, cloud.projectNotes);
  assert.equal(merged.projectSubmissionUrl, cloud.projectSubmissionUrl);
  // Progress strictly bounded 0..100
  assert.ok(merged.progressPercent >= 0 && merged.progressPercent <= 100);
  assert.equal(
    calculateStudentProgressPercent(
      ['01_MODULO_1', '02_MODULO_2', '03_MODULO_3', '04_MODULO_4', '05_MODULO_5', '06_MODULO_6'],
      {
        '01_MODULO_1': 100,
        '02_MODULO_2': 100,
        '03_MODULO_3': 100,
        '04_MODULO_4': 100,
        '05_MODULO_5': 100,
        '06_MODULO_6': 100,
        EXAMEN_FINAL: 100,
      },
      'Reflexión completa de más de veinte caracteres.',
      'https://drive.google.com/ok'
    ),
    100
  );
  // All 8 official courses (including AU-BI-102, AU-WR-101, AU-AV-101) now have exactly 6 modules
  assert.equal(getModuleCountForCourse('NX-WR-101'), 6);
  assert.equal(getModuleCountForCourse('AU-BI-102'), 6);
  assert.equal(getModuleCountForCourse('AU-AV-101'), 6);
  assert.equal(
    calculateStudentProgressPercent(
      ['01_MODULO_1', '02_MODULO_2', '03_MODULO_3', '04_MODULO_4', '05_MODULO_5', '06_MODULO_6'],
      {
        '01_MODULO_1': 100,
        '02_MODULO_2': 100,
        '03_MODULO_3': 100,
        '04_MODULO_4': 100,
        '05_MODULO_5': 100,
        '06_MODULO_6': 100,
        EXAMEN_FINAL: 100,
      },
      '',
      '',
      6
    ),
    100
  );
});

test('UX Integrity: Student course manual sections are numbered sequentially 1..9 without skipping 9/10 across all 5 courses', () => {
  for (const code of ORDERED_COURSE_CODES) {
    const raw = fs.readFileSync(
      path.resolve(process.cwd(), 'docs/primera-coleccion', code, '00_MANUAL_GENERAL.md'),
      'utf8'
    );
    const sanitized = sanitizePublicCourseMarkdown('00_MANUAL_GENERAL', raw);
    const sections = extractStudentManualSections(sanitized);
    assert.deepEqual(
      sections.map((s) => s.studentOrder),
      [1, 2, 3, 4, 5, 6, 7, 8, 9],
      `${code} overview pills must be sequential 1..9`
    );
  }
});

test('AULEVORA Scenarios A-G: Manual sales, payment verification, pending account linking, email mismatch block, multi-course isolation, direct tampering denial, and progress-preserving revocation', async () => {
  // In-memory Firestore mock simulating documents/{relativePath}
  const store = new Map<string, FirestoreRestDocument>();

  const extractRelPath = (fullName: string): string => {
    const marker = '/documents/';
    const idx = fullName.indexOf(marker);
    return idx >= 0 ? fullName.slice(idx + marker.length) : fullName;
  };

  // Seed synthetic Student A and Student B accounts (zero real student data)
  store.set(`users/${TEST_USERS.student_a.uid}`, {
    fields: {
      uid: { stringValue: TEST_USERS.student_a.uid },
      displayName: { stringValue: TEST_USERS.student_a.displayName },
      email: { stringValue: TEST_USERS.student_a.email },
      role: { stringValue: 'STUDENT' },
      status: { stringValue: 'active' },
    },
  });
  store.set(`users/${TEST_USERS.student_b.uid}`, {
    fields: {
      uid: { stringValue: TEST_USERS.student_b.uid },
      displayName: { stringValue: TEST_USERS.student_b.displayName },
      email: { stringValue: TEST_USERS.student_b.email },
      role: { stringValue: 'STUDENT' },
      status: { stringValue: 'active' },
    },
  });
  // Seed historical progress for Student A in NX-WR-101 to prove Scenario G preserves it
  store.set(`users/${TEST_USERS.student_a.uid}/courseProgress/NX-WR-101`, {
    fields: {
      userId: { stringValue: TEST_USERS.student_a.uid },
      courseCode: { stringValue: 'NX-WR-101' },
      progressPercent: { integerValue: '40' },
    },
  });

  const mockGet = async (relPath: string): Promise<FirestoreRestDocument | null> => {
    return store.get(relPath) ?? null;
  };

  const mockCommit = async (writes: FirestoreCommitWrite[]): Promise<void> => {
    for (const w of writes) {
      if (!w.update) continue;
      const rel = extractRelPath(w.update.name);
      const prev = store.get(rel);
      const mergedFields = {
        ...(prev?.fields ?? {}),
        ...(w.update.fields ?? {}),
      };
      store.set(rel, { name: w.update.name, fields: mergedFields });
    }
  };

  const mockDelete = async (relPath: string): Promise<void> => {
    store.delete(relPath);
  };

  const app = express();
  app.use(express.json());

  const mockAuth = (req: Request, res: Response, next: NextFunction) => {
    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
    const user = Object.values(TEST_USERS).find((u) => u.bearerToken === token);
    if (!user) {
      res.status(401).json({ error: 'No autenticado.' });
      return;
    }
    (req as AuthenticatedRequest).rbac = user;
    next();
  };

  const mockSuperAdmin = (req: Request, res: Response, next: NextFunction) => {
    if ((req as AuthenticatedRequest).rbac?.role !== 'SUPER_ADMIN') {
      res.status(403).json({ error: 'Solo SUPER_ADMIN.' });
      return;
    }
    next();
  };

  registerSalesRoutes(app, {
    requireAuth: mockAuth,
    requireSuperAdmin: mockSuperAdmin,
    firestoreGet: mockGet,
    firestoreCommit: mockCommit,
    firestoreDelete: mockDelete,
  });

  registerCollectionRoutes(app, {
    requireAuth: mockAuth,
    requireFacultyOrAdmin: mockSuperAdmin,
    getCohortNow: () => new Date('2027-02-01T12:00:00-06:00'),
    checkStudentCourseAuthorization: async (studentUid, catalogCourseId) => {
      const doc = store.get(`users/${studentUid}/authorizedCourses/${catalogCourseId}`);
      const statusField = doc?.fields?.status;
      return Boolean(statusField && 'stringValue' in statusField && statusField.stringValue === 'active');
    },
  });

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  const adminHeaders = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${TEST_USERS.super_admin.bearerToken}`,
  };
  const studentAHeaders = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}`,
  };
  const studentBHeaders = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${TEST_USERS.student_b.bearerToken}`,
  };

  try {
    // Payment Links CRUD + card/CVV guard
    const plRes = await fetch(`${baseUrl}/api/admin/payment-links`, {
      method: 'POST',
      headers: adminHeaders,
      body: JSON.stringify({
        providerName: 'Mercado Pago',
        paymentUrl: 'https://mpago.la/test-nx-wr-101',
        courseId: 'med-novelas-con-ia',
        priceMxn: 250,
        acceptedMethods: 'Tarjeta y Transferencia',
        status: 'active',
        notes: 'Enlace prueba MXN',
      }),
    });
    assert.equal(plRes.status, 200);

    // Scenario F (Admin tampering): Student cannot access admin sales routes
    const studentAdminAttempt = await fetch(`${baseUrl}/api/admin/sales-requests`, {
      method: 'POST',
      headers: studentAHeaders,
      body: JSON.stringify({
        studentName: 'Hack',
        studentEmail: TEST_USERS.student_a.email,
        courseId: 'med-novelas-con-ia',
      }),
    });
    assert.equal(studentAdminAttempt.status, 403);

    // Create sales request for Student A on NX-WR-101 ($250 MXN)
    const createSaleA = await fetch(`${baseUrl}/api/admin/sales-requests`, {
      method: 'POST',
      headers: adminHeaders,
      body: JSON.stringify({
        studentName: 'Estudiante A (Test)',
        studentEmail: TEST_USERS.student_a.email.toUpperCase(), // normalized lowercase
        courseId: 'med-novelas-con-ia',
        agreedPriceMxn: 250,
        paymentMethod: 'Tarjeta (enlace externo)',
        paymentReference: 'MP-REF-001',
        exemptionAuthorized: false,
        notes: 'WhatsApp',
      }),
    });
    assert.equal(createSaleA.status, 201);
    const saleA = (await createSaleA.json()) as { id: string; studentEmail: string };
    assert.equal(saleA.studentEmail, TEST_USERS.student_a.email);

    // Scenario D: Unconfirmed payment -> grant-access MUST be rejected (400), Student A stays 403
    const grantUnconfirmed = await fetch(
      `${baseUrl}/api/admin/sales-requests/${saleA.id}/grant-access`,
      {
        method: 'POST',
        headers: adminHeaders,
        body: JSON.stringify({ studentUid: TEST_USERS.student_a.uid }),
      }
    );
    assert.equal(grantUnconfirmed.status, 400);
    assert.equal(
      (await fetch(`${baseUrl}/api/collection/NX-WR-101/doc/01_MODULO_1`, { headers: studentAHeaders })).status,
      403
    );

    // Confirm payment manually
    const confirmPayA = await fetch(`${baseUrl}/api/admin/sales-requests/${saleA.id}/payment`, {
      method: 'PATCH',
      headers: adminHeaders,
      body: JSON.stringify({ paymentStatus: 'confirmed', paymentReference: 'MP-REF-001-OK' }),
    });
    assert.equal(confirmPayA.status, 200);

    // Scenario C: Email mismatch (trying to link Student B's UID to Student A's purchase) -> 409 EMAIL_MISMATCH
    const mismatchGrant = await fetch(
      `${baseUrl}/api/admin/sales-requests/${saleA.id}/grant-access`,
      {
        method: 'POST',
        headers: adminHeaders,
        body: JSON.stringify({ studentUid: TEST_USERS.student_b.uid }),
      }
    );
    assert.equal(mismatchGrant.status, 409);
    const mismatchJson = (await mismatchGrant.json()) as { code: string };
    assert.equal(mismatchJson.code, 'EMAIL_MISMATCH');

    // Scenario B: Account not yet registered -> grant without UID returns 202 (acceso_pendiente_cuenta)
    const pendingGrant = await fetch(
      `${baseUrl}/api/admin/sales-requests/${saleA.id}/grant-access`,
      {
        method: 'POST',
        headers: adminHeaders,
        body: JSON.stringify({ studentUid: '' }),
      }
    );
    assert.equal(pendingGrant.status, 202);
    const pendingJson = (await pendingGrant.json()) as { accessStatus: string };
    assert.equal(pendingJson.accessStatus, 'acceso_pendiente_cuenta');

    // Scenario A: Verified match -> CONCEDER ACCESO for Student A on NX-WR-101 ONLY
    const grantA = await fetch(`${baseUrl}/api/admin/sales-requests/${saleA.id}/grant-access`, {
      method: 'POST',
      headers: adminHeaders,
      body: JSON.stringify({ studentUid: TEST_USERS.student_a.uid }),
    });
    assert.equal(grantA.status, 200);

    // Student A can access AU-WR-101 & legacy NX-WR-101 (200) but is DENIED AU-AI-101 (403)
    assert.equal(
      (await fetch(`${baseUrl}/api/collection/AU-WR-101/doc/01_MODULO_1`, { headers: studentAHeaders })).status,
      200
    );
    assert.equal(
      (await fetch(`${baseUrl}/api/collection/NX-WR-101/doc/01_MODULO_1`, { headers: studentAHeaders })).status,
      200
    );
    assert.equal(
      (await fetch(`${baseUrl}/api/collection/AU-AI-101/doc/01_MODULO_1`, { headers: studentAHeaders })).status,
      403
    );

    // Scenario F: Student B cannot access NX-WR-101, and Student A cannot submit quiz on unauthorized NX-AI-101
    assert.equal(
      (await fetch(`${baseUrl}/api/collection/NX-WR-101/doc/01_MODULO_1`, { headers: studentBHeaders })).status,
      403
    );
    assert.equal(
      (
        await fetch(`${baseUrl}/api/collection/NX-AI-101/submit-quiz`, {
          method: 'POST',
          headers: studentAHeaders,
          body: JSON.stringify({ quizId: '01_MODULO_1', answers: ['A', 'B', 'C', 'D', 'A'] }),
        })
      ).status,
      403
    );

    // Scenario E: Grant a second course (NX-AI-101) to Student A -> sees both NX-WR-101 & NX-AI-101, denied NX-AV-101
    const createSaleA2 = await fetch(`${baseUrl}/api/admin/sales-requests`, {
      method: 'POST',
      headers: adminHeaders,
      body: JSON.stringify({
        studentName: 'Estudiante A (Test)',
        studentEmail: TEST_USERS.student_a.email,
        courseId: 'ai-intro-ia-cero',
        agreedPriceMxn: 250,
        paymentMethod: 'Transferencia bancaria',
        paymentReference: 'SPEI-9988',
        exemptionAuthorized: false,
        notes: 'Segundo curso',
      }),
    });
    const saleA2 = (await createSaleA2.json()) as { id: string };
    await fetch(`${baseUrl}/api/admin/sales-requests/${saleA2.id}/payment`, {
      method: 'PATCH',
      headers: adminHeaders,
      body: JSON.stringify({ paymentStatus: 'confirmed' }),
    });
    const grantA2 = await fetch(`${baseUrl}/api/admin/sales-requests/${saleA2.id}/grant-access`, {
      method: 'POST',
      headers: adminHeaders,
      body: JSON.stringify({ studentUid: TEST_USERS.student_a.uid }),
    });
    assert.equal(grantA2.status, 200);
    assert.equal(
      (await fetch(`${baseUrl}/api/collection/NX-AI-101/doc/01_MODULO_1`, { headers: studentAHeaders })).status,
      200
    );
    assert.equal(
      (await fetch(`${baseUrl}/api/collection/NX-AV-101/doc/01_MODULO_1`, { headers: studentAHeaders })).status,
      403
    );

    // Scenario G: Revoke NX-WR-101 -> content immediately returns 403, historical courseProgress stays intact!
    const revokeA = await fetch(
      `${baseUrl}/api/admin/sales-requests/${saleA.id}/revoke-access`,
      {
        method: 'POST',
        headers: adminHeaders,
        body: JSON.stringify({ reason: 'Reembolso solicitado' }),
      }
    );
    assert.equal(revokeA.status, 200);
    assert.equal(
      (await fetch(`${baseUrl}/api/collection/NX-WR-101/doc/01_MODULO_1`, { headers: studentAHeaders })).status,
      403
    );
    assert.ok(
      store.has(`users/${TEST_USERS.student_a.uid}/courseProgress/NX-WR-101`),
      'Historical courseProgress MUST be preserved after access revocation'
    );

    // Verify firestore.rules enforces AULEVORA collections & legacy USD preservation
    const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
    assert.match(rulesText, /match \/paymentLinks\/\{linkId\}/);
    assert.match(rulesText, /match \/paymentSettings\/\{settingId\}/);
    assert.match(rulesText, /match \/salesRequests\/\{requestId\}/);
    assert.match(rulesText, /data\.currency == 'MXN'/);
    assert.match(rulesText, /data\.currency == 'USD'/);
    assert.match(rulesText, /isAuthorizedStudentForCourse\(incoming\(\)\.catalogCourseId\)/);

    // Verify public store config exposes active checkout link without leaking admin secrets
    const storeRes = await fetch(`${baseUrl}/api/store/config`);
    assert.equal(storeRes.status, 200);
    const storeJson = (await storeRes.json()) as {
      whatsappNumber: string;
      checkoutLinks: Record<string, { paymentUrl: string; priceMxn: number }>;
    };
    assert.equal(storeJson.checkoutLinks['AU-WR-101']?.paymentUrl, 'https://mpago.la/test-nx-wr-101');
    assert.equal(storeJson.checkoutLinks['AU-WR-101']?.priceMxn, 250);

    // Deleting a payment link MUST immediately clear it from public /api/store/config
    const plJson = (await plRes.json()) as { id: string };
    const delRes = await fetch(`${baseUrl}/api/admin/payment-links/${encodeURIComponent(plJson.id)}`, {
      method: 'DELETE',
      headers: adminHeaders,
    });
    assert.equal(delRes.status, 200);
    const storeAfterDelete = (await (await fetch(`${baseUrl}/api/store/config`)).json()) as {
      checkoutLinks: Record<string, unknown>;
    };
    assert.equal(storeAfterDelete.checkoutLinks['AU-WR-101'], undefined);

    // Verify unconfigured payment webhook returns 503 (never accepts unsigned browser payloads)
    const unsignedWebhook = await fetch(`${baseUrl}/api/webhooks/payments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        paymentId: 'pay_test_1',
        status: 'approved',
        currency: 'MXN',
        amountMxn: 250,
        studentUid: TEST_USERS.student_a.uid,
        studentEmail: TEST_USERS.student_a.email,
        courseId: 'ai-intro-ia-cero',
      }),
    });
    assert.equal(unsignedWebhook.status, 503);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('AULEVORA Payment Webhook: Enforces HMAC-SHA256 signature, rejects tampered/pending payments, guarantees idempotency, and revokes on refund', async () => {
  const cryptoMod = await import('node:crypto');
  const webhookSecret = 'test_webhook_secret_32_bytes_minimum_value';
  const grantedCalls: Array<{ paymentId: string; studentUid: string; courseCode: string }> = [];
  const revokedCalls: Array<{ paymentId: string; studentUid: string; courseCode: string }> = [];

  const app = express();
  app.use(express.json());
  registerSalesRoutes(app, {
    webhookSecret,
    onWebhookGrantAccess: async (params) => {
      grantedCalls.push({
        paymentId: params.paymentId,
        studentUid: params.studentUid,
        courseCode: params.courseCode,
      });
    },
    onWebhookRevokeAccess: async (params) => {
      revokedCalls.push({
        paymentId: params.paymentId,
        studentUid: params.studentUid,
        courseCode: params.courseCode,
      });
    },
  });

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  const signPayload = (body: Record<string, unknown>) =>
    cryptoMod.createHmac('sha256', webhookSecret).update(JSON.stringify(body)).digest('hex');

  try {
    const validPayload = {
      paymentId: 'mp_tx_2026_001',
      status: 'approved',
      currency: 'MXN',
      amountMxn: 250,
      studentUid: TEST_USERS.student_a.uid,
      studentEmail: TEST_USERS.student_a.email,
      courseId: 'ai-intro-ia-cero',
      provider: 'mercadopago',
    };

    // 1. Missing signature -> 401
    assert.equal(
      (
        await fetch(`${baseUrl}/api/webhooks/payments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(validPayload),
        })
      ).status,
      401
    );

    // 2. Invalid signature -> 401
    assert.equal(
      (
        await fetch(`${baseUrl}/api/webhooks/payments`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Aulevora-Signature': 'forged_sig',
          },
          body: JSON.stringify(validPayload),
        })
      ).status,
      401
    );

    // 3. Pending payment with valid signature -> 200 but granted: false
    const pendingPayload = { ...validPayload, paymentId: 'mp_tx_pending', status: 'pending' };
    const pendingRes = await fetch(`${baseUrl}/api/webhooks/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Aulevora-Signature': signPayload(pendingPayload),
      },
      body: JSON.stringify(pendingPayload),
    });
    assert.equal(pendingRes.status, 200);
    assert.equal(((await pendingRes.json()) as { granted: boolean }).granted, false);
    assert.equal(grantedCalls.length, 0);

    // 4. Valid approved payment -> 200 granted: true
    const okRes = await fetch(`${baseUrl}/api/webhooks/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Aulevora-Signature': signPayload(validPayload),
      },
      body: JSON.stringify(validPayload),
    });
    assert.equal(okRes.status, 200);
    assert.equal(grantedCalls.length, 1);
    assert.equal(grantedCalls[0].courseCode, 'AU-AI-101');

    // 5. Duplicate webhook replay -> 200 duplicate: true, does NOT grant twice
    const dupRes = await fetch(`${baseUrl}/api/webhooks/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Aulevora-Signature': signPayload(validPayload),
      },
      body: JSON.stringify(validPayload),
    });
    assert.equal(dupRes.status, 200);
    assert.equal(((await dupRes.json()) as { duplicate: boolean }).duplicate, true);
    assert.equal(grantedCalls.length, 1);

    // 6. Refund webhook -> 200 revoked: true, invokes onWebhookRevokeAccess
    const refundPayload = { ...validPayload, status: 'refunded' };
    const refundRes = await fetch(`${baseUrl}/api/webhooks/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Aulevora-Signature': signPayload(refundPayload),
      },
      body: JSON.stringify(refundPayload),
    });
    assert.equal(refundRes.status, 200);
    assert.equal(((await refundRes.json()) as { revoked: boolean }).revoked, true);
    assert.equal(revokedCalls.length, 1);
    assert.equal(revokedCalls[0].courseCode, 'AU-AI-101');

    // 7. Expired Stripe signature timestamp (>5 min old) MUST be rejected with 401
    const oldTs = Math.floor(Date.now() / 1000) - 600;
    const expiredBody = JSON.stringify({ ...validPayload, paymentId: 'stripe_expired_001' });
    const expiredV1 = cryptoMod
      .createHmac('sha256', webhookSecret)
      .update(`${oldTs}.${expiredBody}`)
      .digest('hex');
    const expiredRes = await fetch(`${baseUrl}/api/webhooks/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'stripe-signature': `t=${oldTs},v1=${expiredV1}`,
      },
      body: expiredBody,
    });
    assert.equal(expiredRes.status, 401);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('AULEVORA Admin Payment Links Hardening: blocks internal SSRF URLs, card PAN/CVV in notes, and general_default ID collision', async () => {
  const app = express();
  app.use(express.json());
  const mockAuth = (req: Request, _res: Response, next: NextFunction) => {
    (req as AuthenticatedRequest).rbac = TEST_USERS.super_admin;
    next();
  };
  const mockSuperAdmin = (_req: Request, _res: Response, next: NextFunction) => next();
  registerSalesRoutes(app, {
    requireAuth: mockAuth,
    requireSuperAdmin: mockSuperAdmin,
    firestoreGet: async () => null,
    firestoreCommit: async () => {},
  });
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    const basePayload = {
      providerName: 'Mercado Pago',
      paymentUrl: 'https://mpago.la/ok',
      courseId: 'ai-intro-ia-cero',
      priceMxn: 250,
      acceptedMethods: 'Tarjeta',
      status: 'active',
      notes: 'Enlace válido',
    };

    // 1. Internal/SSRF host rejected -> 400
    const ssrfRes = await fetch(`${baseUrl}/api/admin/payment-links`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...basePayload, paymentUrl: 'https://169.254.169.254/latest/meta-data' }),
    });
    assert.equal(ssrfRes.status, 400);

    // 2. Card PAN / CVV in notes rejected -> 400
    const panRes = await fetch(`${baseUrl}/api/admin/payment-links`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...basePayload, notes: 'CVV 123 tarjeta 4111 1111 1111 1111' }),
    });
    assert.equal(panRes.status, 400);

    // 3. Reserved general_default ID collision rejected -> 400
    const reservedRes = await fetch(`${baseUrl}/api/admin/payment-links`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...basePayload, id: 'general_default' }),
    });
    assert.equal(reservedRes.status, 400);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('AULEVORA Final Assessment: last-week release is enforced by GET and POST server routes, including on_start module overrides', async () => {
  const cohortWithEarlyModules = getCohortConfigForCourse('AU-AI-101', 'on_start');
  const cohortStartMs = Date.parse(cohortWithEarlyModules.startDate);
  const finalUnlockMs = Date.parse(getFinalAssessmentUnlockDateIso(cohortWithEarlyModules));
  assert.equal(isFinalAssessmentUnlockedAt(cohortWithEarlyModules, cohortStartMs), false);
  assert.equal(isFinalAssessmentUnlockedAt(cohortWithEarlyModules, finalUnlockMs - 1), false);
  assert.equal(isFinalAssessmentUnlockedAt(cohortWithEarlyModules, finalUnlockMs), true);
  assert.equal(getFinalAssessmentUnlockDateIso(cohortWithEarlyModules), cohortWithEarlyModules.class3Date);

  const courseCode = 'NX-AI-101';
  const completedModules = getRequiredModuleKeys(courseCode);
  let cohortNow = new Date('2027-01-30T09:59:59-06:00');
  let persistCalls = 0;

  const app = express();
  app.use(express.json());
  registerFinalCertificationRoutes(app, {
    getNow: () => new Date(cohortNow),
    requireAuth: (req, _res, next) => {
      (req as AuthenticatedRequest).rbac = TEST_USERS.student_a;
      next();
    },
    checkStudentCourseAuthorization: async () => true,
    readStudentCourseProgress: async () => ({
      completedModules,
      completedUnits: [],
      visitedUnits: [],
      quizScores: { EXAMEN_FINAL: 80 },
      moduleCompletedAt: {},
      lastArea: 'PROJECT_EVAL',
      lastSubtopicIndex: 0,
      readingMode: 'subtopics',
      projectNotes: '',
      projectSubmissionUrl: '',
      progressPercent: 80,
      exists: true,
    }),
    readExistingCertificate: async () => null,
    hasPassedFinalQuizAttempt: async () => true,
    persistFinalQuizAndCertificate: async () => {
      persistCalls += 1;
      return { persisted: true, attemptNumber: persistCalls, certificate: null };
    },
  });

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    // One second before the third session: both loading and submitting the exam are denied.
    const earlyGet = await fetch(`${baseUrl}/api/programs/AU-AI-101/final-quiz`, {
      headers: { Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}` },
    });
    assert.equal(earlyGet.status, 403);
    const earlyGetBody = (await earlyGet.json()) as { code?: string; unlockAt?: string };
    assert.equal(earlyGetBody.code, 'FINAL_ASSESSMENT_LOCKED');
    assert.equal(earlyGetBody.unlockAt, '2027-01-30T10:00:00-06:00');

    const earlyPost = await fetch(`${baseUrl}/api/programs/AU-AI-101/final-quiz/submit`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ answers: {} }),
    });
    assert.equal(earlyPost.status, 403);
    const earlyPostBody = (await earlyPost.json()) as { code?: string };
    assert.equal(earlyPostBody.code, 'FINAL_ASSESSMENT_LOCKED');

    // A legacy passing score must not be used to mint a new certificate early.
    const earlyEnsure = await fetch(`${baseUrl}/api/certificates/ensure`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ courseCode: 'AU-AI-101' }),
    });
    assert.equal(earlyEnsure.status, 403);
    const earlyEnsureBody = (await earlyEnsure.json()) as { code?: string };
    assert.equal(earlyEnsureBody.code, 'FINAL_ASSESSMENT_LOCKED');
    assert.equal(persistCalls, 0, 'No early request or certificate may be persisted');

    // Exact scheduled opening: the exam becomes available and its result is persisted.
    cohortNow = new Date('2027-01-30T10:00:00-06:00');
    const openGet = await fetch(`${baseUrl}/api/programs/AU-AI-101/final-quiz`, {
      headers: { Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}` },
    });
    assert.equal(openGet.status, 200);
    const openBody = (await openGet.json()) as {
      questions: Array<{ id: string; options: Array<{ key: string }> }>;
    };
    assert.equal(openBody.questions.length, 10);
    const answers = Object.fromEntries(openBody.questions.map((q) => [q.id, q.options[0].key]));

    const submit = await fetch(`${baseUrl}/api/programs/AU-AI-101/final-quiz/submit`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ answers }),
    });
    assert.equal(submit.status, 200);
    const submitBody = (await submit.json()) as { persistedToFirestore?: boolean };
    assert.equal(submitBody.persistedToFirestore, true);
    assert.equal(persistCalls, 1);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('AULEVORA Module Presentation PDF Endpoint: enforces auth, per-course authorization, path safety, and serves real %PDF- attachments across all 8×6 modules', async () => {
  const { app } = createTestCollectionServer();
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    // 1. Unauthenticated -> 401
    const unauth = await fetch(`${baseUrl}/api/collection/AU-WR-101/presentation/06_MODULO_6`);
    assert.equal(unauth.status, 401);

    // 2. Authenticated student B WITHOUT course access -> 403 COURSE_NOT_AUTHORIZED
    const forbidden = await fetch(`${baseUrl}/api/collection/AU-AI-101/presentation/01_MODULO_1`, {
      headers: { Authorization: `Bearer ${TEST_USERS.student_b.bearerToken}` },
    });
    assert.equal(forbidden.status, 403);
    const forbiddenBody = (await forbidden.json()) as { code?: string };
    assert.equal(forbiddenBody.code, 'COURSE_NOT_AUTHORIZED');

    // 3. Invalid docKey / traversal attempt -> 404
    const badDoc = await fetch(`${baseUrl}/api/collection/AU-WR-101/presentation/07_MODULO_7`, {
      headers: { Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}` },
    });
    assert.equal(badDoc.status, 404);

    // 4. Authorized student A downloads newly added Module 6 PDF -> 200 application/pdf starting with %PDF-
    const okRes = await fetch(`${baseUrl}/api/collection/AU-WR-101/presentation/06_MODULO_6`, {
      headers: { Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}` },
    });
    assert.equal(okRes.status, 200);
    assert.equal(okRes.headers.get('content-type'), 'application/pdf');
    assert.match(
      okRes.headers.get('content-disposition') ?? '',
      /^attachment; filename="AU-WR-101_Modulo_6_.*\.pdf"$/
    );
    const bytes = Buffer.from(await okRes.arrayBuffer());
    assert.equal(bytes.slice(0, 5).toString('ascii'), '%PDF-');
    assert.ok(bytes.length > 50_000, 'PDF buffer must be a full multi-page presentation');

    // 5. Public index exposes exactly 8 courses × 6 modules = 48 modules with presentationPdf metadata
    const indexRes = await fetch(`${baseUrl}/api/collection`);
    assert.equal(indexRes.status, 200);
    const indexPayload = (await indexRes.json()) as {
      totals: { courses: number; modules: number };
      courses: Array<{
        code: string;
        modulesCount: number;
        modules: Array<{ docKey: string; presentationPdf: { filename: string; pageCount: number } | null }>;
      }>;
    };
    assert.equal(indexPayload.totals.courses, 13);
    assert.equal(indexPayload.totals.modules, 78);
    for (const c of indexPayload.courses) {
      assert.equal(c.modulesCount, 6, `${c.code} must expose exactly 6 modules`);
      assert.equal(c.modules.length, 6);
      for (const m of c.modules) {
        assert.ok(m.presentationPdf, `Missing presentationPdf metadata on ${c.code} ${m.docKey}`);
        assert.ok(m.presentationPdf.pageCount >= 8 && m.presentationPdf.pageCount <= 15);
      }
    }
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('AULEVORA 11-Course Paywall Lock: ALL 11 courses (including TikTok, Literatura, Series Animadas & Cine Stop Motion e IA) return 401 unauth and 403 COURSE_NOT_AUTHORIZED for unpaid students across docs, PDFs, and quizzes', async () => {
  const { app } = createTestCollectionServer();
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    assert.equal(ORDERED_COURSE_CODES.length, 13);
    assert.ok(ORDERED_COURSE_CODES.includes('NX-TK-101'));
    assert.ok(ORDERED_COURSE_CODES.includes('NX-LR-101'));
    assert.ok(ORDERED_COURSE_CODES.includes('NX-SA-101'));
    assert.ok(ORDERED_COURSE_CODES.includes('NX-AC-101'));

    for (const code of ORDERED_COURSE_CODES) {
      // Unauthenticated -> 401 on doc & PDF
      const unauthDoc = await fetch(`${baseUrl}/api/collection/${code}/doc/01_MODULO_1`);
      assert.equal(unauthDoc.status, 401, `${code} doc must require auth`);

      const unauthPdf = await fetch(`${baseUrl}/api/collection/${code}/presentation/01_MODULO_1`);
      assert.equal(unauthPdf.status, 401, `${code} presentation must require auth`);

      // Signed-in unpaid student_b -> 403 COURSE_NOT_AUTHORIZED on doc, PDF, and quiz submit
      const unpaidDoc = await fetch(`${baseUrl}/api/collection/${code}/doc/01_MODULO_1`, {
        headers: { Authorization: `Bearer ${TEST_USERS.student_b.bearerToken}` },
      });
      assert.equal(unpaidDoc.status, 403, `${code} doc must block unpaid student`);
      const unpaidDocBody = (await unpaidDoc.json()) as { code?: string };
      assert.equal(unpaidDocBody.code, 'COURSE_NOT_AUTHORIZED');

      const unpaidPdf = await fetch(`${baseUrl}/api/collection/${code}/presentation/01_MODULO_1`, {
        headers: { Authorization: `Bearer ${TEST_USERS.student_b.bearerToken}` },
      });
      assert.equal(unpaidPdf.status, 403, `${code} presentation must block unpaid student`);

      const unpaidQuiz = await fetch(`${baseUrl}/api/collection/${code}/submit-quiz`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${TEST_USERS.student_b.bearerToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ quizId: 'MODULO_1', answers: ['A'] }),
      });
      assert.equal(unpaidQuiz.status, 403, `${code} quiz submission must block unpaid student`);
    }
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('AULEVORA Payment Refund & Rejection Auto-Revocation: PATCH /api/admin/sales-requests/:id/payment immediately revokes active course authorization while preserving progress', async () => {
  const docs = new Map<string, FirestoreRestDocument>();
  const committedWrites: FirestoreCommitWrite[] = [];

  docs.set('salesRequests/req_refund_1', {
    fields: {
      studentEmail: { stringValue: 'student.a@test.invalid' },
      courseId: { stringValue: 'ai-intro-ia-cero' },
      courseCode: { stringValue: 'NX-AI-101' },
      linkedStudentUid: { stringValue: 'uid_test_student_a' },
      paymentStatus: { stringValue: 'confirmed' },
      accessStatus: { stringValue: 'acceso_concedido' },
      paymentReference: { stringValue: 'MP-9911' },
      paymentMethod: { stringValue: 'Tarjeta (enlace externo)' },
      exemptionAuthorized: { booleanValue: false },
      notes: { stringValue: '' },
    },
  });
  docs.set('users/uid_test_student_a/authorizedCourses/ai-intro-ia-cero', {
    fields: {
      status: { stringValue: 'active' },
      courseId: { stringValue: 'ai-intro-ia-cero' },
    },
  });

  const app = express();
  app.use(express.json());
  registerSalesRoutes(app, {
    requireAuth: (req, _res, next) => {
      (req as AuthenticatedRequest).rbac = TEST_USERS.super_admin;
      next();
    },
    requireSuperAdmin: (_req, _res, next) => next(),
    firestoreGet: async (docPath) => docs.get(docPath) ?? null,
    firestoreCommit: async (writes) => {
      committedWrites.push(...writes);
      for (const w of writes) {
        if (!w.update?.name) continue;
        const rel = w.update.name.split('/documents/')[1];
        if (!rel) continue;
        const existing = docs.get(rel)?.fields ?? {};
        docs.set(rel, { fields: { ...existing, ...(w.update.fields ?? {}) } });
      }
    },
  });

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    const refundRes = await fetch(`${baseUrl}/api/admin/sales-requests/req_refund_1/payment`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paymentStatus: 'refunded', notes: 'Reembolso confirmado' }),
    });
    assert.equal(refundRes.status, 200);
    const refundBody = (await refundRes.json()) as {
      ok: boolean;
      accessStatus: string;
      accessRevoked: boolean;
    };
    assert.equal(refundBody.ok, true);
    assert.equal(refundBody.accessStatus, 'reembolso_registrado');
    assert.equal(refundBody.accessRevoked, true);

    const revokedStudentDoc = docs.get('users/uid_test_student_a/authorizedCourses/ai-intro-ia-cero');
    assert.equal(
      revokedStudentDoc?.fields?.status && 'stringValue' in revokedStudentDoc.fields.status
        ? revokedStudentDoc.fields.status.stringValue
        : '',
      'revoked'
    );
    const revokedCourseDoc = docs.get('courses/ai-intro-ia-cero/authorizations/uid_test_student_a');
    assert.equal(
      revokedCourseDoc?.fields?.status && 'stringValue' in revokedCourseDoc.fields.status
        ? revokedCourseDoc.fields.status.stringValue
        : '',
      'revoked'
    );
    assert.ok(
      committedWrites.some(
        (w) =>
          w.update?.fields?.action &&
          'stringValue' in w.update.fields.action &&
          w.update.fields.action.stringValue === 'SALES_ACCESS_REVOKED'
      ),
      'Auto-revocation must write SALES_ACCESS_REVOKED audit log'
    );
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('AULEVORA Payment Link Deactivation: pausing general & course payment links removes them immediately from public /api/store/config', async () => {
  const docs = new Map<string, FirestoreRestDocument>();

  const app = express();
  app.use(express.json());
  registerSalesRoutes(app, {
    requireAuth: (req, _res, next) => {
      (req as AuthenticatedRequest).rbac = TEST_USERS.super_admin;
      next();
    },
    requireSuperAdmin: (_req, _res, next) => next(),
    firestoreGet: async (docPath) => docs.get(docPath) ?? null,
    firestoreGetPublic: async (docPath) => docs.get(docPath) ?? null,
    firestoreList: async (collection) =>
      Array.from(docs.entries())
        .filter(([k]) => k.startsWith(`${collection}/`))
        .map(([k, v]) => ({ ...v, name: `projects/test/databases/(default)/documents/${k}` })),
    firestoreCommit: async (writes) => {
      for (const w of writes) {
        if (!w.update?.name) continue;
        const rel = w.update.name.split('/documents/')[1];
        if (!rel) continue;
        docs.set(rel, { fields: { ...(w.update.fields ?? {}) } });
      }
    },
  });

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    // Activate general payment link -> appears in public store config
    const activateRes = await fetch(`${baseUrl}/api/admin/general-payment-link`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        providerName: 'Mercado Pago',
        paymentUrl: 'https://mpago.la/aulevora-general',
        priceMxn: 250,
        acceptedMethods: 'Tarjeta',
        status: 'active',
        supportsDynamicMetadata: false,
        description: 'Enlace general activo',
      }),
    });
    assert.equal(activateRes.status, 200);

    const activeStoreRes = await fetch(`${baseUrl}/api/store/config`);
    const activeStore = (await activeStoreRes.json()) as {
      generalPaymentLink: { paymentUrl: string } | null;
    };
    assert.equal(activeStore.generalPaymentLink?.paymentUrl, 'https://mpago.la/aulevora-general');

    // Pause general payment link -> immediately disappears from public store config
    const pauseRes = await fetch(`${baseUrl}/api/admin/general-payment-link`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        providerName: 'Mercado Pago',
        paymentUrl: 'https://mpago.la/aulevora-general',
        priceMxn: 250,
        acceptedMethods: 'Tarjeta',
        status: 'paused',
        supportsDynamicMetadata: false,
        description: 'Enlace pausado temporalmente',
      }),
    });
    assert.equal(pauseRes.status, 200);

    const pausedStoreRes = await fetch(`${baseUrl}/api/store/config`);
    const pausedStore = (await pausedStoreRes.json()) as {
      generalPaymentLink: { paymentUrl: string } | null;
    };
    assert.equal(pausedStore.generalPaymentLink, null);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test('AULEVORA Smart Lab Feedback Endpoint: blocks unpaid students with 403 COURSE_NOT_AUTHORIZED and allows paid students', async () => {
  const app = express();
  app.use(express.json());
  registerSmartLabRoutes(app, {
    requireAuth: (req, res, next) => {
      const auth = String(req.headers.authorization || '');
      if (auth === `Bearer ${TEST_USERS.student_a.bearerToken}`) {
        (req as AuthenticatedRequest).rbac = TEST_USERS.student_a;
        next();
        return;
      }
      if (auth === `Bearer ${TEST_USERS.student_b.bearerToken}`) {
        (req as AuthenticatedRequest).rbac = TEST_USERS.student_b;
        next();
        return;
      }
      res.status(401).json({ error: 'AUTH_REQUIRED' });
    },
    checkStudentCourseAuthorization: async (uid, courseId) =>
      uid === TEST_USERS.student_a.uid && courseId === COLLECTION_TO_CATALOG_ID['NX-AI-101'],
  });

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  assert(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    // 1. Unpaid student_b -> 403 COURSE_NOT_AUTHORIZED
    const forbiddenRes = await fetch(`${baseUrl}/api/smart-labs/feedback`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TEST_USERS.student_b.bearerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        courseCode: 'NX-AI-101',
        moduleDocKey: '01_MODULO_1',
        studentResponse: 'Prompt de prueba para cliente de cafetería local.',
      }),
    });
    assert.equal(forbiddenRes.status, 403);
    const forbiddenBody = (await forbiddenRes.json()) as { code?: string };
    assert.equal(forbiddenBody.code, 'COURSE_NOT_AUTHORIZED');

    // 2. Paid student_a -> 200
    const okRes = await fetch(`${baseUrl}/api/smart-labs/feedback`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TEST_USERS.student_a.bearerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        courseCode: 'NX-AI-101',
        moduleDocKey: '01_MODULO_1',
        studentResponse: 'Rol experto, contexto de cafetería y formato en 3 pasos claros.',
      }),
    });
    assert.equal(okRes.status, 200);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});


