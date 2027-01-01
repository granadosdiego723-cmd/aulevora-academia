import crypto from 'node:crypto';
import type { Express, RequestHandler } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALLOWED_DOC_KEYS,
  COLLECTION_ROOT,
  COLLECTION_TO_CATALOG_ID,
  COURSE_MODULE_COUNTS,
  OFFICIAL_AU_CODES,
  ORDERED_COURSE_CODES,
  calculateCanonicalProgressPercent,
  extractFreeLessonPreview,
  gradeQuizSubmission,
  isAllowedCourseCode,
  isAllowedDocKey,
  isAllowedQuizId,
  resolveInternalCourseCode,
  sanitizePublicCourseMarkdown,
  signQuizAttemptRecord,
  type CollectionCourseCode,
  type CollectionDocKey,
} from './collectionQuizEngine.ts';
import {
  firestoreDocName,
  firestoreRestCommit,
  firestoreRestGet,
  readFsString,
  requireAuth as defaultRequireAuth,
  requireRoles as defaultRequireRoles,
  toFsBool,
  toFsNumber,
  toFsString,
  type AuthenticatedRequest,
  type FirestoreCommitWrite,
  type FirestoreRestDocument,
  type FirestoreRestValue,
} from './firebaseAuthVerify.ts';
import { getModulePresentation } from '../data/modulePresentations.ts';
import {
  COHORT_TIMEZONE,
  buildModuleLockedMessage,
  getCohortConfigForCourse,
  getCohortPhase,
  getModuleClassNumber,
  getModuleNumberFromDocKey,
  getModuleUnlockDateIso,
  isModuleUnlockedAt,
} from '../config/cohortConfig.ts';

const PRESENTATIONS_ROOT = fs.existsSync(path.resolve(process.cwd(), 'public', 'presentaciones'))
  ? path.resolve(process.cwd(), 'public', 'presentaciones')
  : path.resolve(process.cwd(), 'dist', 'presentaciones');

const SCHOOL_ACCENTS: Record<CollectionCourseCode, { accentHex: string; schoolId: string }> = {
  'NX-AI-101': { accentHex: '#60A5FA', schoolId: 'ai-technology' },
  'NX-NV-101': { accentHex: '#0EA5E9', schoolId: 'media-production' },
  'NX-DS-101': { accentHex: '#F87171', schoolId: 'design-creative' },
  'NX-EV-101': { accentHex: '#F97316', schoolId: 'media-production' },
  'NX-SA-101': { accentHex: '#F97316', schoolId: 'media-production' },
  'NX-AC-101': { accentHex: '#D97706', schoolId: 'media-production' },
  'NX-MP-101': { accentHex: '#38BDF8', schoolId: 'media-production' },
  'NX-BI-103': { accentHex: '#34D399', schoolId: 'business-innovation' },
  'NX-BI-102': { accentHex: '#10B981', schoolId: 'business-innovation' },
  'NX-WR-101': { accentHex: '#EF4444', schoolId: 'media-production' },
  'NX-AV-101': { accentHex: '#60A5FA', schoolId: 'media-production' },
  'NX-TK-101': { accentHex: '#EC4899', schoolId: 'ai-technology' },
  'NX-LR-101': { accentHex: '#8B5CF6', schoolId: 'education-human' },
};

const DOC_LABELS: Record<CollectionDocKey, string> = {
  '00_MANUAL_GENERAL': 'Manual general y mapa curricular',
  '01_MODULO_1': 'Módulo 1',
  '02_MODULO_2': 'Módulo 2',
  '03_MODULO_3': 'Módulo 3',
  '04_MODULO_4': 'Módulo 4',
  '05_MODULO_5': 'Módulo 5',
  '06_MODULO_6': 'Módulo 6',
  '07_EVALUACIONES_Y_PROYECTO': 'Diagnóstico, prácticas opcionales y evaluación final',
  '08_GLOSARIO_Y_BIBLIOGRAFIA': 'Glosario y bibliografía verificada',
};

export interface CollectionRouteDeps {
  requireAuth?: RequestHandler;
  requireFacultyOrAdmin?: RequestHandler;
  checkInstructorCourseAssignment?: (
    instructorUid: string,
    catalogCourseId: string,
    bearerToken: string
  ) => Promise<boolean>;
  checkStudentCourseAuthorization?: (
    studentUid: string,
    catalogCourseId: string,
    bearerToken: string
  ) => Promise<boolean>;
  persistQuizAttempt?: (params: {
    uid: string;
    bearerToken: string;
    courseCode: CollectionCourseCode;
    catalogCourseId: string;
    quizId: string;
    scorePercent: number;
    correctCount: number;
    totalQuestions: number;
    passed: boolean;
    gradedAtIso: string;
    serverSignature: string;
  }) => Promise<{ persisted: boolean; attemptNumber: number; notice?: string }>;
  getCohortNow?: () => Date;
}

