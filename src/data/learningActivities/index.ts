import {
  isValidCollectionCourseCode,
  type CollectionCourseCode,
} from '../collectionBridge';
import {
  NX_AI_101_ACTIVITIES,
  NX_DS_101_ACTIVITIES,
  NX_MP_101_ACTIVITIES,
} from './techAndDesignActivities';
import {
  NX_BI_102_ACTIVITIES,
  NX_BI_103_ACTIVITIES,
} from './marketingAndBusinessActivities';
import {
  NX_AV_101_ACTIVITIES,
  NX_WR_101_ACTIVITIES,
} from './writingAndVideoAiActivities';
import {
  NX_LR_101_ACTIVITIES,
  NX_TK_101_ACTIVITIES,
} from './tiktokAndLiteratureActivities';
import { NX_SA_101_ACTIVITIES } from './seriesAnimadasActivities';
import { NX_AC_101_ACTIVITIES } from './animatedCodeVideoActivities';
import { NX_NV_101_ACTIVITIES } from './microNovelasActivities';
import { NX_EV_101_ACTIVITIES } from './videoEditingAiActivities';
import {
  getActivityInstructions,
  type AcademyLearningActivitiesRegistry,
  type LearningActivity,
  type LearningActivityKind,
  type ModuleDocKey,
} from './types';

export * from './types';

export const LEARNING_ACTIVITY_COURSE_CODES: readonly CollectionCourseCode[] = [
  'NX-AI-101',
  'NX-NV-101',
  'NX-DS-101',
  'NX-EV-101',
  'NX-SA-101',
  'NX-AC-101',
  'NX-MP-101',
  'NX-BI-103',
  'NX-BI-102',
  'NX-WR-101',
  'NX-AV-101',
  'NX-TK-101',
  'NX-LR-101',
] as const;

export const MODULE_DOC_KEYS: readonly ModuleDocKey[] = [
  '01_MODULO_1',
  '02_MODULO_2',
  '03_MODULO_3',
  '04_MODULO_4',
  '05_MODULO_5',
  '06_MODULO_6',
] as const;

export const ACADEMY_LEARNING_ACTIVITIES: AcademyLearningActivitiesRegistry = {
  'NX-AI-101': NX_AI_101_ACTIVITIES,
  'NX-NV-101': NX_NV_101_ACTIVITIES,
  'NX-DS-101': NX_DS_101_ACTIVITIES,
  'NX-EV-101': NX_EV_101_ACTIVITIES,
  'NX-SA-101': NX_SA_101_ACTIVITIES,
  'NX-AC-101': NX_AC_101_ACTIVITIES,
  'NX-MP-101': NX_MP_101_ACTIVITIES,
  'NX-BI-103': NX_BI_103_ACTIVITIES,
  'NX-BI-102': NX_BI_102_ACTIVITIES,
  'NX-WR-101': NX_WR_101_ACTIVITIES,
  'NX-AV-101': NX_AV_101_ACTIVITIES,
  'NX-TK-101': NX_TK_101_ACTIVITIES,
  'NX-LR-101': NX_LR_101_ACTIVITIES,
};

export function isModuleDocKey(value: string): value is ModuleDocKey {
  return (MODULE_DOC_KEYS as readonly string[]).includes(value);
}

export function getModuleLearningActivities(
  courseCode: string,
  moduleDocKey: string
): LearningActivity[] {
  const normalizedCourse = courseCode.trim().toUpperCase();
  if (!isValidCollectionCourseCode(normalizedCourse) || !isModuleDocKey(moduleDocKey)) {
    return [];
  }
  return ACADEMY_LEARNING_ACTIVITIES[normalizedCourse]?.[moduleDocKey] ?? [];
}

export interface LearningActivitiesAuditSummary {
  totalCourses: number;
  totalModulesCovered: number;
  totalActivities: number;
  modalityCounts: Record<LearningActivityKind, number>;
  issues: string[];
}

export function auditAcademyLearningActivities(): LearningActivitiesAuditSummary {
  const issues: string[] = [];
  const seenIds = new Set<string>();
  const seenTitles = new Set<string>();
  const modalityCounts: Record<LearningActivityKind, number> = {
    fill_blanks: 0,
    match_columns: 0,
    order_sequence: 0,
    classify_concepts: 0,
    identify_error: 0,
    application_case: 0,
  };

  let totalModulesCovered = 0;
  let totalActivities = 0;

  for (const courseCode of LEARNING_ACTIVITY_COURSE_CODES) {
    const courseMap = ACADEMY_LEARNING_ACTIVITIES[courseCode];
    if (!courseMap) {
      issues.push(`Curso faltante en actividades: ${courseCode}`);
      continue;
    }

    const courseModalities = new Set<LearningActivityKind>();

    for (const modKey of MODULE_DOC_KEYS) {
      const activities = courseMap[modKey];
      if (!activities || activities.length < 2) {
        issues.push(`${courseCode} ${modKey} tiene menos de 2 actividades.`);
        continue;
      }

      totalModulesCovered += 1;
      const modKinds = new Set<LearningActivityKind>();

      for (const act of activities) {
        totalActivities += 1;
        modalityCounts[act.kind] += 1;
        courseModalities.add(act.kind);
        modKinds.add(act.kind);

        if (seenIds.has(act.id)) {
          issues.push(`ID duplicado: ${act.id}`);
        }
        seenIds.add(act.id);

        const normTitle = act.title.trim().toLowerCase();
        if (seenTitles.has(normTitle)) {
          issues.push(`Título duplicado: ${act.title}`);
        }
        seenTitles.add(normTitle);

        if (!act.objective.trim() || !getActivityInstructions(act).trim()) {
          issues.push(`Falta objetivo o instrucciones en ${act.id}`);
        }
        if (!act.conceptExplanation.trim() || !act.pedagogicalJustification.trim()) {
          issues.push(`Falta explicación o justificación pedagógica en ${act.id}`);
        }
      }

      if (modKinds.size < 2) {
        issues.push(`${courseCode} ${modKey} repite la misma modalidad en ambas actividades.`);
      }
    }

    if (courseModalities.size < 5) {
      issues.push(`${courseCode} cubre pocas modalidades (${courseModalities.size}/6).`);
    }
  }

  return {
    totalCourses: LEARNING_ACTIVITY_COURSE_CODES.length,
    totalModulesCovered,
    totalActivities,
    modalityCounts,
    issues,
  };
}
