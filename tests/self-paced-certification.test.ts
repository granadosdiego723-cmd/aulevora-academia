import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import express from 'express';
import {
  COLLECTION_TO_CATALOG_ID,
  COURSE_MODULE_COUNTS,
  OFFICIAL_AU_CODES,
  ORDERED_COURSE_CODES,
  calculateCanonicalProgressPercent,
  getExpectedQuizQuestionCount,
  sanitizePublicCourseMarkdown,
  type CollectionCourseCode,
  type CollectionDocKey,
} from '../src/server/collectionQuizEngine.ts';
import {
  parseModuleQuizFromMarkdown,
  splitModuleDocumentAroundPartE,
} from '../src/utils/moduleQuizParser.ts';
import {
  FINAL_QUIZ_BANK,
  FINAL_QUIZ_MIN_PASSING_CORRECT,
  FINAL_QUIZ_MIN_PASSING_PERCENT,
  FINAL_QUIZ_TOTAL_QUESTIONS,
  FINAL_QUIZ_VERSION,
  buildShuffledFinalQuizForClient,
  gradeFinalQuizAnswers,
} from '../src/server/finalQuizBank.ts';
import {
  INSTITUTIONAL_CERTIFICATE_DISCLAIMER,
  INSTITUTIONAL_CERTIFICATE_MODALITY,
  deterministicCertificateDocId,
  generateInstitutionalFolio,
  getRequiredModuleKeys,
  registerFinalCertificationRoutes,
  type IssuedInstitutionalCertificate,
  type StudentProgressSnapshot,
} from '../src/server/finalCertificationRoutes.ts';
import {
  CERTIFICATE_INSTITUTIONAL_DISCLAIMER,
  generateCertificatePdfBytes,
} from '../src/utils/certificatePdf.ts';
import {
  calculateStudentProgressPercent,
  getModuleStudyState,
  mergeCourseProgressSafely,
  sanitizeModuleCompletedAtMap,
} from '../src/utils/progressMerge.ts';

interface SimulatedStudentState {
  uid: string;
  displayName: string;
  email: string;
  role: 'STUDENT' | 'SUPER_ADMIN';
  emailVerified: boolean;
  status: 'active' | 'suspended';
  authorizedCatalogIds: Set<string>;
}

interface TestHarness {
  baseUrl: string;
  close: () => Promise<void>;
  setProgress: (uid: string, code: CollectionCourseCode, snap: Partial<StudentProgressSnapshot>) => void;
  getCertificate: (certId: string) => IssuedInstitutionalCertificate | null;
  getPublicRegistrySize: () => number;
  getAttemptsCount: (uid: string, code: CollectionCourseCode) => number;
}

