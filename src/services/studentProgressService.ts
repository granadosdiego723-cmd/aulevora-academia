import type { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  Timestamp,
} from 'firebase/firestore';
import { auth, db, syncUserProfile } from './firebase';
import {
  COLLECTION_COURSE_BRIDGES,
  getBridgeByCollectionCode,
  isValidCollectionCourseCode,
  type CollectionCourseCode,
} from '../data/collectionBridge';
import {
  VALID_AREAS,
  calculateStudentProgressPercent,
  dedupeCanonicalUnits,
  dedupeModuleKeys,
  getModuleCountForCourse,
  getModuleStudyState,
  isValidCanonicalUnitKey,
  isValidHttpsSubmissionUrl,
  makeCanonicalUnitKey,
  mergeCourseProgressSafely,
  sanitizeModuleCompletedAtMap,
  sanitizeQuizScoresMap,
  type MergeableProgressSnapshot,
  type ModuleStudyState,
  type ProgressSyncStatus,
  type ReadingModePreference,
} from '../utils/progressMerge';

export {
  calculateStudentProgressPercent,
  getModuleCountForCourse,
  getModuleStudyState,
  isValidCanonicalUnitKey,
  isValidHttpsSubmissionUrl,
  makeCanonicalUnitKey,
  mergeCourseProgressSafely,
  type ModuleStudyState,
  type ProgressSyncStatus,
  type ReadingModePreference,
};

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
  visitedUnits: string[];
  completedModules: string[];
  moduleCompletedAt: Record<string, string>;
  quizScores: Record<string, number>;
  lastArea: string;
  lastSubtopicIndex: number;
  readingMode: ReadingModePreference;
  projectNotes: string;
  projectSubmissionUrl: string;
  progressPercent: number;
  createdAt: Date | null;
  updatedAt: Date | null;
  hasPendingLocalChanges?: boolean;
}

/**
 * Self-study fields that a student may update directly.
 * quizScores is preserved from Firestore / backend evaluation and never overwritten blindly.
 */
export interface SaveStudyProgressInput {
  completedUnits: string[];
  visitedUnits?: string[];
  completedModules: string[];
  moduleCompletedAt?: Record<string, string>;
  lastArea: string;
  lastSubtopicIndex: number;
  readingMode?: ReadingModePreference;
  projectNotes: string;
  projectSubmissionUrl: string;
}

export interface SaveProgressResult {
  record: StudentCourseProgressRecord;
  syncedToCloud: boolean;
  syncStatus: ProgressSyncStatus;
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
  attemptHistoryEnabled?: boolean;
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

const PENDING_STORAGE_PREFIX = 'nexus_progress_pending_v1:';

function pendingStorageKey(userId: string, courseCode: CollectionCourseCode): string {
  return `${PENDING_STORAGE_PREFIX}${userId}:${courseCode}`;
}

function readPendingOfflineSnapshot(
  userId: string,
  courseCode: CollectionCourseCode
): MergeableProgressSnapshot | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(pendingStorageKey(userId, courseCode));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<MergeableProgressSnapshot>;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      completedUnits: dedupeCanonicalUnits(
        Array.isArray(parsed.completedUnits) ? parsed.completedUnits : []
      ),
      visitedUnits: dedupeCanonicalUnits(
        Array.isArray(parsed.visitedUnits) ? parsed.visitedUnits : []
      ),
      completedModules: dedupeModuleKeys(
        Array.isArray(parsed.completedModules) ? parsed.completedModules : []
      ),
      moduleCompletedAt: sanitizeModuleCompletedAtMap(parsed.moduleCompletedAt),
      quizScores: sanitizeQuizScoresMap(parsed.quizScores),
      lastArea:
        typeof parsed.lastArea === 'string' && VALID_AREAS.has(parsed.lastArea)
          ? parsed.lastArea
          : 'OVERVIEW',
      lastSubtopicIndex: Math.max(
        0,
        Math.min(20, Math.floor(Number(parsed.lastSubtopicIndex) || 0))
      ),
      readingMode: parsed.readingMode === 'full' ? 'full' : 'subtopics',
      projectNotes: typeof parsed.projectNotes === 'string' ? parsed.projectNotes.slice(0, 4000) : '',
      projectSubmissionUrl:
        typeof parsed.projectSubmissionUrl === 'string' &&
        isValidHttpsSubmissionUrl(parsed.projectSubmissionUrl)
          ? parsed.projectSubmissionUrl.trim().slice(0, 500)
          : '',
      updatedAtMs:
        typeof parsed.updatedAtMs === 'number' && Number.isFinite(parsed.updatedAtMs)
          ? parsed.updatedAtMs
          : Date.now(),
    };
  } catch {
    return null;
  }
}

