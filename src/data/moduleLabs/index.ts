import type { CollectionCourseCode } from '../collectionBridge';
import { AI_AND_STUDY_LABS } from './aiAndStudyLabs';
import { DESIGN_AND_VIDEO_LABS } from './designAndVideoLabs';
import { MARKETING_AND_BUSINESS_LABS } from './marketingAndBusinessLabs';
import { NOVEL_AND_AI_VIDEO_LABS } from './novelAndAiVideoLabs';
import type { ModuleDocKey, ModuleLabConfig } from './types';

export * from './types';

export const ALL_MODULE_LABS: ModuleLabConfig[] = [
  ...AI_AND_STUDY_LABS,
  ...DESIGN_AND_VIDEO_LABS,
  ...MARKETING_AND_BUSINESS_LABS,
  ...NOVEL_AND_AI_VIDEO_LABS,
];

const LAB_BY_COURSE_AND_MODULE = new Map<string, ModuleLabConfig>(
  ALL_MODULE_LABS.map((lab) => [`${lab.courseCode}::${lab.moduleDocKey}`, lab])
);

const LAB_BY_AU_AND_MODULE = new Map<string, ModuleLabConfig>(
  ALL_MODULE_LABS.map((lab) => [`${lab.officialAuCode}::${lab.moduleDocKey}`, lab])
);

const LAB_BY_COURSE_AND_NUM = new Map<string, ModuleLabConfig>(
  ALL_MODULE_LABS.map((lab) => [`${lab.courseCode}::${lab.moduleNumber}`, lab])
);

function normalizeCourseLookup(code: string): string {
  const upper = code.trim().toUpperCase();
  return upper.startsWith('AU-') ? `NX-${upper.slice(3)}` : upper;
}

/**
 * Resolves the exact, module-exclusive pedagogical lab for a given course and module.
 * Never falls back to another module's lab — guarantees 1:1 module-to-lab binding.
 */
export function getModuleLab(
  courseCode: string,
  moduleDocKeyOrNumber: ModuleDocKey | string | number
): ModuleLabConfig | null {
  const normalizedCode = normalizeCourseLookup(courseCode);
  if (typeof moduleDocKeyOrNumber === 'number') {
    return LAB_BY_COURSE_AND_NUM.get(`${normalizedCode}::${moduleDocKeyOrNumber}`) ?? null;
  }
  const key = moduleDocKeyOrNumber.trim().toUpperCase();
  return (
    LAB_BY_COURSE_AND_MODULE.get(`${normalizedCode}::${key}`) ??
    LAB_BY_AU_AND_MODULE.get(`${courseCode.trim().toUpperCase()}::${key}`) ??
    null
  );
}

export function getLabsForCourse(courseCode: CollectionCourseCode | string): ModuleLabConfig[] {
  const normalizedCode = normalizeCourseLookup(courseCode);
  return ALL_MODULE_LABS.filter((lab) => lab.courseCode === normalizedCode).sort(
    (a, b) => a.moduleNumber - b.moduleNumber
  );
}

export interface ModuleLabAuditReport {
  totalLabs: number;
  coursesCovered: number;
  mechanicDistribution: Record<string, number>;
  duplicateIds: string[];
  duplicateActivityIds: string[];
  duplicateActivityTitles: string[];
  duplicateDiagramTitles: string[];
  duplicateAnalogies: string[];
  duplicateComparisons: string[];
  adjacentSameMechanic: string[];
  duplicatePromptsOrItems: string[];
  passed: boolean;
}