async function createSelfPacedTestServer(
  usersByToken: Record<string, SimulatedStudentState>
): Promise<TestHarness> {
  const progressStore = new Map<string, StudentProgressSnapshot>();
  const certStore = new Map<string, IssuedInstitutionalCertificate>();
  const publicRegistry = new Map<
    string,
    {
      folio: string;
      studentName: string;
      courseCode: string;
      courseTitle: string;
      modality: string;
      issuedAt: string;
      status: 'issued' | 'revoked';
    }
  >();
  const attemptsStore = new Map<string, number>();
  const passedFinalAttempts = new Set<string>();

  const defaultProgress = (): StudentProgressSnapshot => ({
    completedModules: [],
    completedUnits: [],
    visitedUnits: [],
    quizScores: {},
    moduleCompletedAt: {},
    lastArea: 'OVERVIEW',
    lastSubtopicIndex: 0,
    readingMode: 'subtopics',
    projectNotes: '',
    projectSubmissionUrl: '',
    progressPercent: 0,
    exists: true,
  });

  const app = express();
  app.use(express.json());

  registerFinalCertificationRoutes(app, {
    requireAuth: (req, res, next) => {
      const auth = String(req.headers.authorization || '');
      const token = auth.replace(/^Bearer\s+/i, '').trim();
      const user = usersByToken[token];
      if (!user) {
        res.status(401).json({ error: 'Token requerido o inválido.' });
        return;
      }
      (req as any).rbac = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
        emailVerified: user.emailVerified,
        status: user.status,
        bearerToken: token,
      };
      next();
    },
    checkStudentCourseAuthorization: async (uid, catalogCourseId) => {
      const found = Object.values(usersByToken).find((u) => u.uid === uid);
      return Boolean(found && found.authorizedCatalogIds.has(catalogCourseId));
    },
    readStudentCourseProgress: async (uid, courseCode) => {
      return progressStore.get(`${uid}::${courseCode}`) ?? defaultProgress();
    },
    readExistingCertificate: async (certDocId) => {
      return certStore.get(certDocId) ?? null;
    },
    hasPassedFinalQuizAttempt: async (uid, courseCode) => {
      return passedFinalAttempts.has(`${uid}::${courseCode}`);
    },
    persistFinalQuizAndCertificate: async (params) => {
      const key = `${params.uid}::${params.courseCode}`;
      const attemptNumber = (attemptsStore.get(key) ?? 0) + 1;
      attemptsStore.set(key, attemptNumber);
      if (params.passed) {
        passedFinalAttempts.add(key);
      }

      const prev = progressStore.get(key) ?? defaultProgress();
      const nextScores = {
        ...prev.quizScores,
        EXAMEN_FINAL: Math.max(prev.quizScores.EXAMEN_FINAL ?? 0, params.scorePercent),
      };
      const nextProgress: StudentProgressSnapshot = {
        ...prev,
        quizScores: nextScores,
        progressPercent: calculateCanonicalProgressPercent(
          prev.completedModules,
          nextScores,
          '',
          '',
          COURSE_MODULE_COUNTS[params.courseCode]
        ),
        exists: true,
      };
      progressStore.set(key, nextProgress);

      let cert = params.existingCertificate;
      if (params.passed && !cert) {
        const certDocId = deterministicCertificateDocId(params.uid, params.officialCode);
        const folio = generateInstitutionalFolio(params.officialCode);
        cert = {
          id: certDocId,
          folio,
          verificationCode: folio,
          userId: params.uid,
          studentName: params.studentName,
          courseId: params.catalogCourseId,
          courseCode: params.officialCode,
          collectionCode: params.courseCode,
          courseTitle: params.courseTitle,
          schoolId: params.schoolId,
          modality: INSTITUTIONAL_CERTIFICATE_MODALITY,
          quizCorrectCount: params.correctCount,
          quizTotalQuestions: FINAL_QUIZ_TOTAL_QUESTIONS,
          quizScorePercent: params.scorePercent,
          quizVersion: FINAL_QUIZ_VERSION,
          status: 'issued',
          issuedAt: params.gradedAtIso,
          issuedBy: 'sistema@aulevora.digital',
          disclaimer: INSTITUTIONAL_CERTIFICATE_DISCLAIMER,
        };
        certStore.set(certDocId, cert);
        publicRegistry.set(folio, {
          folio,
          studentName: cert.studentName,
          courseCode: cert.courseCode,
          courseTitle: cert.courseTitle,
          modality: cert.modality,
          issuedAt: cert.issuedAt,
          status: 'issued',
        });
      }

      return { persisted: true, attemptNumber, certificate: cert };
    },
    readPublicCertificateByFolio: async (folio) => {
      return publicRegistry.get(folio) ?? null;
    },
  });

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  assert.ok(address && typeof address === 'object');

  return {
    baseUrl: `http://127.0.0.1:${address.port}`,
    close: () =>
      new Promise<void>((resolve, reject) => server.close((e) => (e ? reject(e) : resolve()))),
    setProgress: (uid, code, snap) => {
      progressStore.set(`${uid}::${code}`, { ...defaultProgress(), ...snap });
    },
    getCertificate: (certId) => certStore.get(certId) ?? null,
    getPublicRegistrySize: () => publicRegistry.size,
    getAttemptsCount: (uid, code) => attemptsStore.get(`${uid}::${code}`) ?? 0,
  };
}

function buildAnswersForScore(
  courseCode: CollectionCourseCode,
  targetCorrectCount: number
): Record<string, string> {
  const bank = FINAL_QUIZ_BANK[courseCode];
  const answers: Record<string, string> = {};
  bank.forEach((q, idx) => {
    if (idx < targetCorrectCount) {
      answers[q.id] = q.correctKey;
    } else {
      const wrong = q.options.find((o) => o.key !== q.correctKey);
      answers[q.id] = wrong ? wrong.key : 'A';
    }
  });
  return answers;
}

