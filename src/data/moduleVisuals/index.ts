import { COLLECTION_COURSE_BRIDGES, type CollectionCourseCode } from '../collectionBridge';
import type { ModuleDocKey } from '../learningActivities/types';
import { MEDIA_MODULE_VISUALS } from './mediaVisuals';
import { TECH_DESIGN_MODULE_VISUALS } from './techDesignVisuals';
import { BUSINESS_LIT_MODULE_VISUALS } from './businessLitVisuals';
import { NEW_COURSES_MODULE_VISUALS } from './newCoursesVisuals';
import type { ModuleVisualDiagram, VisualDiagramEngine } from './types';

export * from './types';

export const ALL_MODULE_VISUAL_DIAGRAMS: ModuleVisualDiagram[] = [
  ...MEDIA_MODULE_VISUALS,
  ...TECH_DESIGN_MODULE_VISUALS,
  ...BUSINESS_LIT_MODULE_VISUALS,
  ...NEW_COURSES_MODULE_VISUALS,
];

const VISUAL_LOOKUP = new Map<string, ModuleVisualDiagram>();
for (const item of ALL_MODULE_VISUAL_DIAGRAMS) {
  VISUAL_LOOKUP.set(`${item.courseCode}:${item.moduleDocKey}`, item);
}

export function getModuleVisualDiagram(
  courseCode: CollectionCourseCode | string,
  moduleDocKey: ModuleDocKey | string
): ModuleVisualDiagram | null {
  return VISUAL_LOOKUP.get(`${courseCode}:${moduleDocKey}`) ?? null;
}

export interface ModuleVisualAuditReport {
  totalDiagrams: number;
  expectedDiagrams: number;
  missingKeys: string[];
  duplicateIds: string[];
  duplicateTitles: string[];
  coursesWithRepeatedEngines: Array<{
    courseCode: CollectionCourseCode;
    engines: VisualDiagramEngine[];
  }>;
  diagramsWithTooFewNodes: string[];
  passed: boolean;
}

const MODULE_KEYS: ModuleDocKey[] = [
  '01_MODULO_1',
  '02_MODULO_2',
  '03_MODULO_3',
  '04_MODULO_4',
  '05_MODULO_5',
  '06_MODULO_6',
];

export function auditModuleVisualDiagrams(): ModuleVisualAuditReport {
  const expectedDiagrams = COLLECTION_COURSE_BRIDGES.length * MODULE_KEYS.length;
  const missingKeys: string[] = [];
  const seenIds = new Set<string>();
  const duplicateIds: string[] = [];
  const seenTitles = new Set<string>();
  const duplicateTitles: string[] = [];
  const coursesWithRepeatedEngines: Array<{
    courseCode: CollectionCourseCode;
    engines: VisualDiagramEngine[];
  }> = [];
  const diagramsWithTooFewNodes: string[] = [];

  for (const item of ALL_MODULE_VISUAL_DIAGRAMS) {
    if (seenIds.has(item.id)) duplicateIds.push(item.id);
    seenIds.add(item.id);

    const normalizedTitle = item.title.trim().toLowerCase();
    if (seenTitles.has(normalizedTitle)) duplicateTitles.push(item.title);
    seenTitles.add(normalizedTitle);

    if (
      item.nodes.length < 4 ||
      item.nodes.some(
        (n) => !n.label.trim() || !n.summary.trim() || !n.practicalTip.trim() || !n.commonPitfall.trim()
      )
    ) {
      diagramsWithTooFewNodes.push(item.id);
    }
  }

  for (const course of COLLECTION_COURSE_BRIDGES) {
    const engines: VisualDiagramEngine[] = [];
    for (const moduleKey of MODULE_KEYS) {
      const found = getModuleVisualDiagram(course.collectionCode, moduleKey);
      if (!found) {
        missingKeys.push(`${course.collectionCode}:${moduleKey}`);
      } else {
        engines.push(found.engine);
      }
    }
    if (new Set(engines).size !== engines.length) {
      coursesWithRepeatedEngines.push({
        courseCode: course.collectionCode,
        engines,
      });
    }
  }

  const passed =
    ALL_MODULE_VISUAL_DIAGRAMS.length === expectedDiagrams &&
    missingKeys.length === 0 &&
    duplicateIds.length === 0 &&
    duplicateTitles.length === 0 &&
    coursesWithRepeatedEngines.length === 0 &&
    diagramsWithTooFewNodes.length === 0;

  return {
    totalDiagrams: ALL_MODULE_VISUAL_DIAGRAMS.length,
    expectedDiagrams,
    missingKeys,
    duplicateIds,
    duplicateTitles,
    coursesWithRepeatedEngines,
    diagramsWithTooFewNodes,
    passed,
  };
}
