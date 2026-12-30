import type { CollectionCourseCode } from '../collectionBridge';

export type ModuleDocKey =
  | '01_MODULO_1'
  | '02_MODULO_2'
  | '03_MODULO_3'
  | '04_MODULO_4'
  | '05_MODULO_5'
  | '06_MODULO_6';

export type LearningActivityKind =
  | 'fill_blanks'
  | 'match_columns'
  | 'order_sequence'
  | 'classify_concepts'
  | 'identify_error'
  | 'application_case';

export type ActivityDifficulty = 'Inicial' | 'Intermedia' | 'Aplicación';

export const ACTIVITY_KIND_META: Record<
  LearningActivityKind,
  {
    code: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
    label: string;
    shortLabel: string;
  }
> = {
  fill_blanks: {
    code: 'A',
    label: 'Completar las frases',
    shortLabel: 'Completar frases',
  },
  match_columns: {
    code: 'B',
    label: 'Relacionar columnas',
    shortLabel: 'Relacionar columnas',
  },
  order_sequence: {
    code: 'C',
    label: 'Ordenar secuencias',
    shortLabel: 'Ordenar secuencia',
  },
  classify_concepts: {
    code: 'D',
    label: 'Clasificar conceptos',
    shortLabel: 'Clasificar conceptos',
  },
  identify_error: {
    code: 'E',
    label: 'Identificar errores',
    shortLabel: 'Identificar error',
  },
  application_case: {
    code: 'F',
    label: 'Caso de aplicación',
    shortLabel: 'Caso de aplicación',
  },
};

interface BaseLearningActivity {
  id: string;
  kind: LearningActivityKind;
  title: string;
  objective: string;
  difficulty: ActivityDifficulty;
  instructions?: string;
  conceptExplanation: string;
  pedagogicalJustification: string;
}

export function getActivityInstructions(activity: LearningActivity): string {
  if (activity.instructions && activity.instructions.trim().length > 0) {
    return activity.instructions.trim();
  }
  switch (activity.kind) {
    case 'fill_blanks':
      return 'Completa cada enunciado seleccionando el término adecuado del banco de palabras o escribiéndolo directamente.';
    case 'match_columns':
      return 'Selecciona un elemento de la columna izquierda y emparéjalo con la opción correspondiente de la columna derecha.';
    case 'order_sequence':
      return 'Organiza los pasos en su secuencia correcta utilizando los botones de subir, bajar o el selector de posición.';
    case 'classify_concepts':
      return 'Clasifica cada elemento seleccionando la categoría que mejor corresponde a su naturaleza.';
    case 'identify_error':
      return 'Analiza la afirmación presentada y selecciona la opción que identifica con precisión el error conceptual.';
    case 'application_case':
      return 'Lee el escenario práctico y selecciona el procedimiento o decisión más adecuada conforme a los principios del módulo.';
  }
}

export interface FillBlankSentence {
  id: string;
  before: string;
  after: string;
  correctAnswer: string;
  acceptedAnswers?: string[];
}

export interface FillBlanksActivity extends BaseLearningActivity {
  kind: 'fill_blanks';
  sentences: FillBlankSentence[];
  wordBank: string[];
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchColumnsActivity extends BaseLearningActivity {
  kind: 'match_columns';
  leftHeader: string;
  rightHeader: string;
  pairs: MatchPair[];
}

export interface SequenceStep {
  id: string;
  text: string;
}

export interface OrderSequenceActivity extends BaseLearningActivity {
  kind: 'order_sequence';
  /** Stored in canonical correct order (index 0 = first step). */
  steps: SequenceStep[];
}

export interface ClassificationCategory {
  id: string;
  label: string;
}

export interface ClassificationItem {
  id: string;
  text: string;
  correctCategoryId: string;
}

export interface ClassifyConceptsActivity extends BaseLearningActivity {
  kind: 'classify_concepts';
  categories: ClassificationCategory[];
  items: ClassificationItem[];
}

export interface SingleChoiceOption {
  id: string;
  text: string;
}

export interface IdentifyErrorActivity extends BaseLearningActivity {
  kind: 'identify_error';
  contextLabel?: string;
  statement: string;
  options: SingleChoiceOption[];
  correctOptionId: string;
}

export interface ApplicationCaseActivity extends BaseLearningActivity {
  kind: 'application_case';
  scenario: string;
  question: string;
  options: SingleChoiceOption[];
  correctOptionId: string;
}

export type LearningActivity =
  | FillBlanksActivity
  | MatchColumnsActivity
  | OrderSequenceActivity
  | ClassifyConceptsActivity
  | IdentifyErrorActivity
  | ApplicationCaseActivity;

export type CourseLearningActivitiesMap = Record<ModuleDocKey, LearningActivity[]>;

export type AcademyLearningActivitiesRegistry = Record<
  CollectionCourseCode,
  CourseLearningActivitiesMap
>;

export type ActivitySubmission =
  | { kind: 'fill_blanks'; answers: Record<string, string> }
  | { kind: 'match_columns'; pairs: Record<string, string> }
  | { kind: 'order_sequence'; orderedIds: string[] }
  | { kind: 'classify_concepts'; assignments: Record<string, string> }
  | { kind: 'identify_error'; selectedOptionId: string }
  | { kind: 'application_case'; selectedOptionId: string };

export interface ActivityItemFeedback {
  id: string;
  label: string;
  isCorrect: boolean;
  userAnswer: string;
  expectedAnswer: string;
}

export interface ActivityEvaluationResult {
  isCorrect: boolean;
  scorePercent: number;
  earnedPoints: number;
  totalPoints: number;
  itemFeedback: ActivityItemFeedback[];
  correctAnswerSummary: string[];
  conceptExplanation: string;
  pedagogicalJustification: string;
}

export function normalizeAnswerText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,;:!?¿¡"'`()]/g, '')
    .replace(/\s+/g, ' ');
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Deterministic Fisher-Yates shuffle that guarantees the result differs from
 * the original order whenever length >= 2 (so order_sequence and match_columns
 * never start accidentally pre-solved).
 */
export function deterministicScrambledOrder<T>(
  seedKey: string,
  items: readonly T[],
  getId?: (item: T) => string
): T[] {
  const result = [...items];
  if (result.length < 2) return result;

  let state = hashSeed(seedKey) || 1337;
  const nextRand = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };

  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }

  const sameOrder = result.every((item, idx) => {
    if (getId) return getId(item) === getId(items[idx]);
    return item === items[idx];
  });

  if (sameOrder) {
    const first = result.shift();
    if (first !== undefined) result.push(first);
  }

  return result;
}