// ===========================================================================
// ESCENARIO 4: Banco real de 90 preguntas (10 por cada uno de los 9 programas)
// ===========================================================================
test('Scenario 4: Final quiz bank has 10 unique scenario-based questions per program across all 11 programs (110 total) with zero leaked keys', () => {
  const globalIds = new Set<string>();
  const globalPrompts = new Set<string>();
  let totalQuestions = 0;

  for (const code of ORDERED_COURSE_CODES) {
    const questions = FINAL_QUIZ_BANK[code];
    assert.ok(Array.isArray(questions), `Missing bank for ${code}`);
    assert.equal(questions.length, 10, `${code} must have exactly 10 final quiz questions`);

    for (const q of questions) {
      totalQuestions += 1;
      assert.ok(!globalIds.has(q.id), `Duplicate question id ${q.id}`);
      globalIds.add(q.id);

      const normalizedPrompt = q.question.trim().toLowerCase();
      assert.ok(!globalPrompts.has(normalizedPrompt), `Duplicate question text in ${code}: ${q.id}`);
      globalPrompts.add(normalizedPrompt);

      assert.ok(q.scenario.trim().length >= 30, `${q.id} must include an applied scenario`);
      assert.ok(q.explanation.trim().length >= 30, `${q.id} must include educational feedback`);
      assert.equal(q.options.length, 4, `${q.id} must have exactly 4 options`);
      assert.deepEqual(
        q.options.map((o) => o.key).sort(),
        ['A', 'B', 'C', 'D'],
        `${q.id} must expose options A, B, C, D`
      );
      assert.ok(
        ['A', 'B', 'C', 'D'].includes(q.correctKey),
        `${q.id} must have a valid correctKey`
      );
    }

    // Client payload MUST NEVER leak correctKey or explanation
    const clientPayload = buildShuffledFinalQuizForClient(code);
    assert.equal(clientPayload.length, 10);
    for (const item of clientPayload) {
      assert.equal('correctKey' in (item as unknown as Record<string, unknown>), false);
      assert.equal('explanation' in (item as unknown as Record<string, unknown>), false);
      assert.equal(item.options.length, 4);
    }
  }

  assert.equal(ORDERED_COURSE_CODES.length, 13);
  assert.equal(totalQuestions, 130);
});

// ===========================================================================
// ESCENARIO 3: Persistencia, estados de módulo y fórmula autogestiva 80/20
// ===========================================================================
test('Scenario 3: Module completion states, timestamps, reload/merge persistence, and 80/20 self-paced progress formula work consistently', () => {
  // States: not_started -> in_progress -> completed
  assert.equal(getModuleStudyState('01_MODULO_1', [], [], []), 'not_started');
  assert.equal(getModuleStudyState('01_MODULO_1', [], [], ['01_MODULO_1::u0']), 'in_progress');
  assert.equal(
    getModuleStudyState('01_MODULO_1', ['01_MODULO_1'], [], ['01_MODULO_1::u0']),
    'completed'
  );

  // Timestamps sanitization & merge across reload/logout
  const cleaned = sanitizeModuleCompletedAtMap({
    '01_MODULO_1': '2026-08-12T15:30:00.000Z',
    INVALID_KEY: '2026-08-12T15:30:00.000Z',
    '02_MODULO_2': 'not-a-date',
  });
  assert.deepEqual(cleaned, { '01_MODULO_1': '2026-08-12T15:30:00.000Z' });

  const merged = mergeCourseProgressSafely(
    {
      completedUnits: ['01_MODULO_1::u0'],
      visitedUnits: ['01_MODULO_1::u0'],
      completedModules: ['01_MODULO_1'],
      moduleCompletedAt: { '01_MODULO_1': '2026-08-10T10:00:00.000Z' },
      quizScores: {},
      lastArea: '02_MODULO_2',
      lastSubtopicIndex: 1,
      readingMode: 'subtopics',
      projectNotes: '',
      projectSubmissionUrl: '',
      updatedAtMs: 2_000_000,
    },
    {
      completedUnits: ['02_MODULO_2::u0'],
      visitedUnits: ['02_MODULO_2::u0'],
      completedModules: ['02_MODULO_2'],
      moduleCompletedAt: { '02_MODULO_2': '2026-08-11T11:00:00.000Z' },
      quizScores: { EXAMEN_FINAL: 100 }, // Forged offline score MUST be ignored vs cloud
      lastArea: '01_MODULO_1',
      lastSubtopicIndex: 0,
      readingMode: 'full',
      projectNotes: '',
      projectSubmissionUrl: '',
      updatedAtMs: 1_500_000,
    },
    6
  );

  assert.deepEqual(merged.completedModules, ['01_MODULO_1', '02_MODULO_2']);
  assert.equal(merged.moduleCompletedAt['01_MODULO_1'], '2026-08-10T10:00:00.000Z');
  assert.equal(merged.moduleCompletedAt['02_MODULO_2'], '2026-08-11T11:00:00.000Z');
  assert.deepEqual(merged.quizScores, {}); // Cloud quizScores preserved

  // 80% for all 6 modules completed (no final quiz passed yet), 100% once EXAMEN_FINAL >= 70
  const all6Ai = getRequiredModuleKeys('NX-AI-101');
  const all6Wr = getRequiredModuleKeys('NX-WR-101');
  assert.equal(all6Ai.length, 6);
  assert.equal(all6Wr.length, 6);
  assert.equal(calculateStudentProgressPercent(all6Ai, {}, '', '', 6), 80);
  assert.equal(calculateStudentProgressPercent(all6Ai, { EXAMEN_FINAL: 60 }, '', '', 6), 80);
  assert.equal(calculateStudentProgressPercent(all6Ai, { EXAMEN_FINAL: 70 }, '', '', 6), 100);
  assert.equal(calculateStudentProgressPercent(all6Wr, {}, '', '', 6), 80);
  assert.equal(calculateStudentProgressPercent(all6Wr, { EXAMEN_FINAL: 70 }, '', '', 6), 100);
  assert.equal(calculateCanonicalProgressPercent(all6Wr, { EXAMEN_FINAL: 70 }, '', '', 6), 100);
});

