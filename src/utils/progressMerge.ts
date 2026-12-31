export type ProgressSyncStatus =
  | 'idle'
  | 'saving'
  | 'saved'
  | 'pending_offline'
  | 'error';

export type ReadingModePreference = 'subtopics' | 'full';

export type ModuleStudyState = 'not_started' | 'in_progress' | 'completed';

export const VALID_MODULE_KEYS = new Set([
  '01_MODULO_1',
  '02_MODULO_2',
  '03_MODULO_3',
  '04_MODULO_4',
  '05_MODULO_5',
  '06_MODULO_6',
]);

export const VALID_QUIZ_KEYS = new Set([
  '01_MODULO_1',
  '02_MODULO_2',
  '03_MODULO_3',
  '04_MODULO_4',
  '05_MODULO_5',
  '06_MODULO_6',
  'EXAMEN_FINAL',
]);

export type FlashcardConfidence = 'mastered' | 'review';

export const VALID_AREAS = new Set([
  'OVERVIEW',
  '01_MODULO_1',
  '02_MODULO_2',
  '03_MODULO_3',
  '04_MODULO_4',
  '05_MODULO_5',
  '06_MODULO_6',
  'FLASHCARDS',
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

export function isValidHttpsSubmissionUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  return trimmed.length <= 500 && /^https:\/\/[^\s]+$/i.test(trimmed);
}

export function dedupeCanonicalUnits(units: string[]): string[] {
  return Array.from(new Set(units))
    .filter((u) => typeof u === 'string' && isValidCanonicalUnitKey(u))
    .sort()
    .slice(0, 60);
}

export function dedupeModuleKeys(modules: string[]): string[] {
  return Array.from(new Set(modules))
    .filter((m) => typeof m === 'string' && VALID_MODULE_KEYS.has(m))
    .sort()
    .slice(0, 6);
}

export function sanitizeQuizScoresMap(raw: unknown): Record<string, number> {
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

export function sanitizeModuleCompletedAtMap(raw: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (!VALID_MODULE_KEYS.has(k)) continue;
      if (typeof v === 'string' && v.trim().length >= 10 && v.trim().length <= 40) {
        const parsed = new Date(v.trim());
        if (!Number.isNaN(parsed.getTime())) {
          result[k] = parsed.toISOString();
        }
      }
    }
  }
  return result;
}

const FLASHCARD_ID_REGEX = /^[a-zA-Z0-9_-]{1,64}$/;

export function sanitizeFlashcardProgressMap(raw: unknown): Record<string, FlashcardConfidence> {
  const result: Record<string, FlashcardConfidence> = {};
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    let count = 0;
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (count >= 30) break;
      if (!FLASHCARD_ID_REGEX.test(k)) continue;
      if (v === 'mastered' || v === 'review') {
        result[k] = v;
        count += 1;
      }
    }
  }
  return result;
}

export function getModuleCountForCourse(_courseCode?: string | null): number {
  return 6;
}

export function getModuleStudyState(
  moduleKey: string,
  completedModules: string[],
  completedUnits: string[],
  visitedUnits: string[]
): ModuleStudyState {
  if (completedModules.includes(moduleKey)) return 'completed';
  const prefix = `${moduleKey}::`;
  const hasActivity =
    completedUnits.some((u) => u.startsWith(prefix)) ||
    visitedUnits.some((u) => u.startsWith(prefix));
  return hasActivity ? 'in_progress' : 'not_started';
}

/**
 * Modelo 100 % autogestivo AULEVORA (sin proyecto final obligatorio):
 * - 80 % por módulos completados explícitamente por el estudiante.
 * - 20 % al aprobar el Cuestionario final con mínimo 7/10 (70 %).
 */
export function calculateStudentProgressPercent(
  completedModules: string[],
  quizScores: Record<string, number>,
  _projectNotes = '',
  _projectSubmissionUrl = '',
  totalModules = 6
): number {
  const modTotal = Math.max(1, Math.min(6, Math.round(totalModules)));

  const uniqueMods = new Set(completedModules.filter((m) => VALID_MODULE_KEYS.has(m)));
  const modulesPart = (Math.min(modTotal, uniqueMods.size) / modTotal) * 80;

  const finalScore = quizScores.EXAMEN_FINAL;
  const finalPassed =
    typeof finalScore === 'number' && Number.isFinite(finalScore) && finalScore >= 70;
  const finalQuizPart = finalPassed ? 20 : 0;

  return Math.max(0, Math.min(100, Math.round(modulesPart + finalQuizPart)));
}

export interface MergeableProgressSnapshot {
  completedUnits: string[];
  visitedUnits: string[];
  completedModules: string[];
  moduleCompletedAt?: Record<string, string>;
  quizScores: Record<string, number>;
  flashcardProgress?: Record<string, FlashcardConfidence>;
  lastArea: string;
  lastSubtopicIndex: number;
  readingMode: ReadingModePreference;
  projectNotes: string;
  projectSubmissionUrl: string;
  updatedAtMs: number;
}

/**
 * Conflict-safe, idempotent merge between a cloud Firestore record and a local pending
 * offline snapshot (or multi-device update):
 * - Unions visitedUnits, completedUnits, completedModules, and moduleCompletedAt timestamps.
 * - Preserves authoritative cloud quizScores.
 * - Merges flashcardProgress preferring the fresher state on conflicting card ratings.
 * - Uses timestamp ordering for scalar fields so an older offline cache NEVER overwrites newer cloud work.
 */
