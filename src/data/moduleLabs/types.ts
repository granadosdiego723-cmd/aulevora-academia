import type { CollectionCourseCode } from '../collectionBridge';

export type ModuleDocKey =
  | '01_MODULO_1'
  | '02_MODULO_2'
  | '03_MODULO_3'
  | '04_MODULO_4'
  | '05_MODULO_5'
  | '06_MODULO_6';

export type PedagogicalActivityCategory =
  | 'Actividad formativa'
  | 'Práctica guiada'
  | 'Simulación aplicada'
  | 'Laboratorio de análisis'
  | 'Taller de construcción';

export type VisualArchetype =
  | 'explorable_flow'
  | 'layered_architecture'
  | 'comparison_matrix'
  | 'curve_timeline'
  | 'funnel_pyramid'
  | 'canvas_grid';

export interface VisualDiagramNode {
  id: string;
  tag: string;
  title: string;
  shortDesc: string;
  detail: string;
  highlight?: boolean;
}

export interface ModuleVisualSchema {
  archetype: VisualArchetype;
  title: string;
  subtitle: string;
  nodes: VisualDiagramNode[];
  caption: string;
}

export interface ModuleAnalogy {
  title: string;
  concept: string;
  everydayImage: string;
  explanation: string;
  limitNote: string;
}

export interface ModuleGuidedComparison {
  title: string;
  scenario: string;
  wrongLabel: string;
  wrongExample: string;
  wrongWhy: string;
  rightLabel: string;
  rightExample: string;
  rightWhy: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export interface ReflectionChallenge {
  title: string;
  prompt: string;
  checklist: [string, string, string];
}

// =========================================================================
// 8 DISTINCT INTERACTIVE ACTIVITY MECHANICS
// =========================================================================

export interface ClassifyLabActivity {
  kind: 'classify';
  activityId: string;
  title: string;
  instruction: string;
  categories: string[];
  items: Array<{
    id: string;
    statement: string;
    correctCategory: string;
    explanation: string;
  }>;
}

export interface SequenceLabActivity {
  kind: 'sequence';
  activityId: string;
  title: string;
  instruction: string;
  steps: Array<{
    id: string;
    text: string;
  }>;
  successExplanation: string;
  retryHint: string;
}

export interface DecisionSimLabActivity {
  kind: 'decision_sim';
  activityId: string;
  title: string;
  purpose: string;
  scenario: string;
  choices: Array<{
    id: string;
    label: string;
    isOptimal: boolean;
    consequence: string;
    feedback: string;
  }>;
}

export interface SpotErrorLabActivity {
  kind: 'spot_error';
  activityId: string;
  title: string;
  instruction: string;
  artifactTitle: string;
  artifactExcerpt: string;
  options: Array<{
    id: string;
    label: string;
    isError: boolean;
    explanation: string;
  }>;
}

export interface MatchPairsLabActivity {
  kind: 'match_pairs';
  activityId: string;
  title: string;
  instruction: string;
  leftHeading: string;
  rightHeading: string;
  pairs: Array<{
    id: string;
    left: string;
    right: string;
    explanation: string;
  }>;
}

export interface BuilderSlotOption {
  id: string;
  label: string;
  snippet: string;
  quality: 'strong' | 'weak';
  feedback: string;
}

export interface BuilderLabActivity {
  kind: 'builder';
  activityId: string;
  title: string;
  instruction: string;
  outputLabel: string;
  slots: Array<{
    id: string;
    label: string;
    options: BuilderSlotOption[];
  }>;
  strongSynthesisNote: string;
  rubricCriteria: [string, string, string];
}

export interface BeforeAfterLabActivity {
  kind: 'before_after';
  activityId: string;
  title: string;
  instruction: string;
  beforeTitle: string;
  beforeContent: string;
  improvements: Array<{
    id: string;
    label: string;
    isEssential: boolean;
    feedback: string;
  }>;
  afterTitle: string;
  afterContent: string;
  takeaway: string;
}

export interface FlashcardsLabActivity {
  kind: 'flashcards';
  activityId: string;
  title: string;
  instruction: string;
  cards: Array<{
    id: string;
    front: string;
    hint: string;
    back: string;
  }>;
}

export type ModuleInteractiveActivity =
  | ClassifyLabActivity
  | SequenceLabActivity
  | DecisionSimLabActivity
  | SpotErrorLabActivity
  | MatchPairsLabActivity
  | BuilderLabActivity
  | BeforeAfterLabActivity
  | FlashcardsLabActivity;

export interface ModuleLabConfig {
  id: string;
  courseCode: CollectionCourseCode | 'NX-DS-101' | 'NX-ED-101';
  officialAuCode: string;
  moduleDocKey: ModuleDocKey;
  moduleNumber: number;
  moduleTitle: string;
  pedagogicalType: PedagogicalActivityCategory;
  moduleFocus: string;
  visualSchema: ModuleVisualSchema;
  analogy: ModuleAnalogy;
  guidedCase: ModuleGuidedComparison;
  activity: ModuleInteractiveActivity;
  visualSummary: string[];
  miniGlossary: GlossaryEntry[];
  reflectionChallenge: ReflectionChallenge;
}