// ===========================================================================
// ESCENARIOS 1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 16: Flujo completo servidor
// ===========================================================================
test('Scenarios 1, 2, 5-13, 16: Full end-to-end self-paced quiz, server grading, retries, automatic idempotent certificate & zero-PII folio verification', async () => {
  const users: Record<string, SimulatedStudentState> = {
    'tok-ana': {
      uid: 'uid-ana-001',
      displayName: 'Ana Sofía Mendoza Rivera',
      email: 'ana.mendoza@ejemplo.mx',
      role: 'STUDENT',
      emailVerified: true,
      status: 'active',
      authorizedCatalogIds: new Set([
        COLLECTION_TO_CATALOG_ID['NX-AI-101'],
        COLLECTION_TO_CATALOG_ID['NX-WR-101'],
      ]),
    },
    'tok-carlos': {
      uid: 'uid-carlos-002',
      displayName: 'Carlos Eduardo Ramírez',
      email: 'carlos.ramirez@ejemplo.mx',
      role: 'STUDENT',
      emailVerified: true,
      status: 'active',
      authorizedCatalogIds: new Set([COLLECTION_TO_CATALOG_ID['NX-AI-101']]),
    },
    'tok-intruder': {
      uid: 'uid-intruder-003',
      displayName: 'Usuario Sin Curso',
      email: 'sincurso@ejemplo.mx',
      role: 'STUDENT',
      emailVerified: true,
      status: 'active',
      authorizedCatalogIds: new Set([]),
    },
  };

  const harness = await createSelfPacedTestServer(users);
  try {
    // --- Scenario 13: Unauthorized student cannot access quiz or issue certificate ---
    const unauthQuizRes = await fetch(`${harness.baseUrl}/api/programs/AU-AI-101/final-quiz`, {
      headers: { Authorization: 'Bearer tok-intruder' },
    });
    assert.equal(unauthQuizRes.status, 403);
    const unauthQuizBody = (await unauthQuizRes.json()) as { code: string };
    assert.equal(unauthQuizBody.code, 'COURSE_NOT_AUTHORIZED');

    const unauthCertRes = await fetch(`${harness.baseUrl}/api/certificates/ensure`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-intruder',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ courseCode: 'AU-AI-101' }),
    });
    assert.equal(unauthCertRes.status, 403);

    // --- Scenario 1: Pending modules block final quiz ---
    harness.setProgress('uid-ana-001', 'NX-AI-101', {
      completedModules: ['01_MODULO_1', '02_MODULO_2', '03_MODULO_3'],
    });
    const blockedRes = await fetch(`${harness.baseUrl}/api/programs/AU-AI-101/final-quiz`, {
      headers: { Authorization: 'Bearer tok-ana' },
    });
    assert.equal(blockedRes.status, 403);
    const blockedBody = (await blockedRes.json()) as {
      code: string;
      completedModulesCount: number;
      requiredModulesCount: number;
      missingModules: string[];
    };
    assert.equal(blockedBody.code, 'MODULES_INCOMPLETE');
    assert.equal(blockedBody.completedModulesCount, 3);
    assert.equal(blockedBody.requiredModulesCount, 6);
    assert.deepEqual(blockedBody.missingModules, ['04_MODULO_4', '05_MODULO_5', '06_MODULO_6']);

    // --- Scenario 2: Completing all 6 modules unlocks the final quiz (no leaked keys) ---
    harness.setProgress('uid-ana-001', 'NX-AI-101', {
      completedModules: getRequiredModuleKeys('NX-AI-101'),
    });
    const unlockedRes = await fetch(`${harness.baseUrl}/api/programs/AU-AI-101/final-quiz`, {
      headers: { Authorization: 'Bearer tok-ana' },
    });
    assert.equal(unlockedRes.status, 200);
    const unlockedBody = (await unlockedRes.json()) as {
      officialCode: string;
      totalQuestions: number;
      passingMinCorrect: number;
      passingScorePercent: number;
      questions: Array<Record<string, unknown>>;
    };
    assert.equal(unlockedBody.officialCode, 'AU-AI-101');
    assert.equal(unlockedBody.totalQuestions, 10);
    assert.equal(unlockedBody.passingMinCorrect, FINAL_QUIZ_MIN_PASSING_CORRECT);
    assert.equal(unlockedBody.passingScorePercent, FINAL_QUIZ_MIN_PASSING_PERCENT);
    assert.equal(unlockedBody.questions.length, 10);
    for (const q of unlockedBody.questions) {
      assert.equal('correctKey' in q, false);
      assert.equal('explanation' in q, false);
    }

    // --- Scenario 5: Incomplete submission (< 10 answers) rejected ---
    const partialAnswers = buildAnswersForScore('NX-AI-101', 10);
    delete partialAnswers[FINAL_QUIZ_BANK['NX-AI-101'][9].id];
    const incompleteRes = await fetch(
      `${harness.baseUrl}/api/programs/AU-AI-101/final-quiz/submit`,
      {
        method: 'POST',
        headers: {
          Authorization: 'Bearer tok-ana',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ answers: partialAnswers }),
      }
    );
    assert.equal(incompleteRes.status, 400);
    const incompleteBody = (await incompleteRes.json()) as { code: string };
    assert.equal(incompleteBody.code, 'INCOMPLETE_QUIZ');

    // --- Scenarios 6 & 7: Server grades accurately, ignores forged client score, 6/10 fails & emits NO certificate ---
    const failAnswers = buildAnswersForScore('NX-AI-101', 6);
    const failRes = await fetch(`${harness.baseUrl}/api/programs/AU-AI-101/final-quiz/submit`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-ana',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        answers: failAnswers,
        scorePercent: 100, // Forged client field MUST be ignored by server
        passed: true,
      }),
    });
    assert.equal(failRes.status, 200);
    const failBody = (await failRes.json()) as {
      correctCount: number;
      scorePercent: number;
      passed: boolean;
      certificate: IssuedInstitutionalCertificate | null;
      items: Array<{ explanation: string; isCorrect: boolean }>;
    };
    assert.equal(failBody.correctCount, 6);
    assert.equal(failBody.scorePercent, 60);
    assert.equal(failBody.passed, false);
    assert.equal(failBody.certificate, null);
    assert.equal(failBody.items.length, 10);
    assert.ok(failBody.items.every((i) => i.explanation.length > 20));
    assert.equal(harness.getPublicRegistrySize(), 0);

    // --- Scenarios 8 & 9: Retry allowed, passing 7/10 automatically issues certificate with valid folio ---
    const pass7Answers = buildAnswersForScore('NX-AI-101', 7);
    const pass7Res = await fetch(`${harness.baseUrl}/api/programs/AU-AI-101/final-quiz/submit`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-ana',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ answers: pass7Answers }),
    });
    assert.equal(pass7Res.status, 200);
    const pass7Body = (await pass7Res.json()) as {
      correctCount: number;
      scorePercent: number;
      passed: boolean;
      attemptNumber: number;
      certificate: IssuedInstitutionalCertificate | null;
      message: string;
    };
    assert.equal(pass7Body.correctCount, 7);
    assert.equal(pass7Body.scorePercent, 70);
    assert.equal(pass7Body.passed, true);
    assert.equal(pass7Body.attemptNumber, 2);
    assert.ok(pass7Body.certificate, 'Certificate must be auto-issued upon passing 7/10');
    assert.match(pass7Body.certificate.folio, /^AUL-\d{4}-AI101-[A-F0-9]{8}$/);
    assert.equal(pass7Body.certificate.studentName, 'Ana Sofía Mendoza Rivera');
    assert.equal(pass7Body.certificate.courseCode, 'AU-AI-101');
    assert.equal(pass7Body.certificate.modality, INSTITUTIONAL_CERTIFICATE_MODALITY);
    assert.ok(pass7Body.message.includes('Tu constancia institucional ya está disponible'));

    const anaFirstFolio = pass7Body.certificate.folio;

    // --- Scenario 10: Retaking and passing 10/10 or calling /ensure NEVER duplicates certificate or changes folio ---
    const pass10Answers = buildAnswersForScore('NX-AI-101', 10);
    const pass10Res = await fetch(`${harness.baseUrl}/api/programs/AU-AI-101/final-quiz/submit`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-ana',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ answers: pass10Answers }),
    });
    assert.equal(pass10Res.status, 200);
    const pass10Body = (await pass10Res.json()) as {
      scorePercent: number;
      certificate: IssuedInstitutionalCertificate;
    };
    assert.equal(pass10Body.scorePercent, 100);
    assert.equal(pass10Body.certificate.folio, anaFirstFolio);
    assert.equal(harness.getPublicRegistrySize(), 1);

    const ensureRes = await fetch(`${harness.baseUrl}/api/certificates/ensure`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-ana',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ courseCode: 'AU-AI-101' }),
    });
    assert.equal(ensureRes.status, 200);
    const ensureBody = (await ensureRes.json()) as {
      alreadyExisted: boolean;
      certificate: IssuedInstitutionalCertificate;
    };
    assert.equal(ensureBody.alreadyExisted, true);
    assert.equal(ensureBody.certificate.folio, anaFirstFolio);

    // --- Scenario 12: User B cannot forge or issue certificate for User A ---
    const spoofRes = await fetch(`${harness.baseUrl}/api/certificates/ensure`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-carlos',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ courseCode: 'AU-AI-101', userId: 'uid-ana-001' }),
    });
    assert.equal(spoofRes.status, 403);
    const spoofBody = (await spoofRes.json()) as { code: string };
    assert.equal(spoofBody.code, 'FORBIDDEN_USER_MISMATCH');

    // --- Scenario 11: Distinct students & distinct programs produce unique non-repeating folios ---
    harness.setProgress('uid-carlos-002', 'NX-AI-101', {
      completedModules: getRequiredModuleKeys('NX-AI-101'),
    });
    const carlosRes = await fetch(`${harness.baseUrl}/api/programs/AU-AI-101/final-quiz/submit`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-carlos',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ answers: buildAnswersForScore('NX-AI-101', 9) }),
    });
    assert.equal(carlosRes.status, 200);
    const carlosBody = (await carlosRes.json()) as {
      certificate: IssuedInstitutionalCertificate;
    };
    assert.notEqual(carlosBody.certificate.folio, anaFirstFolio);

    // 5-module program for Ana (AU-WR-101)
    harness.setProgress('uid-ana-001', 'NX-WR-101', {
      completedModules: getRequiredModuleKeys('NX-WR-101'),
    });
    const anaWrRes = await fetch(`${harness.baseUrl}/api/programs/AU-WR-101/final-quiz/submit`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-ana',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ answers: buildAnswersForScore('NX-WR-101', 8) }),
    });
    assert.equal(anaWrRes.status, 200);
    const anaWrBody = (await anaWrRes.json()) as {
      certificate: IssuedInstitutionalCertificate;
    };
    assert.match(anaWrBody.certificate.folio, /^AUL-\d{4}-WR101-[A-F0-9]{8}$/);
    assert.notEqual(anaWrBody.certificate.folio, anaFirstFolio);
    assert.notEqual(anaWrBody.certificate.folio, carlosBody.certificate.folio);
    assert.equal(harness.getPublicRegistrySize(), 3);

    // --- Scenario 16: Public folio verification returns valid record WITHOUT leaking email or UID ---
    const verifyValidRes = await fetch(
      `${harness.baseUrl}/api/certificates/verify/${anaFirstFolio}`
    );
    assert.equal(verifyValidRes.status, 200);
    const verifyValidBody = (await verifyValidRes.json()) as Record<string, unknown>;
    assert.equal(verifyValidBody.valid, true);
    assert.equal(verifyValidBody.folio, anaFirstFolio);
    assert.equal(verifyValidBody.studentName, 'Ana Sofía Mendoza Rivera');
    assert.equal(verifyValidBody.courseCode, 'AU-AI-101');
    assert.equal(verifyValidBody.institution, 'AULEVORA Academia Digital');
    assert.equal('email' in verifyValidBody, false, 'Public verification MUST NEVER leak email');
    assert.equal('userId' in verifyValidBody, false, 'Public verification MUST NEVER leak userId');
    assert.equal('uid' in verifyValidBody, false, 'Public verification MUST NEVER leak uid');

    const verifyMissingRes = await fetch(
      `${harness.baseUrl}/api/certificates/verify/AUL-2026-AI101-DEADBEEF`
    );
    assert.equal(verifyMissingRes.status, 404);
    const verifyMissingBody = (await verifyMissingRes.json()) as { valid: boolean };
    assert.equal(verifyMissingBody.valid, false);

    const verifyBadFormatRes = await fetch(
      `${harness.baseUrl}/api/certificates/verify/INVALID-FOLIO`
    );
    assert.equal(verifyBadFormatRes.status, 400);
  } finally {
    await harness.close();
  }
});

