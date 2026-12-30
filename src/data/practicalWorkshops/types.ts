import type { CollectionCourseCode } from '../collectionBridge';

export interface WorkshopToolItem {
  name: string;
  tier: 'Gratuita' | 'Plan gratuito suficiente' | 'Opcional de pago';
  purpose: string;
  freeAlternative?: string;
}

export interface WorkshopStep {
  id: string;
  stepNumber: number;
  title: string;
  whatToDo: string;
  howToDoIt: string;
  verifyBeforeContinuing: string;
  visualExample?: {
    label: string;
    content: string;
  };
  workspacePlaceholder: string;
}

export interface WorkshopCommonError {
  mistake: string;
  solution: string;
}

export interface WorkshopCriterion {
  criterion: string;
  weight: string;
  evidenceRequired: string;
}

export interface WorkshopFeaturedArtifact {
  title: string;
  subtitle: string;
  blocks: Array<{
    heading: string;
    badge?: string;
    tone?: 'neutral' | 'error' | 'success' | 'info';
    body: string;
  }>;
}

export interface PracticalWorkshopConfig {
  id: string;
  courseCode: CollectionCourseCode | 'NX-DS-101' | 'NX-ED-101';
  officialAuCode: string;
  courseTitle: string;
  curricularPlacement: string;
  projectName: string;
  estimatedTime: string;
  whatYouWillBuild: string;
  practicalObjective: string;
  expectedOutcome: string;
  tools: WorkshopToolItem[];
  prerequisites: string[];
  steps: WorkshopStep[];
  featuredArtifacts: WorkshopFeaturedArtifact[];
  downloadableTemplateName: string;
  downloadableTemplateMarkdown: string;
  applicationGuide: string;
  commonErrors: WorkshopCommonError[];
  checklist: string[];
  deliverableSummary: string;
  evaluationCriteria: WorkshopCriterion[];
  reflectionPrompts: string[];
}
