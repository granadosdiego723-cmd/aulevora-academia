import type { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, syncUserProfile } from './firebase';
import {
  getBridgeByCollectionCode,
  isValidCollectionCourseCode,
  type CollectionCourseCode,
} from '../data/collectionBridge';

export type QuizOptionLetter = 'A' | 'B' | 'C' | 'D';

export type CollectionQuizId =
  | '01_MODULO_1'
  | '02_MODULO_2'
  | '03_MODULO_3'
  | '04_MODULO_4'
  | '05_MODULO_5'
  | '06_MODULO_6'
  | 'EXAMEN_FINAL';

export interface StudentCourseProgressRecord {
  userId: string;
  courseCode: CollectionCourseCode;
  catalogCourseId: string;
  completedUnits: string[];
  completedModules: string[];
  quizScores: Record<string, number>;
  lastArea: string;
  lastSubtopicIndex: number;
  projectNotes: string;
  projectSubmissionUrl: string;
  progressPercent: number;
  createdAt: Date | null;
  updatedAt: Date | null;
}

/**
 * Self-study fields that a student may update directly.
 * NOTE: quizScores is intentionally NOT accepted from arbitrary client input;
 * formative quiz scores are evaluated strictly on the backend via POST /api/collection/:code/submit-quiz.
 */
export interface SaveStudyProgressInput {
  completedUnits: string[];
  completedModules: string[];
  lastArea: string;
  lastSubtopicIndex: number;
  projectNotes: string;
  projectSubmissionUrl: string;
}

export interface SaveProgressResult {
  record: StudentCourseProgressRecord;
  syncedToCloud: boolean;
  errorMessage?: string;
}

export interface ServerQuizItemResult {
  questionNumber: number;
  selected: QuizOptionLetter;
  isCorrect: boolean;
}

export interface ServerQuizSubmissionResponse {
  courseCode: CollectionCourseCode;
  quizId: CollectionQuizId;
  evaluationType: 'formative_self_assessment';
  officialGradeAffected: false;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  passingScore: number;
  passed: boolean;
  attemptNumber: number;
  gradedAt: string;
  persistedToFirestore: boolean;
  storageNotice: string | null;
  itemResults: ServerQuizItemResult[];
}

const VALID_MODULE_KEYS = new Set([
  '01_MODULO_1',
  '02_MODULO_2',
  '03_MODULO_3',
  '04_MODULO_4',
  '05_MODULO_5',
  '06_MODULO_6',
]);

const VALID_QUIZ_KEYS = new Set([
  '01_MODULO_1',
  '02_MODULO_2',
  '03_MODULO_3',
  '04_MODULO_4',
  '05_MODULO_5',
  '06_MODULO_6',
  'EXAMEN_FINAL',
]);

const VALID_AREAS = new Set([
  'OVERVIEW',
  '01_MODULO_1',
  '02_MODULO_2',
  '03_MODULO_3',
  '04_MODULO_4',
  '05_MODULO_5',
  '06_MODULO_6',
  'PROJECT_EVAL',
  'RESOURCES',
]);

const CANONICAL_UNIT_REGEX = /^0[1-6]_MODULO_[1-6]::u[0-9]$/;

export function makeCanonicalUnitKey(moduleArea: string, subtopicIndex: number): string | null {
  if (!VALID_MODULE_KEYS.has(moduleArea)) return null;
  const idx = Math.floor(subtopicIndex);
  if (idx < 0 || idx > 9) return null;
  return `${moduleArea}::u${idx}`;
}

export function isValidCanonicalUnitKey(value: string): boolean {
  return CANONICAL_UNIT_REGEX.test(value);
}

function toDate(val: unknown): Date | null {
  return val instanceof Timestamp ? val.toDate() : null;
}

export function calculateStudentProgressPercent(
  completedModules: string[],
  quizScores: Record<string, number>,
  projectNotes: string,
  projectSubmissionUrl: string
): number {
  const uniqueMods = new Set(completedModules.filter((m) => VALID_MODULE_KEYS.has(m)));
  const modulesPart = Math.min(6, uniqueMods.size) * 10; // up to 60%

  const validScores = Object.entries(quizScores).filter(
    ([k, s]) =>
      VALID_QUIZ_KEYS.has(k) &&
      typeof s === 'number' &&
      Number.isFinite(s) &&
      s >= 0 &&
      s <= 100
  );
  const quizzesPart = Math.min(25, Math.round((Math.min(7, validScores.length) / 7) * 25)); // up to 25%

  const hasProject =
    projectNotes.trim().length >= 20 || /^https:\/\/[^\s]+$/i.test(projectSubmissionUrl.trim());
  const projectPart = hasProject ? 15 : 0; // 15%

  return Math.max(0, Math.min(100, Math.round(modulesPart + quizzesPart + projectPart)));
}

export function isValidHttpsSubmissionUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  return trimmed.length <= 500 && /^https:\/\/[^\s]+$/i.test(trimmed);
}

function sanitizeQuizScoresMap(raw: unknown): Record<string, number> {
  const quizScores: Record<string, number> = {};
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (!VALID_QUIZ_KEYS.has(k)) continue;
      const n = Number(v);
      if (Number.isFinite(n) && n >= 0 && n <= 100) {
        quizScores[k] = Math.round(n);
      }
    }
  }
  return quizScores;
}

function normalizeRecord(
  userId: string,
  courseCode: CollectionCourseCode,
  raw: Record<string, unknown>
): StudentCourseProgressRecord {
  const bridge = getBridgeByCollectionCode(courseCode);
  const completedUnits = Array.isArray(raw.completedUnits)
    ? raw.completedUnits
        .filter((u): u is string => typeof u === 'string' && isValidCanonicalUnitKey(u))
        .slice(0, 60)
    : [];
  const completedModules = Array.isArray(raw.completedModules)
    ? raw.completedModules
        .filter((m): m is string => typeof m === 'string' && VALID_MODULE_KEYS.has(m))
        .slice(0, 6)
    : [];
  const quizScores = raw.serverScoreVersion === 1 ? sanitizeQuizScoresMap(raw.quizScores) : {};

  const projectNotes =
    typeof raw.projectNotes === 'string' ? raw.projectNotes.slice(0, 4000) : '';
  const projectSubmissionUrl =
    typeof raw.projectSubmissionUrl === 'string' &&
    isValidHttpsSubmissionUrl(raw.projectSubmissionUrl)
      ? raw.projectSubmissionUrl.trim()
      : '';
  const rawArea = typeof raw.lastArea === 'string' ? raw.lastArea.trim() : '';
  const lastArea = VALID_AREAS.has(rawArea) ? rawArea : 'OVERVIEW';
  const lastSubtopicIndex = Math.max(
    0,
    Math.min(20, Math.floor(Number(raw.lastSubtopicIndex) || 0))
  );
  const progressPercent = calculateStudentProgressPercent(
    completedModules,
    quizScores,
    projectNotes,
    projectSubmissionUrl
  );

  return {
    userId,
    courseCode,
    catalogCourseId:
      typeof raw.catalogCourseId === 'string' && raw.catalogCourseId.length > 0
        ? raw.catalogCourseId
        : bridge?.catalogCourseId || courseCode.toLowerCase(),
    completedUnits,
    completedModules,
    quizScores,
    lastArea,
    lastSubtopicIndex,
    projectNotes,
    projectSubmissionUrl,
    progressPercent,
    createdAt: toDate(raw.createdAt),
    updatedAt: toDate(raw.updatedAt),
  };
}

export function createEmptyCourseProgress(
  userId: string,
  courseCode: CollectionCourseCode
): StudentCourseProgressRecord {
  const bridge = getBridgeByCollectionCode(courseCode);
  return {
    userId,
    courseCode,
    catalogCourseId: bridge?.catalogCourseId || courseCode.toLowerCase(),
    completedUnits: [],
    completedModules: [],
    quizScores: {},
    lastArea: 'OVERVIEW',
    lastSubtopicIndex: 0,
    projectNotes: '',
    projectSubmissionUrl: '',
    progressPercent: 0,
    createdAt: null,
    updatedAt: null,
  };
}

export async function getStudentCourseProgress(
  userId: string,
  courseCode: CollectionCourseCode
): Promise<StudentCourseProgressRecord | null> {
  if (!userId || !isValidCollectionCourseCode(courseCode)) return null;
  try {
    const ref = doc(db, 'users', userId, 'courseProgress', courseCode);
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    return normalizeRecord(userId, courseCode, snap.data() as Record<string, unknown>);
  } catch {
    return null;
  }
}

export async function listAllStudentCourseProgress(
  userId: string
): Promise<StudentCourseProgressRecord[]> {
  if (!userId) return [];
  try {
    const colRef = collection(db, 'users', userId, 'courseProgress');
    const snap = await getDocs(query(colRef, limit(10)));
    const items: StudentCourseProgressRecord[] = [];
    for (const d of snap.docs) {
      if (isValidCollectionCourseCode(d.id)) {
        items.push(normalizeRecord(userId, d.id, d.data() as Record<string, unknown>));
      }
    }
    return items;
  } catch {
    return [];
  }
}

/**
 * Persists strictly validated self-study progress fields (completedUnits, completedModules,
 * lastArea, projectNotes, projectSubmissionUrl) while preserving server-graded quizScores.
 */