// ===========================================================================
// ESCENARIOS 14 & 15: Generación PDF horizontal institucional y re-descarga
// ===========================================================================
test('Scenarios 14 & 15: Institutional landscape PDF generates cleanly, includes required institutional fields + legal disclaimer, and re-downloads with identical folio', () => {
  const input = {
    folio: 'AUL-2026-AI101-A1B2C3D4',
    studentName: 'Ana Sofía Mendoza Rivera',
    courseTitle: 'Introducción a la Inteligencia Artificial desde Cero',
    courseCode: 'AU-AI-101',
    modality: INSTITUTIONAL_CERTIFICATE_MODALITY,
    issuedAt: '2026-09-15T18:00:00.000Z',
    verificationBaseUrl: 'https://aulevora-academia.onrender.com',
  };

  const pdfBytesFirst = generateCertificatePdfBytes(input, null);
  const pdfBytesSecond = generateCertificatePdfBytes(input, null);

  assert.ok(pdfBytesFirst.byteLength > 2500, 'Generated PDF must be non-trivial');
  assert.ok(pdfBytesSecond.byteLength > 2500, 'Re-downloaded PDF must be non-trivial');

  const pdfText = Buffer.from(pdfBytesFirst).toString('latin1');
  const pdfTextSecond = Buffer.from(pdfBytesSecond).toString('latin1');

  assert.ok(pdfText.startsWith('%PDF-'), 'Output must start with valid %PDF- header');
  assert.ok(pdfText.includes('AULEVORA Academia Digital'));
  assert.ok(pdfText.includes('CONSTANCIA INSTITUCIONAL DE FINALIZACI'));
  assert.ok(pdfText.includes('Ana Sof'));
  assert.ok(pdfText.includes('AU-AI-101'));
  assert.ok(pdfText.includes('AUL-2026-AI101-A1B2C3D4'));
  assert.ok(pdfText.includes('Aprendizaje autogestivo en l'));
  assert.ok(pdfText.includes('Documento de car'));
  assert.ok(pdfText.includes('RVOE'));
  // Ensure no invented hours or official degree claims
  assert.equal(/\b(40|60|80|100|120)\s*horas\b/i.test(pdfText), false);
  assert.ok(pdfTextSecond.includes('AUL-2026-AI101-A1B2C3D4'));
  assert.equal(CERTIFICATE_INSTITUTIONAL_DISCLAIMER, INSTITUTIONAL_CERTIFICATE_DISCLAIMER);
});

