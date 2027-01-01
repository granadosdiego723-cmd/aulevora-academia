import crypto from 'node:crypto';
import type { Express, RequestHandler, Response } from 'express';
import { COURSES } from '../data/academyData.ts';
import {
  formatCdmxFullDateTime,
  getCohortConfigForCourse,
  getFinalAssessmentUnlockDateIso,
  isFinalAssessmentUnlockedAt,
} from '../config/cohortConfig.ts';
import {
  COLLECTION_TO_CATALOG_ID,
  COURSE_MODULE_COUNTS,
  OFFICIAL_AU_CODES,
  ORDERED_COURSE_CODES,
  calculateCanonicalProgressPercent,
  resolveInternalCourseCode,
  signQuizAttemptRecord,
  type CollectionCourseCode,
} from './collectionQuizEngine.ts';
import {
  FINAL_QUIZ_MIN_PASSING_CORRECT,
  FINAL_QUIZ_MIN_PASSING_PERCENT,
  FINAL_QUIZ_TOTAL_QUESTIONS,
  FINAL_QUIZ_VERSION,
  buildShuffledFinalQuizForClient,
  gradeFinalQuizAnswers,
} from './finalQuizBank.ts';
import {
  firestoreDocName,
  firestoreRestCommit,
  firestoreRestGet,
  firestoreRestGetPublic,
  firestoreRestList,
  readFsBool,
  readFsNumber,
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

export const INSTITUTIONAL_CERTIFICATE_MODALITY = 'Aprendizaje autogestivo en línea';
export const INSTITUTIONAL_CERTIFICATE_DISCLAIMER =
  'Documento de carácter institucional y no oficial. Acredita la finalización del programa dentro de AULEVORA Academia Digital. No equivale a un título académico, grado, certificación oficial ni documento con RVOE.';

export function isValidParticipantFullName(
  rawName: string | null | undefined,
  email?: string | null
): boolean {
  const name = (rawName || '').trim();
  if (name.length < 3 || name.length > 120) return false;
  if (name.includes('@')) return false;
  if (/^(uid_|user_|estudiante\b|usuario\b|nombre del estudiante\b|estudiante aulevora\b)/i.test(name)) {
    return false;
  }
  if (email && name.toLowerCase() === email.trim().toLowerCase()) return false;
  return /[\p{L}]/u.test(name);
}

const FOLIO_REGEX = /^AUL-\d{4}-[A-Z0-9]{4,8}-[A-F0-9]{8}$/;

const CERT_SIGNING_SECRET =
  process.env.QUIZ_SIGNING_SECRET?.trim() ||
  process.env.CERTIFICATE_SIGNING_SECRET?.trim() ||
  crypto.randomBytes(32).toString('hex');

export interface IssuedInstitutionalCertificate {
  id: string;
  folio: string;
  verificationCode: string;
  userId: string;
  studentName: string;
  courseId: string;
  courseCode: string;
  collectionCode: CollectionCourseCode;
  courseTitle: string;
  schoolId: string;
  modality: string;
  quizCorrectCount: number;
  quizTotalQuestions: number;
  quizScorePercent: number;
  quizVersion: string;
  status: 'issued' | 'revoked';
  issuedAt: string;
  issuedBy: string;
  disclaimer: string;
}

export interface StudentProgressSnapshot {
  completedModules: string[];
  completedUnits: string[];
  visitedUnits: string[];
  quizScores: Record<string, number>;
  moduleCompletedAt: Record<string, string>;
  lastArea: string;
  lastSubtopicIndex: number;
  readingMode: string;
  projectNotes: string;
  projectSubmissionUrl: string;
  progressPercent: number;
  exists: boolean;
}

export interface FinalCertificationRouteDeps {
  getNow?: () => Date;
  requireAuth?: RequestHandler;
  requireSuperAdmin?: RequestHandler;
  checkStudentCourseAuthorization?: (
    uid: string,
    catalogCourseId: string,
    bearerToken: string
  ) => Promise<boolean>;
  readStudentCourseProgress?: (
    uid: string,
    courseCode: CollectionCourseCode,
    bearerToken: string
  ) => Promise<StudentProgressSnapshot>;
  readExistingCertificate?: (
    certDocId: string,
    bearerToken: string
  ) => Promise<IssuedInstitutionalCertificate | null>;
  hasPassedFinalQuizAttempt?: (
    uid: string,
    courseCode: CollectionCourseCode,
    bearerToken: string
  ) => Promise<boolean>;
  persistFinalQuizAndCertificate?: (params: {
    uid: string;
    studentName: string;
    bearerToken: string;
    courseCode: CollectionCourseCode;
    officialCode: string;
    catalogCourseId: string;
    courseTitle: string;
    schoolId: string;
    progress: StudentProgressSnapshot;
    correctCount: number;
    scorePercent: number;
    passed: boolean;
    gradedAtIso: string;
    quizSignature: string;
    existingCertificate: IssuedInstitutionalCertificate | null;
  }) => Promise<{
    persisted: boolean;
    attemptNumber: number;
    certificate: IssuedInstitutionalCertificate | null;
  }>;
  readPublicCertificateByFolio?: (
    folio: string
  ) => Promise<{
    folio: string;
    studentName: string;
    courseCode: string;
    courseTitle: string;
    modality: string;
    issuedAt: string;
    status: 'issued' | 'revoked';
  } | null>;
}

export function getRequiredModuleKeys(courseCode: CollectionCourseCode): string[] {
  const count = COURSE_MODULE_COUNTS[courseCode];
  return Array.from({ length: count }, (_, idx) => `0${idx + 1}_MODULO_${idx + 1}`);
}

export function deterministicCertificateDocId(
  uid: string,
  officialCode: string
): string {
  const cleanCode = officialCode.replace(/[^A-Z0-9]/gi, '').toUpperCase();
  return `aulevora_${uid}_${cleanCode}`;
}

export function generateInstitutionalFolio(officialCode: string): string {
  const year = new Date().getUTCFullYear();
  const shortCode = officialCode.replace(/^AU-/i, '').replace(/[^A-Z0-9]/gi, '').toUpperCase();
  const randomHex = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `AUL-${year}-${shortCode}-${randomHex}`;
}

export function signInstitutionalCertificate(params: {
  userId: string;
  officialCode: string;
  folio: string;
  quizScorePercent: number;
  issuedAt: string;
}): string {
  const canonical = [
    params.userId,
    params.officialCode,
    params.folio,
    params.quizScorePercent,
    params.issuedAt,
  ].join('|');
  return crypto
    .createHmac('sha256', CERT_SIGNING_SECRET)
    .update(canonical)
    .digest('hex')
    .slice(0, 64);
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

function readFsStringMap(doc: FirestoreRestDocument | null, field: string): Record<string, string> {
  const entry = doc?.fields?.[field];
  if (!entry || !('mapValue' in entry) || !entry.mapValue.fields) return {};
  const result: Record<string, string> = {};
  for (const [k, v] of Object.entries(entry.mapValue.fields)) {
    if ('stringValue' in v && v.stringValue) {
      result[k] = v.stringValue;
    }
  }
  return result;
}

function readFsTimestamp(doc: FirestoreRestDocument | null, field: string): string | null {
  const entry = doc?.fields?.[field];
  if (!entry) return null;
  if ('timestampValue' in entry && typeof entry.timestampValue === 'string') {
    return entry.timestampValue;
  }
  if ('stringValue' in entry && typeof entry.stringValue === 'string') {
    return entry.stringValue;
  }
  return null;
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

function toFsStringMap(record: Record<string, string>): FirestoreRestValue {
  const fields: Record<string, FirestoreRestValue> = {};
  for (const [k, v] of Object.entries(record)) {
    fields[k] = toFsString(v);
  }
  return { mapValue: { fields } };
}

function getCatalogMeta(courseCode: CollectionCourseCode) {
  const catalogCourseId = COLLECTION_TO_CATALOG_ID[courseCode];
  const officialCode = OFFICIAL_AU_CODES[courseCode];
  const course = COURSES.find((c) => c.id === catalogCourseId);
  return {
    catalogCourseId,
    officialCode,
    title: course?.title ?? officialCode,
    schoolId: course?.schoolId ?? 'ai-technology',
  };
}

function parseCertificateDoc(
  docId: string,
  doc: FirestoreRestDocument
): IssuedInstitutionalCertificate {
  const courseCode = readFsString(doc, 'courseCode') || 'AU-AI-101';
  const resolvedInternal = resolveInternalCourseCode(courseCode) || 'NX-AI-101';
  const verificationCode =
    readFsString(doc, 'verificationCode') || readFsString(doc, 'folio') || '';
  const statusRaw = readFsString(doc, 'status');
  const issuedAt =
    readFsString(doc, 'issuedAtIso') ||
    readFsTimestamp(doc, 'createdAt') ||
    new Date().toISOString();
  const scorePct = readFsNumber(doc, 'quizScorePercent') ?? 100;
  const correctCount =
    readFsNumber(doc, 'quizCorrectCount') ?? Math.round((scorePct / 100) * 10);

  return {
    id: docId,
    folio: verificationCode,
    verificationCode,
    userId: readFsString(doc, 'userId') || '',
    studentName: readFsString(doc, 'studentName') || 'Estudiante',
    courseId: readFsString(doc, 'courseId') || COLLECTION_TO_CATALOG_ID[resolvedInternal],
    courseCode,
    collectionCode: resolvedInternal,
    courseTitle: readFsString(doc, 'courseTitle') || courseCode,
    schoolId: readFsString(doc, 'schoolId') || 'ai-technology',
    modality: readFsString(doc, 'modality') || INSTITUTIONAL_CERTIFICATE_MODALITY,
    quizCorrectCount: correctCount,
    quizTotalQuestions: readFsNumber(doc, 'quizTotalQuestions') ?? FINAL_QUIZ_TOTAL_QUESTIONS,
    quizScorePercent: scorePct,
    quizVersion: readFsString(doc, 'quizVersion') || FINAL_QUIZ_VERSION,
    status: statusRaw === 'revoked' ? 'revoked' : 'issued',
    issuedAt,
    issuedBy: readFsString(doc, 'issuedBy') || 'sistema@aulevora.digital',
    disclaimer: INSTITUTIONAL_CERTIFICATE_DISCLAIMER,
  };
}

async function defaultCheckStudentCourseAuthorization(
  uid: string,
  catalogCourseId: string,
  bearerToken: string
): Promise<boolean> {
  try {
    const authDoc = await firestoreRestGet(
      `users/${uid}/authorizedCourses/${catalogCourseId}`,
      bearerToken
    );
    return Boolean(authDoc && readFsString(authDoc, 'status') === 'active');
  } catch {
    return false;
  }
}

async function defaultReadStudentCourseProgress(
  uid: string,
  courseCode: CollectionCourseCode,
  bearerToken: string
): Promise<StudentProgressSnapshot> {
  const doc = await firestoreRestGet(`users/${uid}/courseProgress/${courseCode}`, bearerToken);
  if (!doc) {
    return {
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
      exists: false,
    };
  }

  return {
    completedModules: readFsStringArray(doc, 'completedModules'),
    completedUnits: readFsStringArray(doc, 'completedUnits'),
    visitedUnits: readFsStringArray(doc, 'visitedUnits'),
    quizScores: readFsNumberMap(doc, 'quizScores'),
    moduleCompletedAt: readFsStringMap(doc, 'moduleCompletedAt'),
    lastArea: readFsString(doc, 'lastArea') || 'OVERVIEW',
    lastSubtopicIndex: readFsNumber(doc, 'lastSubtopicIndex') ?? 0,
    readingMode: readFsString(doc, 'readingMode') || 'subtopics',
    projectNotes: readFsString(doc, 'projectNotes') || '',
    projectSubmissionUrl: readFsString(doc, 'projectSubmissionUrl') || '',
    progressPercent: readFsNumber(doc, 'progressPercent') ?? 0,
    exists: true,
  };
}

async function defaultReadExistingCertificate(
  certDocId: string,
  bearerToken: string
): Promise<IssuedInstitutionalCertificate | null> {
  try {
    const doc = await firestoreRestGet(`certificates/${certDocId}`, bearerToken);
    if (!doc) return null;
    return parseCertificateDoc(certDocId, doc);
  } catch {
    return null;
  }
}

async function defaultReadPublicCertificateByFolio(folio: string) {
  const doc = await firestoreRestGetPublic(`certificateRegistry/${folio}`);
  if (!doc) return null;
  const statusRaw = readFsString(doc, 'status');
  return {
    folio: readFsString(doc, 'folio') || folio,
    studentName: readFsString(doc, 'studentName') || 'Estudiante',
    courseCode: readFsString(doc, 'courseCode') || '',
    courseTitle: readFsString(doc, 'courseTitle') || '',
    modality: readFsString(doc, 'modality') || INSTITUTIONAL_CERTIFICATE_MODALITY,
    issuedAt:
      readFsString(doc, 'issuedAtIso') ||
      readFsTimestamp(doc, 'createdAt') ||
      new Date().toISOString(),
    status: (statusRaw === 'revoked' ? 'revoked' : 'issued') as 'issued' | 'revoked',
  };
}

async function defaultHasPassedFinalQuizAttempt(
  uid: string,
  courseCode: CollectionCourseCode,
  bearerToken: string
): Promise<boolean> {
  try {
    const attempts = await firestoreRestList(`users/${uid}/quizAttempts`, bearerToken, 100);
    return attempts.some((doc) => {
      const docCourse = readFsString(doc, 'courseCode');
      const docQuizId = readFsString(doc, 'quizId');
      const passedField = doc.fields?.passed;
      const isPassed =
        Boolean(passedField && 'booleanValue' in passedField && passedField.booleanValue === true);
      const score = readFsNumber(doc, 'scorePercent') ?? 0;
      const sig = readFsString(doc, 'verifiedByServer');
      return (
        docCourse === courseCode &&
        docQuizId === 'EXAMEN_FINAL' &&
        isPassed &&
        score >= FINAL_QUIZ_MIN_PASSING_PERCENT &&
        Boolean(sig && sig.length > 0)
      );
    });
  } catch {
    return false;
  }
}

async function defaultPersistFinalQuizAndCertificate(params: {
  uid: string;
  studentName: string;
  bearerToken: string;
  courseCode: CollectionCourseCode;
  officialCode: string;
  catalogCourseId: string;
  courseTitle: string;
  schoolId: string;
  progress: StudentProgressSnapshot;
  correctCount: number;
  scorePercent: number;
  passed: boolean;
  gradedAtIso: string;
  quizSignature: string;
  existingCertificate: IssuedInstitutionalCertificate | null;
}): Promise<{
  persisted: boolean;
  attemptNumber: number;
  certificate: IssuedInstitutionalCertificate | null;
}> {
  const progressPath = `users/${params.uid}/courseProgress/${params.courseCode}`;
  const existingAttempts = await firestoreRestList(
    `users/${params.uid}/quizAttempts`,
    params.bearerToken,
    100
  ).catch(() => []);
  const sameFinalAttempts = existingAttempts.filter(
    (d) =>
      readFsString(d, 'courseCode') === params.courseCode &&
      readFsString(d, 'quizId') === 'EXAMEN_FINAL'
  );
  const attemptNumber = Math.max(1, Math.min(100, sameFinalAttempts.length + 1));

  const prevFinalBest = params.progress.quizScores.EXAMEN_FINAL ?? 0;
  const nextScores: Record<string, number> = {
    ...params.progress.quizScores,
    EXAMEN_FINAL: Math.max(prevFinalBest, params.scorePercent),
  };
  const nextProgressPercent = calculateCanonicalProgressPercent(
    params.progress.completedModules,
    nextScores,
    params.progress.projectNotes,
    params.progress.projectSubmissionUrl,
    COURSE_MODULE_COUNTS[params.courseCode]
  );

  const attemptId = `qa_final_${params.courseCode.replace(/-/g, '')}_${Date.now()}_${crypto
    .randomBytes(3)
    .toString('hex')}`;

  const writes: FirestoreCommitWrite[] = [
    {
      currentDocument: { exists: false },
      update: {
        name: firestoreDocName(`users/${params.uid}/quizAttempts/${attemptId}`),
        fields: {
          userId: toFsString(params.uid),
          courseCode: toFsString(params.courseCode),
          catalogCourseId: toFsString(params.catalogCourseId),
          quizId: toFsString('EXAMEN_FINAL'),
          scorePercent: toFsNumber(params.scorePercent),
          correctCount: toFsNumber(params.correctCount),
          totalQuestions: toFsNumber(FINAL_QUIZ_TOTAL_QUESTIONS),
          attemptNumber: toFsNumber(attemptNumber),
          passed: toFsBool(params.passed),
          verifiedByServer: toFsString(params.quizSignature),
          quizVersion: toFsString(FINAL_QUIZ_VERSION),
        },
      },
      updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
    },
    params.progress.exists
      ? {
          currentDocument: { exists: true },
          update: {
            name: firestoreDocName(progressPath),
            fields: {
              quizScores: toFsIntMap(nextScores),
              progressPercent: toFsNumber(nextProgressPercent),
              lastArea: toFsString('PROJECT_EVAL'),
              lastSubtopicIndex: toFsNumber(0),
            },
          },
          updateMask: {
            fieldPaths: ['quizScores', 'progressPercent', 'lastArea', 'lastSubtopicIndex'],
          },
          updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
        }
      : {
          currentDocument: { exists: false },
          update: {
            name: firestoreDocName(progressPath),
            fields: {
              userId: toFsString(params.uid),
              courseCode: toFsString(params.courseCode),
              catalogCourseId: toFsString(params.catalogCourseId),
              completedUnits: toFsStringArray(params.progress.completedUnits),
              visitedUnits: toFsStringArray(params.progress.visitedUnits),
              completedModules: toFsStringArray(params.progress.completedModules),
              moduleCompletedAt: toFsStringMap(params.progress.moduleCompletedAt),
              quizScores: toFsIntMap(nextScores),
              lastArea: toFsString('PROJECT_EVAL'),
              lastSubtopicIndex: toFsNumber(0),
              readingMode: toFsString(params.progress.readingMode || 'subtopics'),
              projectNotes: toFsString(params.progress.projectNotes || ''),
              projectSubmissionUrl: toFsString(params.progress.projectSubmissionUrl || ''),
              progressPercent: toFsNumber(nextProgressPercent),
            },
          },
          updateTransforms: [
            { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
            { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
          ],
        },
  ];

  let issuedCert: IssuedInstitutionalCertificate | null = params.existingCertificate;

  if (params.passed && !issuedCert) {
    const certDocId = deterministicCertificateDocId(params.uid, params.officialCode);
    const folio = generateInstitutionalFolio(params.officialCode);
    const serverSignature = signInstitutionalCertificate({
      userId: params.uid,
      officialCode: params.officialCode,
      folio,
      quizScorePercent: params.scorePercent,
      issuedAt: params.gradedAtIso,
    });

    writes.push(
      {
        currentDocument: { exists: false },
        update: {
          name: firestoreDocName(`certificates/${certDocId}`),
          fields: {
            userId: toFsString(params.uid),
            studentName: toFsString(params.studentName.slice(0, 120)),
            courseId: toFsString(params.catalogCourseId),
            courseCode: toFsString(params.officialCode),
            collectionCode: toFsString(params.courseCode),
            courseTitle: toFsString(params.courseTitle.slice(0, 160)),
            schoolId: toFsString(params.schoolId),
            verificationCode: toFsString(folio),
            status: toFsString('issued'),
            issuedBy: toFsString('sistema@aulevora.digital'),
            modality: toFsString(INSTITUTIONAL_CERTIFICATE_MODALITY),
            quizScorePercent: toFsNumber(params.scorePercent),
            quizCorrectCount: toFsNumber(params.correctCount),
            quizTotalQuestions: toFsNumber(FINAL_QUIZ_TOTAL_QUESTIONS),
            quizVersion: toFsString(FINAL_QUIZ_VERSION),
            issuedAtIso: toFsString(params.gradedAtIso),
            serverSignature: toFsString(serverSignature),
          },
        },
        updateTransforms: [
          { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
          { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
        ],
      },
      {
        currentDocument: { exists: false },
        update: {
          name: firestoreDocName(`certificateRegistry/${folio}`),
          fields: {
            folio: toFsString(folio),
            certificateId: toFsString(certDocId),
            studentName: toFsString(params.studentName.slice(0, 120)),
            courseCode: toFsString(params.officialCode),
            courseTitle: toFsString(params.courseTitle.slice(0, 160)),
            modality: toFsString(INSTITUTIONAL_CERTIFICATE_MODALITY),
            status: toFsString('issued'),
            issuedAtIso: toFsString(params.gradedAtIso),
          },
        },
        updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
      }
    );

    issuedCert = {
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
  }

  await firestoreRestCommit(writes, params.bearerToken);
  return {
    persisted: true,
    attemptNumber,
    certificate: issuedCert,
  };
}

export function registerFinalCertificationRoutes(
  app: Express,
  deps: FinalCertificationRouteDeps = {}
): void {
  const requireAuth = deps.requireAuth ?? defaultRequireAuth;
  const requireSuperAdmin = deps.requireSuperAdmin ?? defaultRequireRoles('SUPER_ADMIN');
  const checkAuthz =
    deps.checkStudentCourseAuthorization ?? defaultCheckStudentCourseAuthorization;
  const readProgress = deps.readStudentCourseProgress ?? defaultReadStudentCourseProgress;
  const readExistingCert = deps.readExistingCertificate ?? defaultReadExistingCertificate;
  const hasPassedFinalAttempt =
    deps.hasPassedFinalQuizAttempt ?? defaultHasPassedFinalQuizAttempt;
  const persistSubmission =
    deps.persistFinalQuizAndCertificate ?? defaultPersistFinalQuizAndCertificate;
  const readPublicFolio =
    deps.readPublicCertificateByFolio ?? defaultReadPublicCertificateByFolio;
  const getNow = deps.getNow ?? (() => new Date());

  /**
   * The final assessment and certificate eligibility are tied to the cohort's
   * last week. This server-side check is authoritative and cannot be bypassed
   * by client clock changes or the admin-only browser simulator.
   */
  function requireFinalAssessmentWindow(
    courseCode: CollectionCourseCode,
    res: Response
  ): boolean {
    const cohort = getCohortConfigForCourse(OFFICIAL_AU_CODES[courseCode] ?? courseCode);
    const unlockAt = getFinalAssessmentUnlockDateIso(cohort);
    const unlockAtMs = Date.parse(unlockAt);
    if (!Number.isFinite(unlockAtMs)) {
      res.status(503).json({
        code: 'FINAL_ASSESSMENT_SCHEDULE_UNAVAILABLE',
        error: 'La fecha de apertura de la evaluación final no está configurada correctamente. Contacta al equipo académico.',
      });
      return false;
    }

    if (!isFinalAssessmentUnlockedAt(cohort, getNow().getTime())) {
      res.status(403).json({
        code: 'FINAL_ASSESSMENT_LOCKED',
        unlockAt,
        error: `La evaluación final se habilitará durante la última semana, el ${formatCdmxFullDateTime(unlockAt)}.`,
      });
      return false;
    }
    return true;
  }

  async function hasCourseAccess(
    rbac: NonNullable<AuthenticatedRequest['rbac']>,
    courseCode: CollectionCourseCode
  ): Promise<boolean> {
    if (rbac.role === 'SUPER_ADMIN') return true;
    return checkAuthz(rbac.uid, COLLECTION_TO_CATALOG_ID[courseCode], rbac.bearerToken);
  }

  // =========================================================================
  // 1. GET FINAL QUIZ (10 shuffled questions, ZERO answer keys)
  //    Strictly blocked until the cohort's last week AND all modules are complete.
  // =========================================================================
  app.get(
    '/api/programs/:courseCode/final-quiz',
    requireAuth,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac;
        if (!rbac || !rbac.uid) {
          res.status(401).json({ error: 'Debes iniciar sesión para acceder al cuestionario final.' });
          return;
        }
        if (rbac.status === 'suspended') {
          res.status(403).json({ error: 'Tu cuenta se encuentra suspendida.' });
          return;
        }

        const internalCode = resolveInternalCourseCode(String(req.params.courseCode || ''));
        if (!internalCode) {
          res.status(404).json({ error: 'Programa no encontrado en el catálogo de AULEVORA.' });
          return;
        }

        const allowed = await hasCourseAccess(rbac, internalCode);
        if (!allowed) {
          res.status(403).json({
            code: 'COURSE_NOT_AUTHORIZED',
            error: 'No tienes acceso activo a este programa.',
          });
          return;
        }

        if (!requireFinalAssessmentWindow(internalCode, res)) return;

        const progress = await readProgress(rbac.uid, internalCode, rbac.bearerToken);
        const requiredModules = getRequiredModuleKeys(internalCode);
        const completedSet = new Set(progress.completedModules);
        const missingModules = requiredModules.filter((m) => !completedSet.has(m));

        if (missingModules.length > 0) {
          res.status(403).json({
            code: 'MODULES_INCOMPLETE',
            completedModulesCount: requiredModules.length - missingModules.length,
            requiredModulesCount: requiredModules.length,
            missingModules,
            error:
              'La evaluación final estará disponible cuando hayas completado todos los módulos de este programa.',
          });
          return;
        }

        const meta = getCatalogMeta(internalCode);
        const certDocId = deterministicCertificateDocId(rbac.uid, meta.officialCode);
        const existingCert = await readExistingCert(certDocId, rbac.bearerToken);

        res.json({
          courseCode: internalCode,
          officialCode: meta.officialCode,
          courseTitle: meta.title,
          quizVersion: FINAL_QUIZ_VERSION,
          totalQuestions: FINAL_QUIZ_TOTAL_QUESTIONS,
          passingMinCorrect: FINAL_QUIZ_MIN_PASSING_CORRECT,
          passingScorePercent: FINAL_QUIZ_MIN_PASSING_PERCENT,
          previousBestScorePercent: progress.quizScores.EXAMEN_FINAL ?? null,
          existingCertificate: existingCert,
          questions: buildShuffledFinalQuizForClient(internalCode),
        });
      } catch {
        res.status(500).json({
          error: 'No se pudo cargar el cuestionario final en este momento. Intenta nuevamente.',
        });
      }
    }
  );

  // =========================================================================
  // 2. SUBMIT FINAL QUIZ (Server-authoritative grading + automatic certificate)
  // =========================================================================
  app.post(
    '/api/programs/:courseCode/final-quiz/submit',
    requireAuth,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac;
        if (!rbac || !rbac.uid) {
          res.status(401).json({ error: 'Debes iniciar sesión para enviar el cuestionario final.' });
          return;
        }
        if (rbac.status === 'suspended') {
          res.status(403).json({ error: 'Tu cuenta se encuentra suspendida.' });
          return;
        }
        if (!rbac.emailVerified) {
          res.status(403).json({ error: 'Tu cuenta requiere correo verificado para evaluaciones.' });
          return;
        }

        const internalCode = resolveInternalCourseCode(String(req.params.courseCode || ''));
        if (!internalCode) {
          res.status(404).json({ error: 'Programa no encontrado en el catálogo de AULEVORA.' });
          return;
        }

        const allowed = await hasCourseAccess(rbac, internalCode);
        if (!allowed) {
          res.status(403).json({
            code: 'COURSE_NOT_AUTHORIZED',
            error: 'No tienes acceso activo a este programa.',
          });
          return;
        }

        if (!requireFinalAssessmentWindow(internalCode, res)) return;

        const progress = await readProgress(rbac.uid, internalCode, rbac.bearerToken);
        const requiredModules = getRequiredModuleKeys(internalCode);
        const completedSet = new Set(progress.completedModules);
        const missingModules = requiredModules.filter((m) => !completedSet.has(m));

        if (missingModules.length > 0) {
          res.status(403).json({
            code: 'MODULES_INCOMPLETE',
            completedModulesCount: requiredModules.length - missingModules.length,
            requiredModulesCount: requiredModules.length,
            missingModules,
            error:
              'La evaluación final estará disponible cuando hayas completado todos los módulos de este programa.',
          });
          return;
        }

        const grading = gradeFinalQuizAnswers(internalCode, req.body?.answers);
        if (!grading.ok) {
          res.status(400).json({ code: grading.code, error: grading.error });
          return;
        }

        const meta = getCatalogMeta(internalCode);
        const gradedAtIso = new Date().toISOString();
        const certDocId = deterministicCertificateDocId(rbac.uid, meta.officialCode);
        const existingCertificate = await readExistingCert(certDocId, rbac.bearerToken);

        if (
          grading.result.passed &&
          !existingCertificate &&
          !isValidParticipantFullName(rbac.displayName, rbac.email)
        ) {
          res.status(422).json({
            code: 'PROFILE_NAME_REQUIRED',
            error:
              'Completa tu nombre completo en tu perfil antes de emitir tu constancia institucional.',
          });
          return;
        }

        const quizSignature = signQuizAttemptRecord({
          uid: rbac.uid,
          courseCode: internalCode,
          quizId: 'EXAMEN_FINAL',
          scorePercent: grading.result.scorePercent,
          correctCount: grading.result.correctCount,
          totalQuestions: FINAL_QUIZ_TOTAL_QUESTIONS,
          attemptNumber: 1,
          gradedAtIso,
        });

        const persisted = await persistSubmission({
          uid: rbac.uid,
          studentName: rbac.displayName,
          bearerToken: rbac.bearerToken,
          courseCode: internalCode,
          officialCode: meta.officialCode,
          catalogCourseId: meta.catalogCourseId,
          courseTitle: meta.title,
          schoolId: meta.schoolId,
          progress,
          correctCount: grading.result.correctCount,
          scorePercent: grading.result.scorePercent,
          passed: grading.result.passed,
          gradedAtIso,
          quizSignature,
          existingCertificate,
        });

        if (!persisted.persisted) {
          res.status(503).json({
            code: 'FINAL_QUIZ_SAVE_FAILED',
            error: 'La evaluación fue calificada, pero no pudimos confirmar el guardado de tu resultado. No cierres esta pantalla; vuelve a intentarlo en unos momentos.',
          });
          return;
        }

        res.json({
          ...grading.result,
          attemptNumber: persisted.attemptNumber,
          gradedAt: gradedAtIso,
          persistedToFirestore: persisted.persisted,
          certificate: grading.result.passed ? persisted.certificate : null,
          message: grading.result.passed
            ? '¡Felicidades! Has completado satisfactoriamente tu programa en AULEVORA. Tu constancia institucional ya está disponible.'
            : `Obtuviste ${grading.result.correctCount}/${FINAL_QUIZ_TOTAL_QUESTIONS} (${grading.result.scorePercent} %). Necesitas al menos ${FINAL_QUIZ_MIN_PASSING_CORRECT}/${FINAL_QUIZ_TOTAL_QUESTIONS} (${FINAL_QUIZ_MIN_PASSING_PERCENT} %) para aprobar. Revisa la retroalimentación y vuelve a intentarlo gratis cuando estés listo.`,
        });
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'No se pudo procesar tu cuestionario final en este momento.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // =========================================================================
  // 3. GET MY CERTIFICATES (Owner student exclusively)
  // =========================================================================
  app.get('/api/certificates/my', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const rbac = req.rbac!;
      const results = await Promise.all(
        ORDERED_COURSE_CODES.map(async (code) => {
          const officialCode = OFFICIAL_AU_CODES[code];
          const certId = deterministicCertificateDocId(rbac.uid, officialCode);
          return readExistingCert(certId, rbac.bearerToken);
        })
      );
      const certs = results.filter(
        (item): item is IssuedInstitutionalCertificate => Boolean(item)
      );
      res.json({ certificates: certs });
    } catch {
      res.status(500).json({ error: 'No se pudieron consultar tus constancias.' });
    }
  });

  // =========================================================================
  // 4. ENSURE / RETRIEVE CERTIFICATE (Idempotent, strictly verified on server)
  //    Never permits issuing for another UID or without passing final quiz.
  // =========================================================================
  app.post('/api/certificates/ensure', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const rbac = req.rbac!;
      if (!rbac.emailVerified || rbac.status === 'suspended') {
        res.status(403).json({ error: 'Tu cuenta no está habilitada para emitir constancias.' });
        return;
      }

      // Explicitly block spoofing another user's UID in request body
      const requestedUid =
        typeof req.body?.userId === 'string' ? req.body.userId.trim() : '';
      if (requestedUid && requestedUid !== rbac.uid) {
        res.status(403).json({
          code: 'FORBIDDEN_USER_MISMATCH',
          error: 'No puedes generar ni consultar constancias para otro usuario.',
        });
        return;
      }

      const internalCode = resolveInternalCourseCode(String(req.body?.courseCode || ''));
      if (!internalCode) {
        res.status(400).json({ error: 'Código de programa no válido.' });
        return;
      }

      const allowed = await hasCourseAccess(rbac, internalCode);
      if (!allowed) {
        res.status(403).json({
          code: 'COURSE_NOT_AUTHORIZED',
          error: 'No tienes acceso activo a este programa.',
        });
        return;
      }

      const progress = await readProgress(rbac.uid, internalCode, rbac.bearerToken);
      const requiredModules = getRequiredModuleKeys(internalCode);
      const completedSet = new Set(progress.completedModules);
      const missingModules = requiredModules.filter((m) => !completedSet.has(m));
      if (missingModules.length > 0) {
        res.status(403).json({
          code: 'MODULES_INCOMPLETE',
          error:
            'Completa todos los módulos de este programa antes de generar tu constancia institucional.',
        });
        return;
      }

      const finalScore = progress.quizScores.EXAMEN_FINAL ?? 0;
      if (finalScore < FINAL_QUIZ_MIN_PASSING_PERCENT) {
        res.status(403).json({
          code: 'FINAL_QUIZ_NOT_PASSED',
          error:
            'Debes aprobar el cuestionario final con al menos 7/10 (70 %) para obtener tu constancia institucional.',
        });
        return;
      }

      const meta = getCatalogMeta(internalCode);
      const certDocId = deterministicCertificateDocId(rbac.uid, meta.officialCode);
      const existingCert = await readExistingCert(certDocId, rbac.bearerToken);
      if (existingCert) {
        res.json({ certificate: existingCert, alreadyExisted: true });
        return;
      }

      // Do not issue a new certificate from an old/legacy pass before the cohort's final week.
      if (!requireFinalAssessmentWindow(internalCode, res)) return;

      // Strictly require a server-verified passing EXAMEN_FINAL attempt before minting any new certificate
      const verifiedFinalAttempt = await hasPassedFinalAttempt(
        rbac.uid,
        internalCode,
        rbac.bearerToken
      );
      if (!verifiedFinalAttempt) {
        res.status(403).json({
          code: 'FINAL_QUIZ_NOT_PASSED',
          error:
            'Primero debes presentar y aprobar el examen final de opción múltiple (mínimo 7/10) para emitir tu constancia institucional.',
        });
        return;
      }

      if (!isValidParticipantFullName(rbac.displayName, rbac.email)) {
        res.status(422).json({
          code: 'PROFILE_NAME_REQUIRED',
          error:
            'Completa tu nombre completo en tu perfil antes de emitir tu constancia institucional.',
        });
        return;
      }

      const nowIso = new Date().toISOString();
      const persisted = await persistSubmission({
        uid: rbac.uid,
        studentName: rbac.displayName,
        bearerToken: rbac.bearerToken,
        courseCode: internalCode,
        officialCode: meta.officialCode,
        catalogCourseId: meta.catalogCourseId,
        courseTitle: meta.title,
        schoolId: meta.schoolId,
        progress,
        correctCount: Math.max(
          FINAL_QUIZ_MIN_PASSING_CORRECT,
          Math.round((finalScore / 100) * FINAL_QUIZ_TOTAL_QUESTIONS)
        ),
        scorePercent: finalScore,
        passed: true,
        gradedAtIso: nowIso,
        quizSignature: signQuizAttemptRecord({
          uid: rbac.uid,
          courseCode: internalCode,
          quizId: 'EXAMEN_FINAL',
          scorePercent: finalScore,
          correctCount: Math.round((finalScore / 100) * FINAL_QUIZ_TOTAL_QUESTIONS),
          totalQuestions: FINAL_QUIZ_TOTAL_QUESTIONS,
          attemptNumber: 1,
          gradedAtIso: nowIso,
        }),
        existingCertificate: null,
      });

      res.json({ certificate: persisted.certificate, alreadyExisted: false });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'No se pudo emitir tu constancia.';
      res.status(500).json({ error: msg });
    }
  });

  // =========================================================================
  // 5. PUBLIC CERTIFICATE FOLIO VERIFICATION (Zero PII — no email/UID!)
  // =========================================================================
  app.get('/api/certificates/verify/:folio', async (req, res) => {
    try {
      const rawFolio = String(req.params.folio || '').trim().toUpperCase();
      if (!FOLIO_REGEX.test(rawFolio)) {
        res.status(400).json({
          valid: false,
          error: 'Formato de folio inválido. Ejemplo válido: AUL-2026-AI101-1A2B3C4D.',
        });
        return;
      }

      const record = await readPublicFolio(rawFolio);
      if (!record) {
        res.status(404).json({
          valid: false,
          folio: rawFolio,
          error: 'No se encontró ninguna constancia institucional registrada con ese folio.',
        });
        return;
      }

      res.json({
        valid: record.status === 'issued',
        folio: record.folio,
        studentName: record.studentName,
        courseCode: record.courseCode,
        courseTitle: record.courseTitle,
        modality: record.modality,
        issuedAt: record.issuedAt,
        status: record.status,
        institution: 'AULEVORA Academia Digital',
        disclaimer: INSTITUTIONAL_CERTIFICATE_DISCLAIMER,
      });
    } catch {
      res.status(500).json({
        valid: false,
        error: 'No se pudo verificar el folio en este momento.',
      });
    }
  });

  // =========================================================================
  // 6. ADMIN ACADEMIC OVERVIEW (SUPER_ADMIN exclusive — real student progress,
  //    quiz attempts, and issued certificates)
  // =========================================================================
  app.get(
    '/api/admin/academic-overview',
    requireAuth,
    requireSuperAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const [usersDocs, certDocs] = await Promise.all([
          firestoreRestList('users', rbac.bearerToken, 200),
          firestoreRestList('certificates', rbac.bearerToken, 200),
        ]);

        const certsByUser = new Map<string, IssuedInstitutionalCertificate[]>();
        const allCertificates: IssuedInstitutionalCertificate[] = [];

        for (const doc of certDocs) {
          const docId = doc.name?.split('/').pop() || '';
          if (!docId) continue;
          const parsed = parseCertificateDoc(docId, doc);
          allCertificates.push(parsed);
          const list = certsByUser.get(parsed.userId) ?? [];
          list.push(parsed);
          certsByUser.set(parsed.userId, list);
        }

        const studentsRaw = usersDocs
          .map((doc) => {
            const uid = doc.name?.split('/').pop() || readFsString(doc, 'uid') || '';
            return {
              uid,
              displayName: readFsString(doc, 'displayName') || 'Estudiante',
              email: readFsString(doc, 'email') || '',
              role: readFsString(doc, 'role') || 'STUDENT',
              status: readFsString(doc, 'status') || 'active',
            };
          })
          .filter((u) => Boolean(u.uid));

        // Fetch per-student authorizations, courseProgress & quizAttempts with bounded concurrency
        const studentsOverview = await Promise.all(
          studentsRaw.map(async (u) => {
            const [authDocs, progDocs, attemptDocs] = await Promise.all([
              firestoreRestList(`users/${u.uid}/authorizedCourses`, rbac.bearerToken, 30).catch(
                () => []
              ),
              firestoreRestList(`users/${u.uid}/courseProgress`, rbac.bearerToken, 30).catch(
                () => []
              ),
              firestoreRestList(`users/${u.uid}/quizAttempts`, rbac.bearerToken, 100).catch(
                () => []
              ),
            ]);

            const activePrograms = authDocs
              .filter((d) => readFsString(d, 'status') === 'active')
              .map((d) => ({
                courseId: readFsString(d, 'courseId') || d.name?.split('/').pop() || '',
                courseCode: readFsString(d, 'courseCode') || '',
                courseTitle: readFsString(d, 'courseTitle') || '',
              }));

            const progressByInternal = new Map<
              CollectionCourseCode,
              {
                completedModules: string[];
                totalModules: number;
                progressPercent: number;
                finalQuizBestScore: number | null;
                updatedAt: string | null;
              }
            >();

            for (const p of progDocs) {
              const code = p.name?.split('/').pop() || '';
              const internal = resolveInternalCourseCode(code);
              if (!internal) continue;
              const completedModules = readFsStringArray(p, 'completedModules');
              const scores = readFsNumberMap(p, 'quizScores');
              const totalModules = COURSE_MODULE_COUNTS[internal];
              const progressPercent = calculateCanonicalProgressPercent(
                completedModules,
                scores,
                '',
                '',
                totalModules
              );
              progressByInternal.set(internal, {
                completedModules,
                totalModules,
                progressPercent,
                finalQuizBestScore:
                  typeof scores.EXAMEN_FINAL === 'number' ? scores.EXAMEN_FINAL : null,
                updatedAt: readFsTimestamp(p, 'updatedAt'),
              });
            }

            const finalAttempts = attemptDocs
              .filter((a) => readFsString(a, 'quizId') === 'EXAMEN_FINAL')
              .map((a) => ({
                id: a.name?.split('/').pop() || '',
                courseCode: readFsString(a, 'courseCode') || '',
                scorePercent: readFsNumber(a, 'scorePercent') ?? 0,
                correctCount: readFsNumber(a, 'correctCount') ?? 0,
                totalQuestions: readFsNumber(a, 'totalQuestions') ?? 10,
                passed: readFsBool(a, 'passed') ?? false,
                createdAt: readFsTimestamp(a, 'createdAt'),
              }));

            const studentCerts = certsByUser.get(u.uid) ?? [];

            const seenInternalCodes = new Set<CollectionCourseCode>();
            const programs = activePrograms.map((ap) => {
              const internal = resolveInternalCourseCode(ap.courseCode);
              if (internal) seenInternalCodes.add(internal);
              const prog = internal ? progressByInternal.get(internal) : undefined;
              const attemptsForProgram = finalAttempts.filter(
                (att) =>
                  resolveInternalCourseCode(att.courseCode) === internal
              );
              const cert = studentCerts.find(
                (c) =>
                  c.courseId === ap.courseId ||
                  (internal && c.collectionCode === internal)
              );
              return {
                courseId: ap.courseId,
                courseCode: internal ? OFFICIAL_AU_CODES[internal] : ap.courseCode,
                courseTitle: ap.courseTitle,
                completedModulesCount: prog?.completedModules.length ?? 0,
                totalModulesCount: internal ? COURSE_MODULE_COUNTS[internal] : 6,
                progressPercent: prog?.progressPercent ?? 0,
                finalQuizAttemptsCount: attemptsForProgram.length,
                finalQuizBestScore: prog?.finalQuizBestScore ?? null,
                finalQuizPassed:
                  (prog?.finalQuizBestScore ?? 0) >= FINAL_QUIZ_MIN_PASSING_PERCENT,
                certificate: cert ?? null,
                lastActivityAt: prog?.updatedAt ?? null,
              };
            });

            // Also surface any saved courseProgress not already listed in activePrograms (e.g. SUPER_ADMIN or early activity)
            for (const [internal, prog] of progressByInternal.entries()) {
              if (seenInternalCodes.has(internal)) continue;
              const catalogCourseId = COLLECTION_TO_CATALOG_ID[internal];
              const catalogCourse = COURSES.find((c) => c.id === catalogCourseId);
              const attemptsForProgram = finalAttempts.filter(
                (att) => resolveInternalCourseCode(att.courseCode) === internal
              );
              const cert = studentCerts.find(
                (c) => c.courseId === catalogCourseId || c.collectionCode === internal
              );
              programs.push({
                courseId: catalogCourseId,
                courseCode: OFFICIAL_AU_CODES[internal],
                courseTitle: catalogCourse?.title ?? OFFICIAL_AU_CODES[internal],
                completedModulesCount: prog.completedModules.length,
                totalModulesCount: prog.totalModules,
                progressPercent: prog.progressPercent,
                finalQuizAttemptsCount: attemptsForProgram.length,
                finalQuizBestScore: prog.finalQuizBestScore,
                finalQuizPassed:
                  (prog.finalQuizBestScore ?? 0) >= FINAL_QUIZ_MIN_PASSING_PERCENT,
                certificate: cert ?? null,
                lastActivityAt: prog.updatedAt,
              });
            }

            return {
              uid: u.uid,
              displayName: u.displayName,
              email: u.email,
              role: u.role,
              status: u.status,
              enrolledProgramsCount: programs.length,
              completedProgramsCount: programs.filter((p) => p.finalQuizPassed).length,
              certificatesCount: studentCerts.filter((c) => c.status === 'issued').length,
              programs,
            };
          })
        );

        res.json({
          generatedAt: new Date().toISOString(),
          students: studentsOverview,
          certificates: allCertificates,
        });
      } catch (err) {
        console.error(
          '[admin/academic-overview] failed:',
          err instanceof Error ? err.message : 'unknown'
        );
        res.status(500).json({
          error: 'No se pudo generar el resumen académico de estudiantes.',
        });
      }
    }
  );
}