function writePendingOfflineSnapshot(
  userId: string,
  courseCode: CollectionCourseCode,
  snapshot: MergeableProgressSnapshot
): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const existing = readPendingOfflineSnapshot(userId, courseCode);
    const safeSnapshot = existing
      ? {
          ...mergeCourseProgressSafely(existing, snapshot, getModuleCountForCourse(courseCode)),
          quizScores: Object.fromEntries(
            Object.entries({
              ...existing.quizScores,
              ...Object.fromEntries(
                Object.entries(snapshot.quizScores).map(([quizId, score]) => [
                  quizId,
                  Math.max(existing.quizScores[quizId] ?? 0, score),
                ])
              ),
            }).filter(([, score]) => typeof score === 'number' && Number.isFinite(score))
          ),
        }
      : snapshot;
    window.localStorage.setItem(
      pendingStorageKey(userId, courseCode),
      JSON.stringify(safeSnapshot)
    );
  } catch (error) {
    console.error('[StudentProgress] Could not persist the local recovery snapshot.', {
      courseCode,
      userIdSuffix: userId.slice(-6),
      error,
    });
  }
}

function clearPendingOfflineSnapshot(
  userId: string,
  courseCode: CollectionCourseCode,
  syncedSnapshot?: MergeableProgressSnapshot
): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    if (syncedSnapshot) {
      const currentPending = readPendingOfflineSnapshot(userId, courseCode);
      // A newer write can land while a previous transaction is in flight, even in the same
      // millisecond. Only remove the exact snapshot whose transaction just committed.
      if (
        currentPending &&
        JSON.stringify(currentPending) !== JSON.stringify(syncedSnapshot)
      ) {
        return;
      }
    }
    window.localStorage.removeItem(pendingStorageKey(userId, courseCode));
  } catch (error) {
    console.error('[StudentProgress] Could not clear the synchronized local recovery snapshot.', {
      courseCode,
      userIdSuffix: userId.slice(-6),
      error,
    });
  }
}

function toDate(val: unknown): Date | null {
  return val instanceof Timestamp ? val.toDate() : null;
}

function isTransientNetworkError(err: unknown): boolean {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code).toLowerCase()
      : '';
  const msg = err instanceof Error ? err.message.toLowerCase() : '';
  return (
    code.includes('unavailable') ||
    code.includes('deadline-exceeded') ||
    code.includes('aborted') ||
    msg.includes('offline') ||
    msg.includes('network') ||
    msg.includes('failed to fetch')
  );
}

async function withControlledRetries<T>(
  operation: () => Promise<T>,
  maxAttempts = 3
): Promise<T> {
  const delaysMs = [350, 900, 1800];
  let lastError: unknown;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (err) {
      lastError = err;
      if (!isTransientNetworkError(err) || attempt === maxAttempts - 1) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, delaysMs[attempt] ?? 1200));
    }
  }
  throw lastError;
}

function normalizeRecord(
  userId: string,
  courseCode: CollectionCourseCode,
  raw: Record<string, unknown>
): StudentCourseProgressRecord {
  const bridge = getBridgeByCollectionCode(courseCode);
  const completedUnits = dedupeCanonicalUnits(
    Array.isArray(raw.completedUnits) ? (raw.completedUnits as string[]) : []
  );
  const visitedUnits = dedupeCanonicalUnits([
    ...(Array.isArray(raw.visitedUnits) ? (raw.visitedUnits as string[]) : []),
    ...completedUnits,
  ]);
  const completedModules = dedupeModuleKeys(
    Array.isArray(raw.completedModules) ? (raw.completedModules as string[]) : []
  );
  const moduleCompletedAt = sanitizeModuleCompletedAtMap(raw.moduleCompletedAt);
  const quizScores = sanitizeQuizScoresMap(raw.quizScores);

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
  const readingMode: ReadingModePreference = raw.readingMode === 'full' ? 'full' : 'subtopics';
  const progressPercent = calculateStudentProgressPercent(
    completedModules,
    quizScores,
    projectNotes,
    projectSubmissionUrl,
    getModuleCountForCourse(courseCode)
  );

  return {
    userId,
    courseCode,
    catalogCourseId:
      typeof raw.catalogCourseId === 'string' && raw.catalogCourseId.length > 0
        ? raw.catalogCourseId
        : bridge?.catalogCourseId || courseCode.toLowerCase(),
    completedUnits,
    visitedUnits,
    completedModules,
    moduleCompletedAt,
    quizScores,
    lastArea,
    lastSubtopicIndex,
    readingMode,
    projectNotes,
    projectSubmissionUrl,
    progressPercent,
    createdAt: toDate(raw.createdAt),
    updatedAt: toDate(raw.updatedAt),
    hasPendingLocalChanges: false,
  };
}