// ===========================================================================
// VERIFICACIÓN ADICIONAL: Reglas de Firestore y compatibilidad con 8 programas
// ===========================================================================
test('Firestore rules & quiz engine enforce self-paced certification security and zero public certificate listing', () => {
  const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
  assert.ok(rulesText.includes('match /certificateRegistry/{folio}'));
  assert.ok(rulesText.includes('allow get: if folio.matches('));
  assert.ok(rulesText.includes('allow list: if isSuperAdmin();'));
  assert.ok(rulesText.includes('function isValidModuleCompletedAtMap('));
  assert.ok(rulesText.includes('function requiredModulesForCollectionCode('));

  // Verify direct grading function rejects invalid keys and grades 8/8 programs cleanly
  for (const code of ORDERED_COURSE_CODES) {
    const perfect = gradeFinalQuizAnswers(code, buildAnswersForScore(code, 10));
    assert.equal(perfect.ok, true);
    if (perfect.ok) {
      assert.equal(perfect.result.officialCode, OFFICIAL_AU_CODES[code]);
      assert.equal(perfect.result.correctCount, 10);
      assert.equal(perfect.result.scorePercent, 100);
      assert.equal(perfect.result.passed, true);
    }
  }
});

test('Zero legacy mandatory project / deliverable phrases remain in any of the 8 program sources', () => {
  const collectionRoot = path.resolve(process.cwd(), 'docs', 'primera-coleccion');
  const forbidden =
    /proyecto integrador final|proyecto integrador|proyecto final|entregable final|\bentregables\b|subir proyecto|calificaci[oó]n del proyecto|revisi[oó]n del proyecto/i;
  const violations: string[] = [];

  for (const code of ORDERED_COURSE_CODES) {
    const dir = path.join(collectionRoot, code);
    for (const entry of fs.readdirSync(dir)) {
      if (!entry.endsWith('.md') && !entry.endsWith('.json')) continue;
      const content = fs.readFileSync(path.join(dir, entry), 'utf8');
      if (forbidden.test(content)) {
        violations.push(`${code}/${entry}`);
      }
    }
  }

  assert.deepEqual(violations, []);
});

