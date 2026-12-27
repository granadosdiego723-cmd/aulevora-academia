export type ProgressSyncStatus =
  | 'idle'
  | 'saving'
  | 'saved'
  | 'pending_offline'
  | 'error';

export type ReadingModePreference = 'subtopics' | 'full';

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

export const VALID_AREAS = new Set([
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

export interface MergeableProgressSnapshot {
  completedUnits: string[];
  visitedUnits: string[];
  completedModules: string[];
  quizScores: Record<string, number>;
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
 * - Unions visitedUnits, completedUnits, and completedModules (never loses progress from another device, never duplicates).
 * - Preserves authoritative cloud quizScores (fills only missing keys if any).
 * - Uses timestamp ordering for scalar fields (lastArea, lastSubtopicIndex, readingMode, projectNotes, projectSubmissionUrl)
 *   so an older offline cache NEVER overwrites newer cloud work.
 */
export function mergeCourseProgressSafely(
  cloud: MergeableProgressSnapshot | null,
  pending: MergeableProgressSnapshot
): MergeableProgressSnapshot & { progressPercent: number } {
  if (!cloud) {
    const completedUnits = dedupeCanonicalUnits(pending.completedUnits);
    const visitedUnits = dedupeCanonicalUnits([
      ...pending.visitedUnits,
      ...completedUnits,
    ]);
    const completedModules = dedupeModuleKeys(pending.completedModules);
    const quizScores = sanitizeQuizScoresMap(pending.quizScores);
    const projectNotes = pending.projectNotes.trim().slice(0, 4000);
    const projectSubmissionUrl = isValidHttpsSubmissionUrl(pending.projectSubmissionUrl)
      ? pending.projectSubmissionUrl.trim().slice(0, 500)
      : '';
    return {
      completedUnits,
      visitedUnits,
      completedModules,
      quizScores,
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
        projectSubmissionUrl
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

  // Always preserve cloud quizScores as authoritative
  const quizScores = sanitizeQuizScoresMap(cloud.quizScores);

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
    chosenUrl
  );

  return {
    completedUnits,
    visitedUnits,
    completedModules,
    quizScores,
    lastArea: VALID_AREAS.has(chosenLastArea) ? chosenLastArea : 'OVERVIEW',
    lastSubtopicIndex: Math.max(0, Math.min(20, Math.floor(chosenSubIdx || 0))),
    readingMode: chosenReadingMode === 'full' ? 'full' : 'subtopics',
    projectNotes: chosenNotes,
    projectSubmissionUrl: chosenUrl,
    updatedAtMs: Math.max(cloud.updatedAtMs, pending.updatedAtMs),
    progressPercent,
  };
}