function recordToMergeSnapshot(rec: StudentCourseProgressRecord): MergeableProgressSnapshot {
  return {
    completedUnits: rec.completedUnits,
    visitedUnits: rec.visitedUnits,
    completedModules: rec.completedModules,
    moduleCompletedAt: rec.moduleCompletedAt,
    quizScores: rec.quizScores,
    lastArea: rec.lastArea,
    lastSubtopicIndex: rec.lastSubtopicIndex,
    readingMode: rec.readingMode,
    projectNotes: rec.projectNotes,
    projectSubmissionUrl: rec.projectSubmissionUrl,
    updatedAtMs: rec.updatedAt ? rec.updatedAt.getTime() : 0,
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
    visitedUnits: [],
    completedModules: [],
    moduleCompletedAt: {},
    quizScores: {},
    lastArea: 'OVERVIEW',
    lastSubtopicIndex: 0,
    readingMode: 'subtopics',
    projectNotes: '',
    projectSubmissionUrl: '',
    progressPercent: 0,
    createdAt: null,
    updatedAt: null,
    hasPendingLocalChanges: false,
  };
}

export async function getStudentCourseProgress(
  userId: string,
  courseCode: CollectionCourseCode
): Promise<StudentCourseProgressRecord | null> {
  if (!userId || !isValidCollectionCourseCode(courseCode)) return null;
  const pending = readPendingOfflineSnapshot(userId, courseCode);

  let cloudRecord: StudentCourseProgressRecord | null = null;
  try {
    const ref = doc(db, 'users', userId, 'courseProgress', courseCode);
    const snap = await withControlledRetries(() => getDoc(ref), 2);
    if (snap.exists()) {
      cloudRecord = normalizeRecord(userId, courseCode, snap.data() as Record<string, unknown>);
    }
  } catch (error) {
    console.error('[StudentProgress] Firestore read failed; checking local progress backup.', {
      courseCode,
      userIdSuffix: userId.slice(-6),
      errorCode:
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : 'unknown',
      error,
    });
  }

  if (pending) {
    const merged = mergeCourseProgressSafely(
      cloudRecord ? recordToMergeSnapshot(cloudRecord) : null,
      pending,
      getModuleCountForCourse(courseCode)
    );
    const base = cloudRecord ?? createEmptyCourseProgress(userId, courseCode);
    return {
      ...base,
      completedUnits: merged.completedUnits,
      visitedUnits: merged.visitedUnits,
      completedModules: merged.completedModules,
      moduleCompletedAt: merged.moduleCompletedAt,
      quizScores: merged.quizScores,
      lastArea: merged.lastArea,
      lastSubtopicIndex: merged.lastSubtopicIndex,
      readingMode: merged.readingMode,
      projectNotes: merged.projectNotes,
      projectSubmissionUrl: merged.projectSubmissionUrl,
      progressPercent: merged.progressPercent,
      updatedAt: new Date(merged.updatedAtMs),
      hasPendingLocalChanges: true,
    };
  }

  return cloudRecord;
}

