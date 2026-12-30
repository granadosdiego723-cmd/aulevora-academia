import type { CollectionCourseCode } from '../collectionBridge';
import type { ModuleDocKey } from '../learningActivities/types';

export type VisualDiagramEngine =
  | 'studio_stage_blueprint'
  | 'timeline_cadence_strip'
  | 'optical_camera_rig'
  | 'layered_stack_diagram'
  | 'decision_pipeline_flow'
  | 'narrative_tension_arc'
  | 'funnel_conversion_model'
  | 'anatomy_blueprint_grid'
  | 'split_comparison_lens'
  | 'audio_mix_console'
  | 'ecosystem_orbit_map'
  | 'matrix_quadrant_chart';

export type StudioPhotoTheme =
  | 'stopmotion'
  | 'ai'
  | 'design'
  | 'cinema'
  | 'literary'
  | 'business';

export interface ModuleVisualNode {
  id: string;
  code: string;
  label: string;
  shortMetric?: string;
  summary: string;
  practicalTip: string;
  commonPitfall: string;
}

export interface ModuleVisualDiagram {
  id: string;
  courseCode: CollectionCourseCode;
  moduleDocKey: ModuleDocKey;
  engine: VisualDiagramEngine;
  studioTheme: StudioPhotoTheme;
  kicker: string;
  title: string;
  subtitle: string;
  realWorldAnchor: string;
  pedagogicalGoal: string;
  visualParams?: {
    axisX?: string;
    axisY?: string;
    leftLabel?: string;
    rightLabel?: string;
    unitLabel?: string;
    centerLabel?: string;
  };
  nodes: ModuleVisualNode[];
  takeaway: string;
}

export const VISUAL_ENGINE_LABELS: Record<VisualDiagramEngine, string> = {
  studio_stage_blueprint: 'Plano cenital de estudio',
  timeline_cadence_strip: 'Línea de cadencia y montaje',
  optical_camera_rig: 'Esquema óptico y de cámara',
  layered_stack_diagram: 'Arquitectura por capas',
  decision_pipeline_flow: 'Flujo de producción verificable',
  narrative_tension_arc: 'Curva de ritmo y tensión',
  funnel_conversion_model: 'Embudo de progresión y retención',
  anatomy_blueprint_grid: 'Plano técnico constructivo',
  split_comparison_lens: 'Comparador óptico antes / después',
  audio_mix_console: 'Consola de mezcla y niveles',
  ecosystem_orbit_map: 'Mapa sistémico de componentes',
  matrix_quadrant_chart: 'Matriz estratégica de decisión',
};