function norm(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Automated academic QA audit verifying zero duplication across all 45 modules
 * (unique IDs, unique activity IDs, unique diagrams, unique analogies, unique comparisons,
 * unique activity items/questions, and no consecutive modules repeating the same mechanic).
 */
export function auditModuleLabsUniqueness(): ModuleLabAuditReport {
  const seenIds = new Set<string>();
  const seenActivityIds = new Set<string>();
  const seenActivityTitles = new Set<string>();
  const seenDiagramTitles = new Set<string>();
  const seenAnalogies = new Set<string>();
  const seenComparisons = new Set<string>();
  const seenItems = new Set<string>();

  const duplicateIds: string[] = [];
  const duplicateActivityIds: string[] = [];
  const duplicateActivityTitles: string[] = [];
  const duplicateDiagramTitles: string[] = [];
  const duplicateAnalogies: string[] = [];
  const duplicateComparisons: string[] = [];
  const duplicatePromptsOrItems: string[] = [];
  const adjacentSameMechanic: string[] = [];
  const mechanicDistribution: Record<string, number> = {};
  const courses = new Set<string>();

  const byCourse = new Map<string, ModuleLabConfig[]>();

  for (const lab of ALL_MODULE_LABS) {
    courses.add(lab.officialAuCode);
    mechanicDistribution[lab.activity.kind] = (mechanicDistribution[lab.activity.kind] ?? 0) + 1;

    if (seenIds.has(lab.id)) duplicateIds.push(lab.id);
    seenIds.add(lab.id);

    if (seenActivityIds.has(lab.activity.activityId)) {
      duplicateActivityIds.push(lab.activity.activityId);
    }
    seenActivityIds.add(lab.activity.activityId);

    const aTitle = norm(lab.activity.title);
    if (seenActivityTitles.has(aTitle)) duplicateActivityTitles.push(`${lab.id}: ${lab.activity.title}`);
    seenActivityTitles.add(aTitle);

    const dTitle = norm(lab.visualSchema.title);
    if (seenDiagramTitles.has(dTitle)) duplicateDiagramTitles.push(`${lab.id}: ${lab.visualSchema.title}`);
    seenDiagramTitles.add(dTitle);

    const analogyKey = norm(lab.analogy.title);
    if (seenAnalogies.has(analogyKey)) duplicateAnalogies.push(`${lab.id}: ${lab.analogy.title}`);
    seenAnalogies.add(analogyKey);

    const compKey = norm(lab.guidedCase.title);
    if (seenComparisons.has(compKey)) duplicateComparisons.push(`${lab.id}: ${lab.guidedCase.title}`);
    seenComparisons.add(compKey);

    const extractTexts = (): string[] => {
      switch (lab.activity.kind) {
        case 'classify':
          return lab.activity.items.map((i) => i.statement);
        case 'sequence':
          return lab.activity.steps.map((s) => s.text);
        case 'decision_sim':
          return [lab.activity.scenario, ...lab.activity.choices.map((c) => c.label)];
        case 'spot_error':
          return [lab.activity.artifactExcerpt, ...lab.activity.options.map((o) => o.label)];
        case 'match_pairs':
          return lab.activity.pairs.map((p) => `${p.left} => ${p.right}`);
        case 'builder':
          return lab.activity.slots.flatMap((s) => s.options.map((o) => o.snippet));
        case 'before_after':
          return [lab.activity.beforeContent, ...lab.activity.improvements.map((i) => i.label)];
        case 'flashcards':
          return lab.activity.cards.map((c) => c.front);
      }
    };

    for (const txt of extractTexts()) {
      const k = norm(txt);
      if (seenItems.has(k)) {
        duplicatePromptsOrItems.push(`${lab.id}: ${txt.slice(0, 80)}`);
      }
      seenItems.add(k);
    }

    const list = byCourse.get(lab.officialAuCode) ?? [];
    list.push(lab);
    byCourse.set(lab.officialAuCode, list);
  }

  for (const [course, labs] of byCourse.entries()) {
    labs.sort((a, b) => a.moduleNumber - b.moduleNumber);
    for (let i = 1; i < labs.length; i++) {
      if (labs[i].activity.kind === labs[i - 1].activity.kind) {
        adjacentSameMechanic.push(
          `${course} M${labs[i - 1].moduleNumber} & M${labs[i].moduleNumber} (${labs[i].activity.kind})`
        );
      }
    }
  }

  const passed =
    ALL_MODULE_LABS.length === 45 &&
    courses.size === 8 &&
    duplicateIds.length === 0 &&
    duplicateActivityIds.length === 0 &&
    duplicateActivityTitles.length === 0 &&
    duplicateDiagramTitles.length === 0 &&
    duplicateAnalogies.length === 0 &&
    duplicateComparisons.length === 0 &&
    adjacentSameMechanic.length === 0 &&
    duplicatePromptsOrItems.length === 0;

  return {
    totalLabs: ALL_MODULE_LABS.length,
    coursesCovered: courses.size,
    mechanicDistribution,
    duplicateIds,
    duplicateActivityIds,
    duplicateActivityTitles,
    duplicateDiagramTitles,
    duplicateAnalogies,
    duplicateComparisons,
    adjacentSameMechanic,
    duplicatePromptsOrItems,
    passed,
  };
}