export async function listAllStudentCourseProgress(
  userId: string
): Promise<StudentCourseProgressRecord[]> {
  if (!userId) return [];
  const cloudMap = new Map<CollectionCourseCode, StudentCourseProgressRecord>();
  try {
    const colRef = collection(db, 'users', userId, 'courseProgress');
    const snap = await withControlledRetries(() => getDocs(query(colRef, limit(Math.max(COLLECTION_COURSE_BRIDGES.length, 50)))), 2);
    for (const d of snap.docs) {
      if (isValidCollectionCourseCode(d.id)) {
        cloudMap.set(d.id, normalizeRecord(userId, d.id, d.data() as Record<string, unknown>));
      }
    }
  } catch (error) {
    console.error('[StudentProgress] Firestore list failed; returning available local backups.', {
      userIdSuffix: userId.slice(-6),
      errorCode:
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : 'unknown',
      error,
    });
  }

  const allCodes: CollectionCourseCode[] = COLLECTION_COURSE_BRIDGES.map(
    (bridge) => bridge.collectionCode
  );
  for (const code of allCodes) {
    const pending = readPendingOfflineSnapshot(userId, code);
    if (pending) {
      const cloudRec = cloudMap.get(code) ?? null;
      const merged = mergeCourseProgressSafely(
        cloudRec ? recordToMergeSnapshot(cloudRec) : null,
        pending,
        getModuleCountForCourse(code)
      );
      const base = cloudRec ?? createEmptyCourseProgress(userId, code);
      cloudMap.set(code, {
        ...base,
        completedUnits: merged.completedUnits,
        visitedUnits: merged.visitedUnits,
        completedModules: merged.completedModules,
        moduleCompletedAt: merged.moduleCompletedAt,
        quizScores: merged.quizScores,
        lastArea: merged.lastArea,
        lastSubtopicIndex: merged.lastSubtopicIndex,
        readingMode: merged.readingMode,
        projectNotes: merged.projectNotes,
        projectSubmissionUrl: merged.projectSubmissionUrl,
        progressPercent: merged.progressPercent,
        updatedAt: new Date(merged.updatedAtMs),
        hasPendingLocalChanges: true,
      });
    }
  }

  return Array.from(cloudMap.values());
}