test('All 66 modules across all 11 courses sanitize with 100% intact multiple-choice questions and A/B/C/D options', () => {
  const collectionRoot = path.resolve(process.cwd(), 'docs', 'primera-coleccion');
  for (const code of ORDERED_COURSE_CODES) {
    for (let m = 1; m <= COURSE_MODULE_COUNTS[code]; m++) {
      const docKey = `0${m}_MODULO_${m}` as CollectionDocKey;
      const raw = fs.readFileSync(path.join(collectionRoot, code, `${docKey}.md`), 'utf8');
      const sanitized = sanitizePublicCourseMarkdown(docKey, raw);
      const split = splitModuleDocumentAroundPartE(sanitized);
      assert.ok(split, `${code}/${docKey} must contain Parte E`);
      assert.equal(
        /respuesta correcta\s*:/i.test(split.partEMarkdown),
        false,
        `${code}/${docKey} must NEVER leak answer keys`
      );
      const parsed = parseModuleQuizFromMarkdown(split.partEMarkdown);
      const expectedCount = getExpectedQuizQuestionCount(code, docKey as any);
      assert.equal(
        parsed.questions.length,
        expectedCount,
        `${code}/${docKey} must parse all ${expectedCount} multiple-choice questions`
      );
      for (const q of parsed.questions) {
        assert.ok(q.prompt.length > 8, `${code}/${docKey} Q${q.number} must have prompt text`);
        assert.deepEqual(
          q.options.map((o) => o.key),
          ['A', 'B', 'C', 'D'],
          `${code}/${docKey} Q${q.number} must have A/B/C/D options`
        );
        for (const opt of q.options) {
          assert.ok(
            opt.text.length > 2,
            `${code}/${docKey} Q${q.number} option ${opt.key} must have non-empty text`
          );
        }
      }
    }
  }
});

