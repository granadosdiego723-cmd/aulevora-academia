import type { CollectionCourseCode } from '../../data/collectionBridge';
import { AiPromptLab } from './AiPromptLab';
import { MicroNovelaLab } from './MicroNovelaLab';
import { DesignContrastLab } from './DesignContrastLab';
import { VideoScriptLab } from './VideoScriptLab';
import { MarketingFunnelLab } from './MarketingFunnelLab';
import { BreakEvenLab } from './BreakEvenLab';
import { NovelSceneLab } from './NovelSceneLab';
import { AiKeyframeLab } from './AiKeyframeLab';
import { TikTokHookLab } from './TikTokHookLab';
import { ProseRhythmLab } from './ProseRhythmLab';
import { VideoEditingPipelineLab } from './VideoEditingPipelineLab';
import { AnimatedSeriesLab } from './AnimatedSeriesLab';
import { StopMotionLab } from './StopMotionLab';

export interface CourseLabMeta {
  code: CollectionCourseCode;
  officialCode: string;
  labTitle: string;
  principle: string;
}

export const COURSE_LAB_META: Record<CollectionCourseCode, CourseLabMeta> = {
  'NX-AI-101': {
    code: 'NX-AI-101',
    officialCode: 'AU-AI-101',
    labTitle: 'Constructor Modular de Prompts',
    principle: 'Andamiaje de Vygotsky y Carga Cognitiva',
  },
  'NX-NV-101': {
    code: 'NX-NV-101',
    officialCode: 'AU-NV-101',
    labTitle: 'Estudio de Biblia y Escenas Episódicas',
    principle: 'Andamiaje (Vygotsky) y Carga Cognitiva (Sweller)',
  },
  'NX-DS-101': {
    code: 'NX-DS-101',
    officialCode: 'AU-DS-101',
    labTitle: 'Laboratorio WCAG 2.2 y Regla 60-30-10',
    principle: 'Aprendizaje Experiencial de Kolb',
  },
  'NX-MP-101': {
    code: 'NX-MP-101',
    officialCode: 'AU-MP-101',
    labTitle: 'Planificador de Guion a Dos Columnas',
    principle: 'Aprendizaje Activo y Carga Cognitiva',
  },
  'NX-BI-103': {
    code: 'NX-BI-103',
    officialCode: 'AU-BI-103',
    labTitle: 'Simulador de Embudo, ROAS y CAC',
    principle: 'Aprendizaje Experiencial y Práctica Deliberada',
  },
  'NX-BI-102': {
    code: 'NX-BI-102',
    officialCode: 'AU-BI-102',
    labTitle: 'Calculadora de Punto de Equilibrio',
    principle: 'Aprendizaje Activo y Retroalimentación Inmediata',
  },
  'NX-WR-101': {
    code: 'NX-WR-101',
    officialCode: 'AU-WR-101',
    labTitle: 'Constructor de Escena y Subtexto',
    principle: 'Andamiaje de Vygotsky y Bandura',
  },
  'NX-AV-101': {
    code: 'NX-AV-101',
    officialCode: 'AU-AV-101',
    labTitle: 'Ensamblador de Keyframe y Continuidad',
    principle: 'Carga Cognitiva y Práctica Deliberada',
  },
  'NX-TK-101': {
    code: 'NX-TK-101',
    officialCode: 'AU-TK-101',
    labTitle: 'Laboratorio de Ganchos (0–3 s)',
    principle: 'Práctica Deliberada de Ericsson',
  },
  'NX-LR-101': {
    code: 'NX-LR-101',
    officialCode: 'AU-LR-101',
    labTitle: 'Analizador de Ritmo y Concisión',
    principle: 'Aprendizaje Activo y Retroalimentación Inmediata',
  },
  'NX-EV-101': {
    code: 'NX-EV-101',
    officialCode: 'AU-EV-101',
    labTitle: 'Pipeline de Edición con IA y Retención',
    principle: 'Andamiaje (Vygotsky) y Carga Cognitiva (Sweller)',
  },
  'NX-SA-101': {
    code: 'NX-SA-101',
    officialCode: 'AU-SA-101',
    labTitle: 'Estudio de Biblia y Prompts Modulares',
    principle: 'Andamiaje de Vygotsky y Bandura',
  },
  'NX-AC-101': {
    code: 'NX-AC-101',
    officialCode: 'AU-AC-101',
    labTitle: 'Cadencia Stop Motion (On Twos) y Pipeline Híbrido',
    principle: 'Aprendizaje Experiencial y Carga Cognitiva',
  },
};

export function CourseInteractiveLab({
  courseCode,
  accentHex,
}: {
  courseCode: string;
  accentHex?: string;
}) {
  const upper = courseCode.toUpperCase().replace(/^AU-/, 'NX-');
  switch (upper) {
    case 'NX-AI-101':
      return <AiPromptLab accentHex={accentHex} />;
    case 'NX-NV-101':
      return <MicroNovelaLab accentHex={accentHex} />;
    case 'NX-DS-101':
      return <DesignContrastLab accentHex={accentHex} />;
    case 'NX-MP-101':
      return <VideoScriptLab accentHex={accentHex} />;
    case 'NX-BI-103':
      return <MarketingFunnelLab accentHex={accentHex} />;
    case 'NX-BI-102':
      return <BreakEvenLab accentHex={accentHex} />;
    case 'NX-WR-101':
      return <NovelSceneLab accentHex={accentHex} />;
    case 'NX-AV-101':
      return <AiKeyframeLab accentHex={accentHex} />;
    case 'NX-TK-101':
      return <TikTokHookLab accentHex={accentHex} />;
    case 'NX-LR-101':
      return <ProseRhythmLab accentHex={accentHex} />;
    case 'NX-EV-101':
      return <VideoEditingPipelineLab accentHex={accentHex} />;
    case 'NX-SA-101':
      return <AnimatedSeriesLab accentHex={accentHex} />;
    case 'NX-AC-101':
      return <StopMotionLab accentHex={accentHex} />;
    default:
      return null;
  }
}