export async function saveStudentCourseProgress(
  user: User,
  courseCode: CollectionCourseCode,
  input: SaveStudyProgressInput,
  currentServerQuizScores: Record<string, number> = {}
): Promise<SaveProgressResult> {
  if (!user?.uid || !isValidCollectionCourseCode(courseCode)) {
    throw new Error('Identificador de usuario o curso no válido.');
  }

  const bridge = getBridgeByCollectionCode(courseCode);
  const catalogCourseId = bridge?.catalogCourseId || courseCode.toLowerCase();

  const completedUnits = Array.from(new Set(input.completedUnits))
    .filter((u) => typeof u === 'string' && isValidCanonicalUnitKey(u))
    .slice(0, 60);
  const completedModules = Array.from(new Set(input.completedModules))
    .filter((m) => VALID_MODULE_KEYS.has(m))
    .slice(0, 6);

  const preservedQuizScores = sanitizeQuizScoresMap(currentServerQuizScores);
  const projectNotes = input.projectNotes.trim().slice(0, 4000);
  const projectSubmissionUrl = input.projectSubmissionUrl.trim().slice(0, 500);

  if (!isValidHttpsSubmissionUrl(projectSubmissionUrl)) {
    const fallback = createEmptyCourseProgress(user.uid, courseCode);
    return {
      record: fallback,
      syncedToCloud: false,
      errorMessage: 'El enlace del proyecto debe comenzar con https:// y no contener espacios.',
    };
  }

  const lastArea = VALID_AREAS.has(input.lastArea) ? input.lastArea : 'OVERVIEW';
  const lastSubtopicIndex = Math.max(0, Math.min(20, Math.floor(input.lastSubtopicIndex || 0)));
  const progressPercent = calculateStudentProgressPercent(
    completedModules,
    preservedQuizScores,
    projectNotes,
    projectSubmissionUrl
  );

  const localRecord: StudentCourseProgressRecord = {
    userId: user.uid,
    courseCode,
    catalogCourseId,
    completedUnits,
    completedModules,
    quizScores: preservedQuizScores,
    lastArea,
    lastSubtopicIndex,
    projectNotes,
    projectSubmissionUrl,
    progressPercent,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  try {
    await syncUserProfile(user);

    const ref = doc(db, 'users', user.uid, 'courseProgress', courseCode);
    const existing = await getDoc(ref);

    if (!existing.exists()) {
      // The client creates only self-study data. Quiz scores and aggregate progress are server-owned.
      localRecord.quizScores = {};
      localRecord.progressPercent = calculateStudentProgressPercent(
        completedModules, {}, projectNotes, projectSubmissionUrl
      );
      await setDoc(ref, {
        userId: user.uid,
        courseCode,
        catalogCourseId,
        completedUnits,
        completedModules,
        lastArea,
        lastSubtopicIndex,
        projectNotes,
        projectSubmissionUrl,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      // Preserve only scores marked as server-verified.
      const existingData = existing.data() as Record<string, unknown>;
      const storedScores = existingData.serverScoreVersion === 1
        ? sanitizeQuizScoresMap(existingData.quizScores)
        : {};
      const safeProgressPercent = calculateStudentProgressPercent(
        completedModules,
        storedScores,
        projectNotes,
        projectSubmissionUrl
      );
      await updateDoc(ref, {
        completedUnits,
        completedModules,
        lastArea,
        lastSubtopicIndex,
        projectNotes,
        projectSubmissionUrl,
        updatedAt: serverTimestamp(),
      });
      localRecord.quizScores = storedScores;
      localRecord.progressPercent = safeProgressPercent;
    }

    return { record: localRecord, syncedToCloud: true };
  } catch (err) {
    const rawMsg = err instanceof Error ? err.message : '';
    const isPermDenied = /permission|PERMISSION_DENIED/i.test(rawMsg);
    return {
      record: localRecord,
      syncedToCloud: false,
      errorMessage: isPermDenied
        ? 'Las reglas de Firestore en producción aún deben desplegarse para habilitar el guardado en la nube.'
        : 'No fue posible sincronizar tu progreso en la nube en este momento. Intenta nuevamente.',
    };
  }
}

/**
 * Submits student quiz answers (A/B/C/D) to the backend for authoritative server-side grading.
 * Never sends or trusts client-calculated scores.
 */
export async function submitQuizAnswersToServer(
  courseCode: CollectionCourseCode,
  quizId: CollectionQuizId,
  answers: QuizOptionLetter[]
): Promise<ServerQuizSubmissionResponse> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('Debes iniciar sesión para evaluar y guardar tu intento.');
  }

  const token = await currentUser.getIdToken();
  const res = await fetch(`/api/collection/${courseCode}/submit-quiz`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ quizId, answers }),
  });

  const data = (await res.json().catch(() => ({}))) as Partial<ServerQuizSubmissionResponse> & {
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || 'No se pudo evaluar el cuestionario en el servidor.');
  }
  return data as ServerQuizSubmissionResponse;
}