export function isSubmissionComplete(
  activity: LearningActivity,
  submission: ActivitySubmission
): boolean {
  if (activity.kind !== submission.kind) return false;

  switch (activity.kind) {
    case 'fill_blanks':
      return activity.sentences.every(
        (s) => ((submission as Extract<ActivitySubmission, { kind: 'fill_blanks' }>).answers[s.id] ?? '').trim().length > 0
      );
    case 'match_columns': {
      const pairs = (submission as Extract<ActivitySubmission, { kind: 'match_columns' }>).pairs;
      return activity.pairs.every((p) => Boolean(pairs[p.id]));
    }
    case 'order_sequence': {
      const orderedIds = (submission as Extract<ActivitySubmission, { kind: 'order_sequence' }>).orderedIds;
      return orderedIds.length === activity.steps.length;
    }
    case 'classify_concepts': {
      const assignments = (submission as Extract<ActivitySubmission, { kind: 'classify_concepts' }>).assignments;
      return activity.items.every((item) => Boolean(assignments[item.id]));
    }
    case 'identify_error':
    case 'application_case': {
      const selected = (
        submission as Extract<
          ActivitySubmission,
          { kind: 'identify_error' | 'application_case' }
        >
      ).selectedOptionId;
      return selected.trim().length > 0;
    }
  }
}