export function mergeCourseProgressSafely(
  cloud: MergeableProgressSnapshot | null,
  pending: MergeableProgressSnapshot,
  totalModules = 6
): MergeableProgressSnapshot & {
  progressPercent: number;
  moduleCompletedAt: Record<string, string>;
  flashcardProgress: Record<string, FlashcardConfidence>;
} {
  if (!cloud) {
    const completedUnits = dedupeCanonicalUnits(pending.completedUnits);
    const visitedUnits = dedupeCanonicalUnits([
      ...pending.visitedUnits,
      ...completedUnits,
    ]);
    const completedModules = dedupeModuleKeys(pending.completedModules);
    const moduleCompletedAt = sanitizeModuleCompletedAtMap(pending.moduleCompletedAt);
    const quizScores = sanitizeQuizScoresMap(pending.quizScores);
    const flashcardProgress = sanitizeFlashcardProgressMap(pending.flashcardProgress);
    const projectNotes = pending.projectNotes.trim().slice(0, 4000);
    const projectSubmissionUrl = isValidHttpsSubmissionUrl(pending.projectSubmissionUrl)
      ? pending.projectSubmissionUrl.trim().slice(0, 500)
      : '';
    return {
      completedUnits,
      visitedUnits,
      completedModules,
      moduleCompletedAt,
      quizScores,
      flashcardProgress,
      lastArea: VALID_AREAS.has(pending.lastArea) ? pending.lastArea : 'OVERVIEW',
      lastSubtopicIndex: Math.max(0, Math.min(20, Math.floor(pending.lastSubtopicIndex || 0))),
      readingMode: pending.readingMode === 'full' ? 'full' : 'subtopics',
      projectNotes,
      projectSubmissionUrl,
      updatedAtMs: pending.updatedAtMs,
      progressPercent: calculateStudentProgressPercent(
        completedModules,
        quizScores,
        projectNotes,
        projectSubmissionUrl,
        totalModules
      ),
    };
  }

  const pendingIsNewer = pending.updatedAtMs >= cloud.updatedAtMs;
  const completedUnits = dedupeCanonicalUnits([
    ...cloud.completedUnits,
    ...pending.completedUnits,
  ]);
  const visitedUnits = dedupeCanonicalUnits([
    ...cloud.visitedUnits,
    ...pending.visitedUnits,
    ...completedUnits,
  ]);
  const completedModules = dedupeModuleKeys([
    ...cloud.completedModules,
    ...pending.completedModules,
  ]);
  const moduleCompletedAt: Record<string, string> = {
    ...sanitizeModuleCompletedAtMap(pending.moduleCompletedAt),
    ...sanitizeModuleCompletedAtMap(cloud.moduleCompletedAt),
  };

  // Always preserve cloud quizScores as authoritative
  const quizScores = sanitizeQuizScoresMap(cloud.quizScores);

  const cloudFlashcards = sanitizeFlashcardProgressMap(cloud.flashcardProgress);
  const pendingFlashcards = sanitizeFlashcardProgressMap(pending.flashcardProgress);
  const flashcardProgress = sanitizeFlashcardProgressMap(
    pendingIsNewer
      ? { ...cloudFlashcards, ...pendingFlashcards }
      : { ...pendingFlashcards, ...cloudFlashcards }
  );

  const chosenLastArea = pendingIsNewer ? pending.lastArea : cloud.lastArea;
  const chosenSubIdx = pendingIsNewer ? pending.lastSubtopicIndex : cloud.lastSubtopicIndex;
  const chosenReadingMode = pendingIsNewer ? pending.readingMode : cloud.readingMode;

  const chosenNotes = (
    pendingIsNewer
      ? pending.projectNotes.trim() || cloud.projectNotes.trim()
      : cloud.projectNotes.trim() || pending.projectNotes.trim()
  ).slice(0, 4000);

  const rawUrl = pendingIsNewer
    ? pending.projectSubmissionUrl.trim() || cloud.projectSubmissionUrl.trim()
    : cloud.projectSubmissionUrl.trim() || pending.projectSubmissionUrl.trim();
  const chosenUrl = isValidHttpsSubmissionUrl(rawUrl) ? rawUrl.slice(0, 500) : '';

  const progressPercent = calculateStudentProgressPercent(
    completedModules,
    quizScores,
    chosenNotes,
    chosenUrl,
    totalModules
  );

  return {
    completedUnits,
    visitedUnits,
    completedModules,
    moduleCompletedAt,
    quizScores,
    flashcardProgress,
    lastArea: VALID_AREAS.has(chosenLastArea) ? chosenLastArea : 'OVERVIEW',
    lastSubtopicIndex: Math.max(0, Math.min(20, Math.floor(chosenSubIdx || 0))),
    readingMode: chosenReadingMode === 'full' ? 'full' : 'subtopics',
    projectNotes: chosenNotes,
    projectSubmissionUrl: chosenUrl,
    updatedAtMs: Math.max(cloud.updatedAtMs, pending.updatedAtMs),
    progressPercent,
  };
}