function readCourseSchema(code: CollectionCourseCode): Record<string, unknown> | null {
  const schemaPath = path.join(COLLECTION_ROOT, code, 'nexus-campus-schema.json');
  if (!fs.existsSync(schemaPath)) return null;
  const raw = fs.readFileSync(schemaPath, 'utf8');
  return JSON.parse(raw) as Record<string, unknown>;
}

function readFsStringArray(doc: FirestoreRestDocument | null, field: string): string[] {
  const entry = doc?.fields?.[field];
  if (!entry || !('arrayValue' in entry) || !Array.isArray(entry.arrayValue.values)) return [];
  return entry.arrayValue.values
    .map((v) => ('stringValue' in v ? v.stringValue : ''))
    .filter(Boolean);
}

function readFsNumberMap(doc: FirestoreRestDocument | null, field: string): Record<string, number> {
  const entry = doc?.fields?.[field];
  if (!entry || !('mapValue' in entry) || !entry.mapValue.fields) return {};
  const result: Record<string, number> = {};
  for (const [k, v] of Object.entries(entry.mapValue.fields)) {
    const raw =
      'integerValue' in v ? v.integerValue : 'doubleValue' in v ? v.doubleValue : undefined;
    const n = Number(raw);
    if (Number.isFinite(n) && n >= 0 && n <= 100) {
      result[k] = Math.round(n);
    }
  }
  return result;
}

function readFsInt(doc: FirestoreRestDocument | null, field: string, fallback = 0): number {
  const entry = doc?.fields?.[field];
  if (!entry) return fallback;
  const raw =
    'integerValue' in entry
      ? entry.integerValue
      : 'doubleValue' in entry
      ? entry.doubleValue
      : undefined;
  const n = Number(raw);
  return Number.isFinite(n) ? Math.floor(n) : fallback;
}

function toFsStringArray(items: string[]): FirestoreRestValue {
  return {
    arrayValue: {
      values: items.map((s) => ({ stringValue: s })),
    },
  };
}

function toFsIntMap(record: Record<string, number>): FirestoreRestValue {
  const fields: Record<string, FirestoreRestValue> = {};
  for (const [k, v] of Object.entries(record)) {
    fields[k] = toFsNumber(Math.round(v));
  }
  return { mapValue: { fields } };
}

async function defaultCheckInstructorCourseAssignment(
  instructorUid: string,
  catalogCourseId: string,
  bearerToken: string
): Promise<boolean> {
  try {
    const assignmentDoc = await firestoreRestGet(
      `instructorAssignments/${instructorUid}_${catalogCourseId}`,
      bearerToken
    );
    return Boolean(assignmentDoc && readFsString(assignmentDoc, 'status') === 'active');
  } catch {
    return false;
  }
}

async function defaultCheckStudentCourseAuthorization(
  studentUid: string,
  catalogCourseId: string,
  bearerToken: string
): Promise<boolean> {
  try {
    const authDoc = await firestoreRestGet(
      `users/${studentUid}/authorizedCourses/${catalogCourseId}`,
      bearerToken
    );
    return Boolean(authDoc && readFsString(authDoc, 'status') === 'active');
  } catch {
    return false;
  }
}

