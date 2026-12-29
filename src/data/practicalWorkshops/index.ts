import type { CollectionCourseCode } from '../collectionBridge';
import type { PracticalWorkshopConfig } from './types';
import { PRACTICAL_WORKSHOPS_PART_1 } from './workshopsPart1';
import { PRACTICAL_WORKSHOPS_PART_2 } from './workshopsPart2';

export * from './types';

export const ALL_PRACTICAL_WORKSHOPS: PracticalWorkshopConfig[] = [
  ...PRACTICAL_WORKSHOPS_PART_1,
  ...PRACTICAL_WORKSHOPS_PART_2,
];

function normalizeCode(code: string): string {
  const upper = code.trim().toUpperCase();
  return upper.startsWith('AU-') ? `NX-${upper.slice(3)}` : upper;
}

const WORKSHOP_BY_NX = new Map<string, PracticalWorkshopConfig>(
  ALL_PRACTICAL_WORKSHOPS.map((w) => [w.courseCode, w])
);

export function getPracticalWorkshop(
  courseCode: CollectionCourseCode | string
): PracticalWorkshopConfig | null {
  return WORKSHOP_BY_NX.get(normalizeCode(courseCode)) ?? null;
}

export interface PracticalWorkshopAuditReport {
  totalWorkshops: number;
  duplicateIds: string[];
  duplicateProjectNames: string[];
  missingMandatoryFields: string[];
  passed: boolean;
}

export function auditPracticalWorkshops(): PracticalWorkshopAuditReport {
  const seenIds = new Set<string>();
  const seenNames = new Set<string>();
  const duplicateIds: string[] = [];
  const duplicateProjectNames: string[] = [];
  const missingMandatoryFields: string[] = [];

  for (const w of ALL_PRACTICAL_WORKSHOPS) {
    if (seenIds.has(w.id)) duplicateIds.push(w.id);
    seenIds.add(w.id);

    const normName = w.projectName.toLowerCase().trim();
    if (seenNames.has(normName)) duplicateProjectNames.push(w.projectName);
    seenNames.add(normName);

    if (!w.projectName || !w.whatYouWillBuild || !w.practicalObjective || !w.expectedOutcome) {
      missingMandatoryFields.push(`${w.officialAuCode}: header metadata`);
    }
    if (w.tools.length < 2) missingMandatoryFields.push(`${w.officialAuCode}: tools`);
    if (w.prerequisites.length < 2) missingMandatoryFields.push(`${w.officialAuCode}: prerequisites`);
    if (w.steps.length < 10) missingMandatoryFields.push(`${w.officialAuCode}: steps < 10`);
    if (w.featuredArtifacts.length < 1) missingMandatoryFields.push(`${w.officialAuCode}: visual artifacts`);
    if (w.commonErrors.length < 3) missingMandatoryFields.push(`${w.officialAuCode}: commonErrors`);
    if (w.checklist.length < 4) missingMandatoryFields.push(`${w.officialAuCode}: checklist`);
    if (w.evaluationCriteria.length < 4) missingMandatoryFields.push(`${w.officialAuCode}: evaluationCriteria`);
    if (w.reflectionPrompts.length < 2) missingMandatoryFields.push(`${w.officialAuCode}: reflectionPrompts`);
  }

  return {
    totalWorkshops: ALL_PRACTICAL_WORKSHOPS.length,
    duplicateIds,
    duplicateProjectNames,
    missingMandatoryFields,
    passed:
      ALL_PRACTICAL_WORKSHOPS.length === 8 &&
      duplicateIds.length === 0 &&
      duplicateProjectNames.length === 0 &&
      missingMandatoryFields.length === 0,
  };
}