test('POST /api/certificates/ensure strictly rejects minting a certificate when modules are done without a verified passed EXAMEN_FINAL attempt', async () => {
  const harness = await createSelfPacedTestServer({
    'tok-diego': {
      uid: 'uid-diego-003',
      displayName: 'Diego Alejandro Torres Vega',
      email: 'diego@example.com',
      role: 'STUDENT',
      emailVerified: true,
      status: 'active',
      authorizedCatalogIds: new Set([COLLECTION_TO_CATALOG_ID['NX-LR-101']]),
    },
  });

  try {
    // Even if all 6 modules are complete (and even if quizScores.EXAMEN_FINAL had a stale/unverified 100),
    // WITHOUT a verified server-graded EXAMEN_FINAL attempt, certificate issuance MUST be blocked (403).
    harness.setProgress('uid-diego-003', 'NX-LR-101', {
      completedModules: getRequiredModuleKeys('NX-LR-101'),
      quizScores: { EXAMEN_FINAL: 100 },
    });

    const ensureRes = await fetch(`${harness.baseUrl}/api/certificates/ensure`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer tok-diego',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ courseCode: 'AU-LR-101' }),
    });
    assert.equal(ensureRes.status, 403);
    const body = (await ensureRes.json()) as { code: string };
    assert.equal(body.code, 'FINAL_QUIZ_NOT_PASSED');
    assert.equal(harness.getPublicRegistrySize(), 0);
  } finally {
    await harness.close();
  }
});

