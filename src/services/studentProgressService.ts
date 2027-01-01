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
  Timestamp,
} from 'firebase/firestore';
import { auth, db, syncUserProfile } from './firebase';
import {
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
  sanitizeFlashcardProgressMap,
  sanitizeModuleCompletedAtMap,
  sanitizeQuizScoresMap,
  type FlashcardConfidence,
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
  type FlashcardConfidence,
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
  flashcardProgress: Record<string, FlashcardConfidence>;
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
  flashcardProgress?: Record<string, FlashcardConfidence>;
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
      flashcardProgress: sanitizeFlashcardProgressMap(parsed.flashcardProgress),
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
    window.localStorage.setItem(pendingStorageKey(userId, courseCode), JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function clearPendingOfflineSnapshot(
  userId: string,
  courseCode: CollectionCourseCode,
  syncedSnapshot?: MergeableProgressSnapshot
): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const latestPending = readPendingOfflineSnapshot(userId, courseCode);
    // A newer offline edit may have been written while the transaction was running.
    // Keep that newer snapshot queued instead of deleting it after an older sync.
    if (
      syncedSnapshot &&
      latestPending &&
      (latestPending.updatedAtMs > syncedSnapshot.updatedAtMs ||
        (latestPending.updatedAtMs === syncedSnapshot.updatedAtMs &&
          JSON.stringify(latestPending) !== JSON.stringify(syncedSnapshot)))
    ) {
      return;
    }
    window.localStorage.removeItem(pendingStorageKey(userId, courseCode));
  } catch {
    // Ignore storage errors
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
  const flashcardProgress = sanitizeFlashcardProgressMap(raw.flashcardProgress);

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
    flashcardProgress,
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
    flashcardProgress: rec.flashcardProgress,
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
    flashcardProgress: {},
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
  } catch {
    // Cloud unreachable: fall back to pending temporary local snapshot if available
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
      flashcardProgress: merged.flashcardProgress,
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
    const snap = await withControlledRetries(() => getDocs(query(colRef, limit(25))), 2);
    for (const d of snap.docs) {
      if (isValidCollectionCourseCode(d.id)) {
        cloudMap.set(d.id, normalizeRecord(userId, d.id, d.data() as Record<string, unknown>));
      }
    }
  } catch {
    // Return any pending local snapshots below while flagging hasPendingLocalChanges: true
  }

  const allCodes: CollectionCourseCode[] = [
    'NX-AI-101',
    'NX-NV-101',
    'NX-DS-101',
    'NX-MP-101',
    'NX-BI-103',
    'NX-BI-102',
    'NX-WR-101',
    'NX-AV-101',
    'NX-TK-101',
    'NX-LR-101',
    'NX-EV-101',
    'NX-SA-101',
    'NX-AC-101',
  ];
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
        flashcardProgress: merged.flashcardProgress,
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
  const sanitizedFlashcards = sanitizeFlashcardProgressMap(input.flashcardProgress);
  const projectNotes = (input.projectNotes ?? '').trim().slice(0, 4000);
  const projectSubmissionUrl = (input.projectSubmissionUrl ?? '').trim().slice(0, 500);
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

  const lastArea = VALID_AREAS.has(input.lastArea) ? input.lastArea : 'OVERVIEW';
  const lastSubtopicIndex = Math.max(0, Math.min(20, Math.floor(input.lastSubtopicIndex || 0)));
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
    flashcardProgress: sanitizedFlashcards,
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
    flashcardProgress: sanitizedFlashcards,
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
    return {
      record: { ...localRecord, hasPendingLocalChanges: true },
      syncedToCloud: false,
      syncStatus: 'error',
      errorMessage:
        'Tu avance se conservó en este dispositivo, pero no se envió a la nube porque la sesión de usuario no coincide. Vuelve a iniciar sesión para sincronizarlo.',
    };
  }

  try {
    // Keep profile setup outside the transaction callback: Firestore may retry that callback.
    await syncUserProfile(user).catch((profileErr) => {
      console.warn('[AULEVORA Progress] Profile pre-sync warning:', profileErr);
    });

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

          // Serialize concurrent tabs/devices and merge completion monotonically.
          // Firestore quiz scores remain authoritative over stale local snapshots.
          const mergedSnapshot = mergeCourseProgressSafely(
            cloudSnapshot,
            pendingSnapshot,
            getModuleCountForCourse(courseCode)
          );

          transaction.set(
            ref,
            {
              userId: user.uid,
              courseCode,
              catalogCourseId,
              completedUnits: mergedSnapshot.completedUnits,
              visitedUnits: mergedSnapshot.visitedUnits,
              completedModules: mergedSnapshot.completedModules,
              moduleCompletedAt: mergedSnapshot.moduleCompletedAt,
              quizScores: mergedSnapshot.quizScores,
              flashcardProgress: mergedSnapshot.flashcardProgress ?? {},
              lastArea: mergedSnapshot.lastArea,
              lastSubtopicIndex: mergedSnapshot.lastSubtopicIndex,
              readingMode: mergedSnapshot.readingMode,
              projectNotes: mergedSnapshot.projectNotes,
              projectSubmissionUrl: mergedSnapshot.projectSubmissionUrl,
              progressPercent: mergedSnapshot.progressPercent,
              createdAt: existingData?.createdAt ?? serverTimestamp(),
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          );

          return {
            snapshot: mergedSnapshot,
            createdAt: toDate(existingData?.createdAt) ?? localRecord.createdAt,
          };
        }),
      3
    );

    const syncedRecord: StudentCourseProgressRecord = {
      ...localRecord,
      completedUnits: committed.snapshot.completedUnits,
      visitedUnits: committed.snapshot.visitedUnits,
      completedModules: committed.snapshot.completedModules,
      moduleCompletedAt: committed.snapshot.moduleCompletedAt,
      quizScores: committed.snapshot.quizScores,
      flashcardProgress: committed.snapshot.flashcardProgress,
      lastArea: committed.snapshot.lastArea,
      lastSubtopicIndex: committed.snapshot.lastSubtopicIndex,
      readingMode: committed.snapshot.readingMode,
      projectNotes: committed.snapshot.projectNotes,
      projectSubmissionUrl: committed.snapshot.projectSubmissionUrl,
      progressPercent: committed.snapshot.progressPercent,
      createdAt: committed.createdAt,
      updatedAt: new Date(),
      hasPendingLocalChanges: false,
    };

    clearPendingOfflineSnapshot(user.uid, courseCode, pendingSnapshot);
    return {
      record: syncedRecord,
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

    // Keep a recovery snapshot for every failure, including permission-denied.
    writePendingOfflineSnapshot(user.uid, courseCode, pendingSnapshot);
    console.error('[StudentProgress] Firestore transaction failed; local backup retained.', {
      courseCode,
      userIdSuffix: user.uid.slice(-6),
      errorCode,
      operation: 'runTransaction(users/{uid}/courseProgress/{courseCode})',
      error: err,
    });

    return {
      record: { ...localRecord, hasPendingLocalChanges: true },
      syncedToCloud: false,
      syncStatus: isPermDenied ? 'error' : 'pending_offline',
      errorMessage: isPermDenied
        ? 'No se pudo sincronizar tu avance por permisos o autorización del curso. Tu avance quedó respaldado en este dispositivo; revisa las reglas de Firestore y el acceso al curso.'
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
  } catch {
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
      flashcardProgress: merged.flashcardProgress,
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