async function defaultPersistQuizAttempt(params: {
  uid: string;
  bearerToken: string;
  courseCode: CollectionCourseCode;
  catalogCourseId: string;
  quizId: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  gradedAtIso: string;
  serverSignature: string;
}): Promise<{ persisted: boolean; attemptNumber: number; notice?: string }> {
  try {
    const progressPath = `users/${params.uid}/courseProgress/${params.courseCode}`;
    const existingProgress = await firestoreRestGet(progressPath, params.bearerToken);

    const existingUnits = readFsStringArray(existingProgress, 'completedUnits');
    const existingModules = readFsStringArray(existingProgress, 'completedModules');
    const existingScores = readFsNumberMap(existingProgress, 'quizScores');
    const existingProjectNotes = readFsString(existingProgress, 'projectNotes') ?? '';
    const existingProjectUrl = readFsString(existingProgress, 'projectSubmissionUrl') ?? '';
    const existingLastIdx = readFsInt(existingProgress, 'lastSubtopicIndex', 0);

    const prevAttemptsRaw = readFsInt(existingProgress, 'quizAttemptCount', 0);
    const attemptNumber = Math.max(1, Math.min(100, prevAttemptsRaw + 1));

    const nextScores: Record<string, number> = {
      ...existingScores,
      [params.quizId]: params.scorePercent,
    };
    const nextProgressPercent = calculateCanonicalProgressPercent(
      existingModules,
      nextScores,
      existingProjectNotes,
      existingProjectUrl,
      COURSE_MODULE_COUNTS[params.courseCode]
    );

    const attemptHistoryEnabled = process.env.ENABLE_QUIZ_ATTEMPTS_HISTORY === 'true';
    const writes: FirestoreCommitWrite[] = [];

    if (attemptHistoryEnabled) {
      const attemptId = `qa_${params.courseCode.replace(/-/g, '')}_${params.quizId}_${Date.now()}_${crypto
        .randomBytes(3)
        .toString('hex')}`;
      writes.push({
        update: {
          name: firestoreDocName(`users/${params.uid}/quizAttempts/${attemptId}`),
          fields: {
            userId: toFsString(params.uid),
            courseCode: toFsString(params.courseCode),
            catalogCourseId: toFsString(params.catalogCourseId),
            quizId: toFsString(params.quizId),
            scorePercent: toFsNumber(params.scorePercent),
            correctCount: toFsNumber(params.correctCount),
            totalQuestions: toFsNumber(params.totalQuestions),
            attemptNumber: toFsNumber(attemptNumber),
            passed: toFsBool(params.passed),
            verifiedByServer: toFsString(params.serverSignature),
          },
        },
        updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
        currentDocument: { exists: false },
      });
    }

    const progressWrite: FirestoreCommitWrite = existingProgress
      ? {
          update: {
            name: firestoreDocName(progressPath),
            fields: {
              quizScores: toFsIntMap(nextScores),
              progressPercent: toFsNumber(nextProgressPercent),
              lastArea: toFsString(
                params.quizId === 'EXAMEN_FINAL' ? 'PROJECT_EVAL' : params.quizId
              ),
              lastSubtopicIndex: toFsNumber(Math.max(0, Math.min(20, existingLastIdx))),
            },
          },
          updateMask: {
            fieldPaths: ['quizScores', 'progressPercent', 'lastArea', 'lastSubtopicIndex'],
          },
          updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
          currentDocument: { exists: true },
        }
      : {
          update: {
            name: firestoreDocName(progressPath),
            fields: {
              userId: toFsString(params.uid),
              courseCode: toFsString(params.courseCode),
              catalogCourseId: toFsString(params.catalogCourseId),
              completedUnits: toFsStringArray(existingUnits),
              completedModules: toFsStringArray(existingModules),
              quizScores: toFsIntMap(nextScores),
              lastArea: toFsString(
                params.quizId === 'EXAMEN_FINAL' ? 'PROJECT_EVAL' : params.quizId
              ),
              lastSubtopicIndex: toFsNumber(0),
              projectNotes: toFsString(existingProjectNotes),
              projectSubmissionUrl: toFsString(existingProjectUrl),
              progressPercent: toFsNumber(nextProgressPercent),
            },
          },
          updateTransforms: [
            { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
            { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
          ],
          currentDocument: { exists: false },
        };

    writes.push(progressWrite);
    await firestoreRestCommit(writes, params.bearerToken);
    return { persisted: true, attemptNumber };
  } catch {
    return {
      persisted: false,
      attemptNumber: 1,
      notice:
        'Resultado de práctica calculado en el servidor. Para guardarlo en Firestore, verifica que las reglas de courseProgress estén desplegadas en Firebase Console.',
    };
  }
}

export function registerCollectionRoutes(
  app: Express,
  deps: CollectionRouteDeps = {}
): void {
  const requireAuth = deps.requireAuth ?? defaultRequireAuth;
  const requireFacultyOrAdmin =
    deps.requireFacultyOrAdmin ?? defaultRequireRoles('INSTRUCTOR', 'SUPER_ADMIN');
  const checkInstructorAssignment =
    deps.checkInstructorCourseAssignment ?? defaultCheckInstructorCourseAssignment;
  const checkStudentAuthorization =
    deps.checkStudentCourseAuthorization ?? defaultCheckStudentCourseAuthorization;
  const persistQuizAttempt = deps.persistQuizAttempt ?? defaultPersistQuizAttempt;

  async function verifyCourseContentAccess(
    rbac: NonNullable<AuthenticatedRequest['rbac']>,
    courseCode: CollectionCourseCode
  ): Promise<boolean> {
    if (rbac.role === 'SUPER_ADMIN') return true;
    const catalogCourseId = COLLECTION_TO_CATALOG_ID[courseCode];
    if (rbac.role === 'INSTRUCTOR') {
      return checkInstructorAssignment(rbac.uid, catalogCourseId, rbac.bearerToken);
    }
    return checkStudentAuthorization(rbac.uid, catalogCourseId, rbac.bearerToken);
  }

  // =========================================================================
  // 1. PUBLIC STUDENT-SAFE ENDPOINTS (Zero teacher keys, zero internal docs)
  // =========================================================================

  app.get('/api/collection', (_req, res) => {
    try {
      const courses = ORDERED_COURSE_CODES.map((code) => {
        const schema = readCourseSchema(code);
        if (!schema) return null;

        const modulesRaw = Array.isArray(schema.modules)
          ? (schema.modules as Array<Record<string, unknown>>)
          : [];
        const lessonsRaw = Array.isArray(schema.lessons)
          ? (schema.lessons as Array<Record<string, unknown>>)
          : [];
        const activitiesRaw = Array.isArray(schema.activities)
          ? (schema.activities as Array<Record<string, unknown>>)
          : [];
        const glossaryRaw = Array.isArray(schema.glossary)
          ? (schema.glossary as Array<Record<string, unknown>>)
          : [];
        const referencesRaw = Array.isArray(schema.references)
          ? (schema.references as Array<Record<string, unknown>>)
          : [];
        const finalProject = (schema.final_project || {}) as Record<string, unknown>;
        const objectives = schema.objectives;
        let outcomesCount = 0;
        if (Array.isArray(objectives)) {
          outcomesCount = objectives.length;
        } else if (objectives && typeof objectives === 'object') {
          const objRec = objectives as Record<string, unknown>;
          const firstArr = Object.values(objRec).find((v) => Array.isArray(v));
          outcomesCount = Array.isArray(firstArr) ? firstArr.length : 0;
        }

        const docs = ALLOWED_DOC_KEYS.filter((docKey) => {
          const modMatch = docKey.match(/^0([1-6])_MODULO_\d$/);
          if (modMatch && Number(modMatch[1]) > modulesRaw.length) return false;
          return true;
        }).map((docKey) => {
          const modMatch = docKey.match(/^0([1-6])_MODULO_\d$/);
          let label = DOC_LABELS[docKey];
          if (modMatch) {
            const modIdx = Number(modMatch[1]) - 1;
            const modTitle = modulesRaw[modIdx]?.title;
            if (typeof modTitle === 'string' && modTitle.trim()) {
              label = modTitle.trim();
            }
          }
          return {
            key: docKey,
            label,
            filename: `${docKey}.md`,
          };
        });

        const nestedLessonsCount = modulesRaw.reduce(
          (sum, m) => sum + (Array.isArray(m.lessons) ? m.lessons.length : 0),
          0
        );
        let resolvedLessonsCount = lessonsRaw.length > 0 ? lessonsRaw.length : nestedLessonsCount;
        if (resolvedLessonsCount === 0) {
          resolvedLessonsCount = modulesRaw.reduce((sum, _m, idx) => {
            const modFile = path.join(COLLECTION_ROOT, code, `0${idx + 1}_MODULO_${idx + 1}.md`);
            if (!fs.existsSync(modFile)) return sum;
            const txt = fs.readFileSync(modFile, 'utf8');
            const matches = txt.match(/^###\s+(?:Lecci[oó]n|Tema|\d+\.\d+)/gim);
            return sum + (matches ? matches.length : 0);
          }, 0);
        }

        const meta = SCHOOL_ACCENTS[code];

        return {
          code,
          officialCode: OFFICIAL_AU_CODES[code],
          courseId: String(schema.course_id || code.toLowerCase()),
          catalogCourseId: COLLECTION_TO_CATALOG_ID[code],
          title: String(schema.title || code),
          school: String(schema.school || '').replace(/^NEXUS\s+/i, 'AULEVORA '),
          schoolId: meta.schoolId,
          accentHex: meta.accentHex,
          level: 'AULEVORA 01 — STARTER',
          modality: '100 % Asíncrona',
          durationHours: Number(schema.duration_hours || 12),
          description: String(schema.description || ''),
          outcomesCount,
          modulesCount: modulesRaw.length,
          lessonsCount: resolvedLessonsCount,
          activitiesCount: activitiesRaw.length,
          assessmentsCount: modulesRaw.length + 2,
          questionsCount: modulesRaw.length * 10 + 30,
          glossaryCount: glossaryRaw.length,
          referencesCount: referencesRaw.length,
          finalProjectName: String(finalProject.name || finalProject.title || ''),
          priceMxn: 250,
          priceLabel: '$250 MXN',
          editorialStatus: 'Disponible · Modalidad 100 % Asíncrona',
          modules: modulesRaw.map((m, idx) => {
            const docKey = `0${idx + 1}_MODULO_${idx + 1}`;
            const presentation = getModulePresentation(code, docKey);
            return {
              moduleId: String(m.module_id || `${code.toLowerCase()}-m${idx + 1}`),
              number: idx + 1,
              title: String(m.title || `Módulo ${idx + 1}`),
              description: String(m.description || ''),
              duration: String(m.duration || '2 horas'),
              docKey,
              presentationPdf: presentation
                ? {
                    filename: presentation.filename,
                    pageCount: presentation.pageCount,
                    fileSizeKb: presentation.fileSizeKb,
                  }
                : null,
            };
          }),
          docs,
        };
      }).filter((item): item is NonNullable<typeof item> => Boolean(item));

      res.json({
        collectionTitle: 'AULEVORA — PROGRAMAS ACADÉMICOS',
        editorialStatus: `${courses.length} Programas Oficiales · Modalidad 100 % Asíncrona · $250 MXN por programa.`,
        transparencyNotice:
          'Programas de formación continua 100 % asíncrona de AULEVORA — Academia Digital ($250 MXN por programa). No cuentan con RVOE ni acreditación universitaria oficial externa.',
        verificationDate: '2026-12-29',
        totals: {
          courses: courses.length,
          hours: courses.reduce((sum, c) => sum + c.durationHours, 0),
          modules: courses.reduce((sum, c) => sum + c.modulesCount, 0),
          lessons: courses.reduce((sum, c) => sum + c.lessonsCount, 0),
          activities: courses.reduce((sum, c) => sum + c.activitiesCount, 0),
          questions: courses.reduce((sum, c) => sum + c.questionsCount, 0),
          glossaryTerms: courses.reduce((sum, c) => sum + c.glossaryCount, 0),
          references: courses.reduce((sum, c) => sum + c.referencesCount, 0),
        },
        courses,
      });
    } catch {
      res.status(500).json({ error: 'No se pudo cargar el índice de cursos en este momento.' });
    }
  });

  const getServerNowMs = (): number => {
    const now = deps.getCohortNow ? deps.getCohortNow() : new Date();
    const ms = now.getTime();
    return Number.isFinite(ms) ? ms : Date.now();
  };

  // Authoritative server clock & cohort schedule status (prevents local-clock bypass)
  const handleCohortStatus = (codeParam?: string) => {
    const nowMs = getServerNowMs();
    const resolvedCode = codeParam ? resolveInternalCourseCode(codeParam) : null;
    const cohort = getCohortConfigForCourse(resolvedCode ? OFFICIAL_AU_CODES[resolvedCode] : null);
    const moduleLocks: Record<
      number,
      {
        unlocked: boolean;
        unlockDateIso: string;
        classNumber: 1 | 2 | 3;
        lockedMessage: string;
      }
    > = {};

    for (let modNum = 1; modNum <= 6; modNum++) {
      moduleLocks[modNum] = {
        unlocked: isModuleUnlockedAt(cohort, modNum, nowMs),
        unlockDateIso: getModuleUnlockDateIso(cohort, modNum),
        classNumber: cohort.unlockMode === 'on_start' ? 1 : getModuleClassNumber(modNum),
        lockedMessage: buildModuleLockedMessage(cohort, modNum),
      };
    }

    return {
      serverNowMs: nowMs,
      serverNowIso: new Date(nowMs).toISOString(),
      timezone: COHORT_TIMEZONE,
      courseCode: resolvedCode,
      officialCode: resolvedCode ? OFFICIAL_AU_CODES[resolvedCode] : null,
      phase: getCohortPhase(cohort, nowMs),
      cohort,
      moduleLocks,
    };
  };

  app.get('/api/cohort/status', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(handleCohortStatus());
  });

  app.get('/api/cohort/status/:code', (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(handleCohortStatus(String(req.params.code || '')));
  });

  // Public free 1-lesson preview endpoint (strictly Lesson 1.1 only — zero paid lessons, zero quizzes, zero answer keys)
  app.get('/api/collection/:code/preview', (req, res) => {
    try {
      const code = resolveInternalCourseCode(String(req.params.code || ''));
      if (!code) {
        res.status(404).json({ error: 'Programa no encontrado en el catálogo activo.' });
        return;
      }

      const resolvedPath = path.resolve(COLLECTION_ROOT, code, '01_MODULO_1.md');
      if (!resolvedPath.startsWith(COLLECTION_ROOT + path.sep) || !fs.existsSync(resolvedPath)) {
        res.status(404).json({ error: 'Vista previa no disponible para este programa.' });
        return;
      }

      const schema = readCourseSchema(code);
      const rawMarkdown = fs.readFileSync(resolvedPath, 'utf8');
      const preview = extractFreeLessonPreview(rawMarkdown);
      const meta = SCHOOL_ACCENTS[code];

      res.json({
        code,
        officialCode: OFFICIAL_AU_CODES[code],
        catalogCourseId: COLLECTION_TO_CATALOG_ID[code],
        title: String(schema?.title || code),
        school: String(schema?.school || '').replace(/^NEXUS\s+/i, 'AULEVORA '),
        accentHex: meta.accentHex,
        moduleTitle: preview.moduleTitle,
        lessonTitle: preview.lessonTitle,
        estimatedReadMinutes: preview.estimatedReadMinutes,
        previewMarkdown: preview.previewMarkdown,
        isFreePreview: true,
        totalModules: COURSE_MODULE_COUNTS[code],
        totalLessonsInModule: 3,
        priceMxn: 250,
      });
    } catch {
      res.status(500).json({ error: 'No se pudo cargar la muestra gratuita en este momento.' });
    }
  });

  // Protected student course document endpoint — requires authentication + active per-course authorization + server-side sanitization
  app.get(
    '/api/collection/:code/doc/:docKey',
    requireAuth,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac;
        if (!rbac || !rbac.uid) {
          res.status(401).json({
            error: 'Debes iniciar sesión con tu cuenta autorizada para acceder al contenido del programa.',
          });
          return;
        }
        if (rbac.status === 'suspended') {
          res.status(403).json({ error: 'Tu cuenta se encuentra suspendida.' });
          return;
        }

        const code = resolveInternalCourseCode(String(req.params.code || ''));
        const docKey = String(req.params.docKey || '').trim().toUpperCase();

        if (!code) {
          res.status(404).json({ error: 'Curso no encontrado en el catálogo activo.' });
          return;
        }
        if (!isAllowedDocKey(docKey)) {
          res.status(404).json({ error: 'Documento no válido para este curso.' });
          return;
        }

        const hasAccess = await verifyCourseContentAccess(rbac, code);
        if (!hasAccess) {
          res.status(403).json({
            code: 'COURSE_NOT_AUTHORIZED',
            error:
              'Acceso restringido: este programa no está habilitado en tu campus. Solicita tu inscripción ($250 MXN) y espera la confirmación de pago por administración.',
          });
          return;
        }

        // Server-side cohort lock enforcement for enrolled students (admins/instructors retain preview access)
        if (rbac.role === 'STUDENT') {
          const cohort = getCohortConfigForCourse(OFFICIAL_AU_CODES[code] || code);
          const nowMs = getServerNowMs();
          const modNum = getModuleNumberFromDocKey(docKey);
          const targetModule =
            modNum ?? (docKey === '07_EVALUACIONES_Y_PROYECTO' ? 6 : null);

          if (targetModule !== null && !isModuleUnlockedAt(cohort, targetModule, nowMs)) {
            const unlockDateIso = getModuleUnlockDateIso(cohort, targetModule);
            const classNumber =
              cohort.unlockMode === 'on_start' ? 1 : getModuleClassNumber(targetModule);
            res.setHeader('Cache-Control', 'no-store');
            res.status(403).json({
              code: 'COHORT_MODULE_LOCKED',
              moduleNumber: targetModule,
              classNumber,
              unlockDateIso,
              serverNowIso: new Date(nowMs).toISOString(),
              error: buildModuleLockedMessage(cohort, targetModule),
            });
            return;
          }
        }

        const filePath = path.join(COLLECTION_ROOT, code, `${docKey}.md`);
        if (!fs.existsSync(filePath)) {
          res.status(404).json({ error: 'Archivo de contenido no encontrado.' });
          return;
        }

        const rawMarkdown = fs.readFileSync(filePath, 'utf8');
        const sanitizedMarkdown = sanitizePublicCourseMarkdown(docKey, rawMarkdown);

        res.json({
          code,
          docKey,
          audience: 'student_authorized',
          filename: `${docKey}.md`,
          markdown: sanitizedMarkdown,
        });
      } catch {
        res.status(500).json({ error: 'No se pudo cargar el documento del curso en este momento.' });
      }
    }
  );

  // Protected module academic summary presentation PDF download endpoint
  app.get(
    '/api/collection/:code/presentation/:docKey',
    requireAuth,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac;
        if (!rbac || !rbac.uid) {
          res.status(401).json({
            error: 'Debes iniciar sesión con tu cuenta autorizada para descargar la presentación del módulo.',
          });
          return;
        }
        if (rbac.status === 'suspended') {
          res.status(403).json({ error: 'Tu cuenta se encuentra suspendida.' });
          return;
        }

        const code = resolveInternalCourseCode(String(req.params.code || ''));
        const docKey = String(req.params.docKey || '').trim().toUpperCase();

        if (!code) {
          res.status(404).json({ error: 'Curso no encontrado en el catálogo activo.' });
          return;
        }
        if (!/^0[1-6]_MODULO_[1-6]$/.test(docKey)) {
          res.status(404).json({ error: 'Presentación de módulo no válida.' });
          return;
        }

        const hasAccess = await verifyCourseContentAccess(rbac, code);
        if (!hasAccess) {
          res.status(403).json({
            code: 'COURSE_NOT_AUTHORIZED',
            error:
              'Acceso restringido: solo los estudiantes con acceso habilitado a este programa pueden descargar sus presentaciones PDF.',
          });
          return;
        }

        if (rbac.role === 'STUDENT') {
          const cohort = getCohortConfigForCourse(OFFICIAL_AU_CODES[code] || code);
          const nowMs = getServerNowMs();
          const modNum = getModuleNumberFromDocKey(docKey);
          if (modNum !== null && !isModuleUnlockedAt(cohort, modNum, nowMs)) {
            const unlockDateIso = getModuleUnlockDateIso(cohort, modNum);
            const classNumber =
              cohort.unlockMode === 'on_start' ? 1 : getModuleClassNumber(modNum);
            res.setHeader('Cache-Control', 'no-store');
            res.status(403).json({
              code: 'COHORT_MODULE_LOCKED',
              moduleNumber: modNum,
              classNumber,
              unlockDateIso,
              serverNowIso: new Date(nowMs).toISOString(),
              error: buildModuleLockedMessage(cohort, modNum),
            });
            return;
          }
        }

        const presentation = getModulePresentation(code, docKey);
        if (!presentation) {
          res.status(404).json({ error: 'Presentación académica no encontrada para este módulo.' });
          return;
        }

        const resolvedPdfPath = path.resolve(
          PRESENTATIONS_ROOT,
          presentation.officialCode,
          presentation.filename
        );
        if (
          !resolvedPdfPath.startsWith(PRESENTATIONS_ROOT + path.sep) ||
          !fs.existsSync(resolvedPdfPath)
        ) {
          res.status(404).json({ error: 'Archivo PDF de la presentación no disponible.' });
          return;
        }

        const pdfBuffer = fs.readFileSync(resolvedPdfPath);
        const safeFilename = presentation.filename.replace(/[^A-Za-z0-9._-]/g, '_');

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${safeFilename}"`);
        res.setHeader('Content-Length', String(pdfBuffer.length));
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('Cache-Control', 'private, max-age=3600');
        res.status(200).send(pdfBuffer);
      } catch {
        res.status(500).json({
          error: 'No se pudo descargar la presentación PDF en este momento.',
        });
      }
    }
  );

  // =========================================================================
  // 2. SERVER-SIDE QUIZ GRADING ENDPOINT (Authenticated students / users)
  //    Never trusts client-supplied scores, percentages, or answer keys.
  // =========================================================================
  app.post(
    '/api/collection/:courseCode/submit-quiz',
    requireAuth,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac;
        if (!rbac || !rbac.uid) {
          res.status(401).json({ error: 'Debes iniciar sesión para evaluar y registrar tu intento.' });
          return;
        }
        if (rbac.status === 'suspended') {
          res.status(403).json({ error: 'Tu cuenta se encuentra suspendida.' });
          return;
        }
        if (!rbac.emailVerified) {
          res.status(403).json({ error: 'Debes verificar tu cuenta antes de registrar evaluaciones.' });
          return;
        }

        const courseCode = resolveInternalCourseCode(String(req.params.courseCode || ''));
        if (!courseCode) {
          res.status(404).json({ error: 'El curso indicado no existe en el catálogo activo.' });
          return;
        }

        const hasAccess = await verifyCourseContentAccess(rbac, courseCode);
        if (!hasAccess) {
          res.status(403).json({
            code: 'COURSE_NOT_AUTHORIZED',
            error:
              'Acceso denegado: solo los estudiantes con acceso activo a este programa pueden presentar evaluaciones.',
          });
          return;
        }

        const quizId = String(req.body?.quizId || '').trim().toUpperCase();
        if (!isAllowedQuizId(quizId)) {
          res.status(400).json({
            error:
              'El cuestionario indicado no pertenece a este curso (usa 01_MODULO_1..06_MODULO_6 o EXAMEN_FINAL).',
          });
          return;
        }

        if (rbac.role === 'STUDENT') {
          const cohort = getCohortConfigForCourse(OFFICIAL_AU_CODES[courseCode] || courseCode);
          const nowMs = getServerNowMs();
          const targetModule =
            quizId === 'EXAMEN_FINAL' ? 6 : getModuleNumberFromDocKey(quizId);
          if (targetModule !== null && !isModuleUnlockedAt(cohort, targetModule, nowMs)) {
            const unlockDateIso = getModuleUnlockDateIso(cohort, targetModule);
            const classNumber =
              cohort.unlockMode === 'on_start' ? 1 : getModuleClassNumber(targetModule);
            res.setHeader('Cache-Control', 'no-store');
            res.status(403).json({
              code: 'COHORT_MODULE_LOCKED',
              moduleNumber: targetModule,
              classNumber,
              unlockDateIso,
              serverNowIso: new Date(nowMs).toISOString(),
              error: buildModuleLockedMessage(cohort, targetModule),
            });
            return;
          }
        }

        const grading = gradeQuizSubmission(courseCode, quizId, req.body?.answers);
        if (!grading.ok) {
          res.status(400).json({ error: grading.error });
          return;
        }

        const gradedAtIso = new Date().toISOString();
        const catalogCourseId = COLLECTION_TO_CATALOG_ID[courseCode];
        const provisionalSig = signQuizAttemptRecord({
          uid: rbac.uid,
          courseCode,
          quizId,
          scorePercent: grading.result.scorePercent,
          correctCount: grading.result.correctCount,
          totalQuestions: grading.result.totalQuestions,
          attemptNumber: 1,
          gradedAtIso,
        });

        const persistence = await persistQuizAttempt({
          uid: rbac.uid,
          bearerToken: rbac.bearerToken,
          courseCode,
          catalogCourseId,
          quizId,
          scorePercent: grading.result.scorePercent,
          correctCount: grading.result.correctCount,
          totalQuestions: grading.result.totalQuestions,
          passed: grading.result.passed,
          gradedAtIso,
          serverSignature: provisionalSig,
        });

        // Return ONLY student-permitted formative practice result (NEVER answer keys)
        res.json({
          courseCode: grading.result.courseCode,
          quizId: grading.result.quizId,
          evaluationType: 'formative_self_assessment',
          officialGradeAffected: false,
          attemptHistoryEnabled: process.env.ENABLE_QUIZ_ATTEMPTS_HISTORY === 'true',
          totalQuestions: grading.result.totalQuestions,
          correctCount: grading.result.correctCount,
          scorePercent: grading.result.scorePercent,
          passingScore: grading.result.passingScore,
          passed: grading.result.passed,
          attemptNumber: persistence.attemptNumber,
          gradedAt: gradedAtIso,
          persistedToFirestore: persistence.persisted,
          storageNotice: persistence.notice ?? null,
          itemResults: grading.result.itemResults,
        });
      } catch {
        res.status(500).json({
          error: 'No se pudo procesar tu evaluación en el servidor. Intenta nuevamente.',
        });
      }
    }
  );

  // =========================================================================
  // 3. PROTECTED INTERNAL FACULTY & ADMIN ENDPOINTS (INSTRUCTOR / SUPER_ADMIN)
  //    Full unsanitized docs, teacher answer keys, comparative matrix & JSON schema.
  // =========================================================================

  app.get(
    '/api/faculty/collection/matrix',
    requireAuth,
    requireFacultyOrAdmin,
    (_req, res) => {
      try {
        const matrixPath = path.join(COLLECTION_ROOT, '00_INDICE_Y_MATRIZ_COMPARATIVA.md');
        if (!fs.existsSync(matrixPath)) {
          res.status(404).json({ error: 'Matriz comparativa no encontrada.' });
          return;
        }
        const markdown = fs.readFileSync(matrixPath, 'utf8');
        res.json({
          audience: 'faculty_admin_internal',
          filename: '00_INDICE_Y_MATRIZ_COMPARATIVA.md',
          markdown,
        });
      } catch {
        res.status(500).json({ error: 'No se pudo cargar la matriz comparativa.' });
      }
    }
  );

  app.get(
    '/api/faculty/collection/:code/doc/:docKey',
    requireAuth,
    requireFacultyOrAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const code = resolveInternalCourseCode(String(req.params.code || ''));
        const docKey = String(req.params.docKey || '').trim().toUpperCase();

        if (!code) {
          res.status(404).json({ error: 'Curso no encontrado en la Primera Colección.' });
          return;
        }
        if (!isAllowedDocKey(docKey)) {
          res.status(404).json({ error: 'Documento no válido para este curso.' });
          return;
        }

        // Enforce course-scoped isolation for INSTRUCTOR (SUPER_ADMIN has access to all 5 courses)
        if (rbac.role === 'INSTRUCTOR') {
          const catalogCourseId = COLLECTION_TO_CATALOG_ID[code];
          const assigned = await checkInstructorAssignment(
            rbac.uid,
            catalogCourseId,
            rbac.bearerToken
          );
          if (!assigned) {
            res.status(403).json({
              error:
                'Acceso denegado: solo puedes consultar documentación docente de los cursos asignados a tu cuenta.',
            });
            return;
          }
        }

        const filePath = path.join(COLLECTION_ROOT, code, `${docKey}.md`);
        if (!fs.existsSync(filePath)) {
          res.status(404).json({ error: 'Archivo de contenido no encontrado.' });
          return;
        }

        const markdown = fs.readFileSync(filePath, 'utf8');
        res.json({
          code,
          docKey,
          audience: 'faculty_admin_internal',
          filename: `${docKey}.md`,
          markdown,
        });
      } catch {
        res.status(500).json({ error: 'No se pudo cargar el documento docente solicitado.' });
      }
    }
  );

  app.get(
    '/api/faculty/collection/:code/schema',
    requireAuth,
    requireFacultyOrAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const code = resolveInternalCourseCode(String(req.params.code || ''));
        if (!code) {
          res.status(404).json({ error: 'Curso no encontrado en la Primera Colección.' });
          return;
        }

        if (rbac.role === 'INSTRUCTOR') {
          const catalogCourseId = COLLECTION_TO_CATALOG_ID[code];
          const assigned = await checkInstructorAssignment(
            rbac.uid,
            catalogCourseId,
            rbac.bearerToken
          );
          if (!assigned) {
            res.status(403).json({
              error:
                'Acceso denegado: solo puedes consultar esquemas de los cursos asignados a tu cuenta.',
            });
            return;
          }
        }

        const schema = readCourseSchema(code);
        if (!schema) {
          res.status(404).json({ error: 'Esquema JSON no encontrado.' });
          return;
        }

        res.json({
          code,
          audience: 'faculty_admin_internal',
          filename: 'nexus-campus-schema.json',
          schema,
        });
      } catch {
        res.status(500).json({ error: 'No se pudo cargar el esquema del curso.' });
      }
    }
  );
}