/**
 * Persists strictly validated self-study progress fields to Cloud Firestore with:
 * - Controlled exponential-backoff retries on transient network errors
 * - Idempotent deduplication of units/modules
 * - Temporary localStorage offline queue if disconnected (never falsely labeled as cloud-synced)
 * - Preservation of authoritative server-evaluated quizScores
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

  const completedUnits = dedupeCanonicalUnits(input.completedUnits);
  const visitedUnits = dedupeCanonicalUnits([
    ...(input.visitedUnits ?? []),
    ...completedUnits,
  ]);
  const completedModules = dedupeModuleKeys(input.completedModules);
  const nowIso = new Date().toISOString();
  const sanitizedCompletedAt = sanitizeModuleCompletedAtMap(input.moduleCompletedAt);
  for (const modKey of completedModules) {
    if (!sanitizedCompletedAt[modKey]) {
      sanitizedCompletedAt[modKey] = nowIso;
    }
  }
  const preservedQuizScores = sanitizeQuizScoresMap(currentServerQuizScores);
  const projectNotes = (typeof input.projectNotes === 'string' ? input.projectNotes : '')
    .trim()
    .slice(0, 4000);
  const projectSubmissionUrl = (
    typeof input.projectSubmissionUrl === 'string' ? input.projectSubmissionUrl : ''
  )
    .trim()
    .slice(0, 500);
  const readingMode: ReadingModePreference =
    input.readingMode === 'full' ? 'full' : 'subtopics';

  if (!isValidHttpsSubmissionUrl(projectSubmissionUrl)) {
    const fallback = createEmptyCourseProgress(user.uid, courseCode);
    return {
      record: fallback,
      syncedToCloud: false,
      syncStatus: 'error',
      errorMessage: 'El enlace del proyecto debe comenzar con https:// y no contener espacios.',
    };
  }

  const lastArea =
    typeof input.lastArea === 'string' && VALID_AREAS.has(input.lastArea)
      ? input.lastArea
      : 'OVERVIEW';
  const requestedSubtopicIndex = Number.isFinite(input.lastSubtopicIndex)
    ? Math.floor(input.lastSubtopicIndex)
    : 0;
  const lastSubtopicIndex = Math.max(0, Math.min(20, requestedSubtopicIndex));
  const nowMs = Date.now();
  const progressPercent = calculateStudentProgressPercent(
    completedModules,
    preservedQuizScores,
    projectNotes,
    projectSubmissionUrl,
    getModuleCountForCourse(courseCode)
  );

  const pendingSnapshot: MergeableProgressSnapshot = {
    completedUnits,
    visitedUnits,
    completedModules,
    moduleCompletedAt: sanitizedCompletedAt,
    quizScores: preservedQuizScores,
    lastArea,
    lastSubtopicIndex,
    readingMode,
    projectNotes,
    projectSubmissionUrl,
    updatedAtMs: nowMs,
  };

  const localRecord: StudentCourseProgressRecord = {
    userId: user.uid,
    courseCode,
    catalogCourseId,
    completedUnits,
    visitedUnits,
    completedModules,
    moduleCompletedAt: sanitizedCompletedAt,
    quizScores: preservedQuizScores,
    lastArea,
    lastSubtopicIndex,
    readingMode,
    projectNotes,
    projectSubmissionUrl,
    progressPercent,
    createdAt: new Date(nowMs),
    updatedAt: new Date(nowMs),
    hasPendingLocalChanges: false,
  };

  // Explicit offline detection before attempting network write
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    writePendingOfflineSnapshot(user.uid, courseCode, pendingSnapshot);
    return {
      record: { ...localRecord, hasPendingLocalChanges: true },
      syncedToCloud: false,
      syncStatus: 'pending_offline',
      errorMessage:
        'Sin conexión a internet. Tu avance se guardó temporalmente en este dispositivo y se sincronizará con Firestore al reconectar.',
    };
  }

  const authenticatedUid = auth.currentUser?.uid;
  if (!authenticatedUid || authenticatedUid !== user.uid) {
    writePendingOfflineSnapshot(user.uid, courseCode, pendingSnapshot);
    console.error('[StudentProgress] Refusing Firestore write because the authenticated UID is missing or mismatched.', {
      courseCode,
      suppliedUserIdSuffix: user.uid.slice(-6),
      authenticatedUserIdSuffix: authenticatedUid?.slice(-6) ?? null,
    });
    return {
      record: { ...localRecord, hasPendingLocalChanges: true },
      syncedToCloud: false,
      syncStatus: 'error',
      errorMessage:
        'Tu avance se conservó en este dispositivo, pero no se envió a la nube porque la sesión de usuario no coincide. Vuelve a iniciar sesión para sincronizarlo.',
    };
  }

  try {
    const committed = await withControlledRetries(
      () =>
        runTransaction(db, async (transaction) => {
          const ref = doc(db, 'users', user.uid, 'courseProgress', courseCode);
          const existing = await transaction.get(ref);
          const existingData = existing.exists()
            ? (existing.data() as Record<string, unknown>)
            : null;
          const cloudRecord = existingData
            ? normalizeRecord(user.uid, courseCode, existingData)
            : null;
          const cloudSnapshot = cloudRecord ? recordToMergeSnapshot(cloudRecord) : null;

          // A Firestore transaction serializes concurrent tabs/devices. The merge is monotonic
          // for completed units/modules and timestamp-aware for the last open lesson/view.
          const mergedSnapshot = mergeCourseProgressSafely(
            cloudSnapshot,
            pendingSnapshot,
            getModuleCountForCourse(courseCode)
          );
          const payload = Object.fromEntries(
            Object.entries({
              userId: user.uid,
              courseCode,
              catalogCourseId,
              completedUnits: mergedSnapshot.completedUnits,
              visitedUnits: mergedSnapshot.visitedUnits,
              completedModules: mergedSnapshot.completedModules,
              moduleCompletedAt: mergedSnapshot.moduleCompletedAt,
              quizScores: mergedSnapshot.quizScores,
              lastArea: mergedSnapshot.lastArea,
              lastSubtopicIndex: mergedSnapshot.lastSubtopicIndex,
              readingMode: mergedSnapshot.readingMode,
              projectNotes: mergedSnapshot.projectNotes,
              projectSubmissionUrl: mergedSnapshot.projectSubmissionUrl,
              progressPercent: mergedSnapshot.progressPercent,
              createdAt: existingData?.createdAt ?? serverTimestamp(),
              updatedAt: serverTimestamp(),
            }).filter(([, value]) => value !== undefined)
          );

          transaction.set(ref, payload, { merge: true });
          return {
            snapshot: mergedSnapshot,
            createdAt: toDate(existingData?.createdAt) ?? localRecord.createdAt,
          };
        }),
      3
    );

    Object.assign(localRecord, committed.snapshot, {
      createdAt: committed.createdAt,
      updatedAt: new Date(),
      hasPendingLocalChanges: false,
    });

    clearPendingOfflineSnapshot(user.uid, courseCode, pendingSnapshot);
    return {
      record: { ...localRecord, hasPendingLocalChanges: false },
      syncedToCloud: true,
      syncStatus: 'saved',
    };
  } catch (err) {
    const rawMsg = err instanceof Error ? err.message : String(err);
    const errorCode =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code)
        : 'unknown';
    const isPermDenied =
      /permission|PERMISSION_DENIED/i.test(rawMsg) ||
      errorCode.toLowerCase().includes('permission-denied');

    // Keep a local recovery snapshot for every failure, including permission-denied.
    writePendingOfflineSnapshot(user.uid, courseCode, pendingSnapshot);
    console.error('[StudentProgress] Firestore save failed; local backup retained for retry.', {
      courseCode,
      userIdSuffix: user.uid.slice(-6),
      errorCode,
      operation: 'setDoc(users/{uid}/courseProgress/{courseCode}, merge:true)',
      error: err,
    });

    return {
      record: { ...localRecord, hasPendingLocalChanges: true },
      syncedToCloud: false,
      syncStatus: isPermDenied ? 'error' : 'pending_offline',
      errorMessage: isPermDenied
        ? 'No se pudo sincronizar tu avance por permisos o autorización del curso. Tu avance quedó respaldado en este dispositivo; revisa que las reglas de Firestore estén actualizadas y que el curso esté autorizado.'
        : 'No fue posible sincronizar con la nube. Tu avance quedó guardado temporalmente en este dispositivo y se reintentará al recuperar la conexión.',
    };
  }
}

/**
 * Flushes any pending offline snapshot for a course using conflict-safe union merging
 * so reconnection NEVER duplicates items or overwrites newer cloud records.
 */