export function evaluateLearningActivity(
  activity: LearningActivity,
  submission: ActivitySubmission
): ActivityEvaluationResult {
  if (activity.kind !== submission.kind) {
    throw new Error(`Activity kind mismatch: expected ${activity.kind}, got ${submission.kind}`);
  }

  switch (activity.kind) {
    case 'fill_blanks': {
      const answers = (submission as Extract<ActivitySubmission, { kind: 'fill_blanks' }>).answers;
      const itemFeedback: ActivityItemFeedback[] = activity.sentences.map((sentence, idx) => {
        const rawUser = (answers[sentence.id] ?? '').trim();
        const normalizedUser = normalizeAnswerText(rawUser);
        const accepted = [sentence.correctAnswer, ...(sentence.acceptedAnswers ?? [])].map(
          normalizeAnswerText
        );
        const isCorrect = normalizedUser.length > 0 && accepted.includes(normalizedUser);
        return {
          id: sentence.id,
          label: `Enunciado ${idx + 1}`,
          isCorrect,
          userAnswer: rawUser || 'Sin responder',
          expectedAnswer: sentence.correctAnswer,
        };
      });
      const earnedPoints = itemFeedback.filter((i) => i.isCorrect).length;
      const totalPoints = itemFeedback.length;
      const scorePercent = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
      return {
        isCorrect: earnedPoints === totalPoints && totalPoints > 0,
        scorePercent,
        earnedPoints,
        totalPoints,
        itemFeedback,
        correctAnswerSummary: activity.sentences.map(
          (s, idx) => `${idx + 1}. ${s.before} [${s.correctAnswer}] ${s.after}`.replace(/\s+/g, ' ').trim()
        ),
        conceptExplanation: activity.conceptExplanation,
        pedagogicalJustification: activity.pedagogicalJustification,
      };
    }

    case 'match_columns': {
      const selectedPairs = (submission as Extract<ActivitySubmission, { kind: 'match_columns' }>).pairs;
      const rightLookup = new Map(activity.pairs.map((p) => [p.id, p.right]));
      const itemFeedback: ActivityItemFeedback[] = activity.pairs.map((pair) => {
        const chosenRightId = selectedPairs[pair.id] ?? '';
        const isCorrect = chosenRightId === pair.id;
        return {
          id: pair.id,
          label: pair.left,
          isCorrect,
          userAnswer: rightLookup.get(chosenRightId) ?? 'Sin emparejar',
          expectedAnswer: pair.right,
        };
      });
      const earnedPoints = itemFeedback.filter((i) => i.isCorrect).length;
      const totalPoints = itemFeedback.length;
      const scorePercent = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
      return {
        isCorrect: earnedPoints === totalPoints && totalPoints > 0,
        scorePercent,
        earnedPoints,
        totalPoints,
        itemFeedback,
        correctAnswerSummary: activity.pairs.map((p) => `${p.left} → ${p.right}`),
        conceptExplanation: activity.conceptExplanation,
        pedagogicalJustification: activity.pedagogicalJustification,
      };
    }

    case 'order_sequence': {
      const orderedIds = (submission as Extract<ActivitySubmission, { kind: 'order_sequence' }>).orderedIds;
      const stepLookup = new Map(activity.steps.map((s) => [s.id, s.text]));
      const itemFeedback: ActivityItemFeedback[] = activity.steps.map((expectedStep, idx) => {
        const userStepId = orderedIds[idx] ?? '';
        const isCorrect = userStepId === expectedStep.id;
        return {
          id: expectedStep.id,
          label: `Paso ${idx + 1}`,
          isCorrect,
          userAnswer: stepLookup.get(userStepId) ?? 'Sin asignar',
          expectedAnswer: expectedStep.text,
        };
      });
      const earnedPoints = itemFeedback.filter((i) => i.isCorrect).length;
      const totalPoints = itemFeedback.length;
      const scorePercent = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
      return {
        isCorrect: earnedPoints === totalPoints && totalPoints > 0,
        scorePercent,
        earnedPoints,
        totalPoints,
        itemFeedback,
        correctAnswerSummary: activity.steps.map((s, idx) => `${idx + 1}. ${s.text}`),
        conceptExplanation: activity.conceptExplanation,
        pedagogicalJustification: activity.pedagogicalJustification,
      };
    }

    case 'classify_concepts': {
      const assignments = (
        submission as Extract<ActivitySubmission, { kind: 'classify_concepts' }>
      ).assignments;
      const categoryLookup = new Map(activity.categories.map((c) => [c.id, c.label]));
      const itemFeedback: ActivityItemFeedback[] = activity.items.map((item) => {
        const userCatId = assignments[item.id] ?? '';
        const isCorrect = userCatId === item.correctCategoryId;
        return {
          id: item.id,
          label: item.text,
          isCorrect,
          userAnswer: categoryLookup.get(userCatId) ?? 'Sin clasificar',
          expectedAnswer: categoryLookup.get(item.correctCategoryId) ?? item.correctCategoryId,
        };
      });
      const earnedPoints = itemFeedback.filter((i) => i.isCorrect).length;
      const totalPoints = itemFeedback.length;
      const scorePercent = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
      return {
        isCorrect: earnedPoints === totalPoints && totalPoints > 0,
        scorePercent,
        earnedPoints,
        totalPoints,
        itemFeedback,
        correctAnswerSummary: activity.items.map(
          (item) => `${item.text} → ${categoryLookup.get(item.correctCategoryId) ?? item.correctCategoryId}`
        ),
        conceptExplanation: activity.conceptExplanation,
        pedagogicalJustification: activity.pedagogicalJustification,
      };
    }

    case 'identify_error':
    case 'application_case': {
      const selectedOptionId = (
        submission as Extract<
          ActivitySubmission,
          { kind: 'identify_error' | 'application_case' }
        >
      ).selectedOptionId;
      const chosenOption = activity.options.find((o) => o.id === selectedOptionId);
      const correctOption = activity.options.find((o) => o.id === activity.correctOptionId);
      const isCorrect = selectedOptionId === activity.correctOptionId;
      return {
        isCorrect,
        scorePercent: isCorrect ? 100 : 0,
        earnedPoints: isCorrect ? 1 : 0,
        totalPoints: 1,
        itemFeedback: [
          {
            id: activity.id,
            label: activity.kind === 'identify_error' ? 'Diagnóstico seleccionado' : 'Decisión seleccionada',
            isCorrect,
            userAnswer: chosenOption?.text ?? 'Sin responder',
            expectedAnswer: correctOption?.text ?? '',
          },
        ],
        correctAnswerSummary: correctOption ? [correctOption.text] : [],
        conceptExplanation: activity.conceptExplanation,
        pedagogicalJustification: activity.pedagogicalJustification,
      };
    }
  }
}