export async function flushPendingCourseProgress(
  user: User,
  courseCode: CollectionCourseCode
): Promise<SaveProgressResult | null> {
  if (!user?.uid || !isValidCollectionCourseCode(courseCode)) return null;
  const pending = readPendingOfflineSnapshot(user.uid, courseCode);
  if (!pending) return null;

  let cloudRec: StudentCourseProgressRecord | null = null;
  try {
    const ref = doc(db, 'users', user.uid, 'courseProgress', courseCode);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      cloudRec = normalizeRecord(user.uid, courseCode, snap.data() as Record<string, unknown>);
    }
  } catch (error) {
    console.error('[StudentProgress] Pending progress could not read its cloud baseline; local backup remains queued.', {
      courseCode,
      userIdSuffix: user.uid.slice(-6),
      errorCode:
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : 'unknown',
      error,
    });
    return null;
  }

  const merged = mergeCourseProgressSafely(
    cloudRec ? recordToMergeSnapshot(cloudRec) : null,
    pending,
    getModuleCountForCourse(courseCode)
  );
  return saveStudentCourseProgress(
    user,
    courseCode,
    {
      completedUnits: merged.completedUnits,
      visitedUnits: merged.visitedUnits,
      completedModules: merged.completedModules,
      moduleCompletedAt: merged.moduleCompletedAt,
      lastArea: merged.lastArea,
      lastSubtopicIndex: merged.lastSubtopicIndex,
      readingMode: merged.readingMode,
      projectNotes: merged.projectNotes,
      projectSubmissionUrl: merged.projectSubmissionUrl,
    },
    merged.quizScores
  );
}

/**
 * Submits student quiz answers (A/B/C/D) to the backend for server-side evaluation.
 * Correct answer keys remain exclusively on the server.
 */
export async function submitQuizAnswersToServer(
  courseCode: CollectionCourseCode,
  quizId: CollectionQuizId,
  answers: QuizOptionLetter[]
): Promise<ServerQuizSubmissionResponse> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('Debes iniciar sesión para evaluar y guardar tu práctica.');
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
    throw new Error(data.error || 'No se pudo evaluar la práctica en el servidor.');
  }
  return data as ServerQuizSubmissionResponse;
}
