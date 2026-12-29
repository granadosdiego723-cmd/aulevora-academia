import type { ModuleLabConfig } from '../data/moduleLabs/types';

export type SmartLabDifficultyId = 'nivel_1_comprende' | 'nivel_2_aplica' | 'nivel_3_mejora';

export type SmartLabHelpLevel = 'pista' | 'paso' | 'ejemplo' | 'mejorar';

export interface SmartLabDifficultyMeta {
  id: SmartLabDifficultyId;
  levelNumber: 1 | 2 | 3;
  label: string;
  shortLabel: string;
  description: string;
  estimatedMinutes: string;
  badgeClasses: string;
}

export interface SmartLabFeedbackStructured {
  source: 'deterministic' | 'gemini';
  aiAvailable: boolean;
  notice?: string;
  loQueHiciste: string;
  loQueFunciona: string;
  queMejorar: string;
  porQue: string;
  ejemploMejorado: string;
  siguientePaso: string;
  strengthsCount: number;
}

export interface SmartLabAdaptiveSuggestion {
  title: string;
  message: string;
  actionLabel: string;
  actionType: 'pista' | 'paso' | 'ejemplo' | 'retry' | 'save';
}

export interface SmartLabSignalSnapshot {
  attempts: number;
  hintsConsulted: number;
  hasSavedCreation: boolean;
  versionsCount: number;
}

export function resolveSmartLabDifficulty(
  moduleNumber: number,
  totalModules = 6
): SmartLabDifficultyMeta {
  const ratio = moduleNumber / Math.max(1, totalModules);
  if (moduleNumber <= 2 || ratio <= 0.34) {
    return {
      id: 'nivel_1_comprende',
      levelNumber: 1,
      label: 'Nivel 1 — Comprende',
      shortLabel: 'Comprende',
      description: 'Reconoce conceptos clave e identifica ejemplos claros sin presión.',
      estimatedMinutes: '5 min',
      badgeClasses: 'bg-sky-500/15 text-sky-300 border-sky-400/35',
    };
  }
  if (moduleNumber <= 4 || ratio <= 0.72) {
    return {
      id: 'nivel_2_aplica',
      levelNumber: 2,
      label: 'Nivel 2 — Aplica',
      shortLabel: 'Aplica',
      description: 'Usa lo aprendido en una situación cotidiana guiada y breve.',
      estimatedMinutes: '5–8 min',
      badgeClasses: 'bg-blue-500/15 text-blue-300 border-blue-400/35',
    };
  }
  return {
    id: 'nivel_3_mejora',
    levelNumber: 3,
    label: 'Nivel 3 — Mejora',
    shortLabel: 'Mejora',
    description: 'Ajusta una versión inicial con criterios sencillos de calidad.',
    estimatedMinutes: '7–10 min',
    badgeClasses: 'bg-rose-500/15 text-rose-300 border-rose-400/35',
  };
}

export function buildSmartLabStarterTemplate(lab: ModuleLabConfig): string {
  const code = lab.officialAuCode.toUpperCase();
  if (code.includes('AI-101')) {
    return `Objetivo: [Describe qué tarea sencilla quieres resolver]\nPúblico o contexto: [Ej. principiante en estudios o trabajo]\nRestricción: [Ej. lenguaje claro y máximo 5 puntos]`;
  }
  if (code.includes('ED-101')) {
    return `Tema que quiero estudiar: [Escribe el tema]\nTécnica que aplicaré: [Ej. recuperación activa / repaso espaciado]\nBloque breve (15-25 min): [Qué haré en concreto]`;
  }
  if (code.includes('DS-101')) {
    return `Pieza breve: [Ej. portada para aviso o publicación]\nJerarquía principal: [Qué debe leerse primero]\nAjuste visual (contraste/color/tipo): [Qué mejoraré]`;
  }
  if (code.includes('MP-101')) {
    return `Objetivo del clip (30-60 s): [Qué idea quiero transmitir]\nEncuadre y luz: [Ej. plano medio frente a ventana]\nCuidados de audio: [Qué ruido evitaré]`;
  }
  if (code.includes('BI-103')) {
    return `Público objetivo: [Quién necesita esta solución]\nMensaje claro: [Qué beneficio real explico]\nIndicador a observar: [Ej. clics, mensajes o respuestas]`;
  }
  if (code.includes('BI-102')) {
    return `Problema real detectado: [Qué molestia cotidiana resuelvo]\nSolución sencilla: [Qué ofrezco primero]\nSupuesto a validar: [Qué confirmaré con personas reales]`;
  }
  if (code.includes('WR-101')) {
    return `Personaje y meta: [Qué busca en esta escena]\nObstáculo breve: [Qué se lo impide]\nFrase mejorada: [Reescribe una oración con más claridad]`;
  }
  if (code.includes('AV-101')) {
    return `Escena breve: [Qué ocurre en un plano de 4-6 s]\nSujeto y estilo consistente: [Rasgos fijos a mantener]\nMovimiento de cámara: [Ej. paneo lento o plano fijo]`;
  }
  return `Concepto del módulo: ${lab.moduleTitle}\nAplicación concreta: [Escribe 2 o 3 líneas]\nMejora que aplicaré: [Qué revisaré al final]`;
}

export function buildContextualHelpText(
  lab: ModuleLabConfig,
  level: SmartLabHelpLevel
): { title: string; body: string; sourceLabel: string } {
  const firstTerm = lab.miniGlossary[0]?.term ?? 'el concepto central';
  const firstCriterion = lab.reflectionChallenge.checklist[0] ?? 'Claridad y relación con el tema';

  switch (level) {
    case 'pista':
      return {
        title: 'Pista breve',
        body: `Enfócate en "${firstTerm}". Pregúntate qué detalle concreto evita ambigüedad en el escenario de ${lab.moduleTitle}. No necesitas escribir un texto largo: 2 o 3 líneas precisas bastan.`,
        sourceLabel: 'Orientación guiada del módulo',
      };
    case 'paso':
      return {
        title: 'Explicación paso a paso',
        body: `1) Revisa la idea base: ${lab.moduleFocus}\n2) Parte de la plantilla ya preparada y sustituye solo lo que está entre corchetes [ ].\n3) Verifica este criterio sencillo: ${firstCriterion}`,
        sourceLabel: 'Orientación guiada del módulo',
      };
    case 'ejemplo':
      return {
        title: 'Ejemplo de referencia',
        body: `Versión mejorada de referencia (${lab.guidedCase.rightLabel}): ${lab.guidedCase.rightExample}\n\nPor qué funciona: ${lab.guidedCase.rightWhy}`,
        sourceLabel: 'Ejemplo preparado del módulo',
      };
    case 'mejorar':
      return {
        title: 'Cómo mejorar tu versión actual',
        body: `Compara tu borrador con estos dos puntos:\n• Evita el error frecuente: ${lab.guidedCase.wrongExample}\n• Apunta a una mejora concreta: ${lab.visualSummary[0] ?? lab.guidedCase.rightWhy}`,
        sourceLabel: 'Guía determinista de mejora',
      };
  }
}

export function evaluateMicroPracticeDeterministic(params: {
  lab: ModuleLabConfig;
  studentResponse: string;
  aiAvailable?: boolean;
  notice?: string;
}): SmartLabFeedbackStructured {
  const { lab, studentResponse, aiAvailable = false, notice } = params;
  const trimmed = studentResponse.trim();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const hasPlaceholdersLeft = /\[[^\]]{3,}\]/.test(trimmed);
  const hasStructure = trimmed.includes(':') || trimmed.split(/\r?\n/).length >= 2;
  const lower = trimmed.toLowerCase();

  // Check alignment against module glossary terms & summary words (lightweight, honest heuristic)
  const keywords = lab.miniGlossary
    .map((g) => g.term.toLowerCase().split(/\s+/)[0])
    .filter((w) => w && w.length >= 4);
  const matchedKeywords = keywords.filter((kw) => lower.includes(kw));

  const strengths: string[] = [];
  const improvements: string[] = [];

  if (!hasPlaceholdersLeft) {
    strengths.push('reemplazaste las guías entre corchetes por ideas propias');
  } else {
    improvements.push('sustituye el texto que todavía está entre corchetes [ ] por tu caso real');
  }

  if (words.length >= 10) {
    strengths.push(`tu respuesta tiene buena concreción (${words.length} palabras)`);
  } else {
    improvements.push('añade un poco más de detalle (al menos 10 palabras o un ejemplo cotidiano)');
  }

  if (hasStructure) {
    strengths.push('mantuviste una estructura fácil de leer por puntos o líneas');
  } else {
    improvements.push('separa tu idea en 2 o 3 líneas breves (objetivo, contexto y ajuste)');
  }

  if (matchedKeywords.length > 0) {
    strengths.push(`integraste conceptos del módulo (${matchedKeywords.slice(0, 2).join(', ')})`);
  }

  return {
    source: 'deterministic',
    aiAvailable,
    notice,
    loQueHiciste: `Completaste una micropráctica de ${words.length} palabras enfocada en "${lab.moduleTitle}".`,
    loQueFunciona:
      strengths.length > 0
        ? `Bien encaminado: ${strengths.join('; ')}.`
        : 'Ya diste el primer paso escribiendo un borrador editable sin quedarte en blanco.',
    queMejorar:
      improvements.length > 0
        ? improvements[0].charAt(0).toUpperCase() + improvements[0].slice(1) + '.'
        : 'Prueba una variante más específica cambiando una sola restricción o ejemplo para comparar resultados.',
    porQue: lab.guidedCase.rightWhy,
    ejemploMejorado: lab.guidedCase.rightExample,
    siguientePaso:
      improvements.length > 0
        ? 'Haz ese ajuste puntual y vuelve a pulsar «Evaluar mi práctica» o guarda tu versión en Mi espacio de trabajo.'
        : 'Guarda esta versión en Mi espacio de trabajo y continúa con el siguiente tema o tu Evaluación final cuando completes todos los módulos.',
    strengthsCount: strengths.length,
  };
}

export function buildAdaptiveGuidance(
  signals: SmartLabSignalSnapshot
): SmartLabAdaptiveSuggestion | null {
  if (signals.attempts >= 3 && !signals.hasSavedCreation) {
    return {
      title: 'Sugerencia opcional de mejora',
      message:
        'Has intentado varias veces esta micropráctica. Si quieres, consulta un ejemplo de referencia para comparar y luego guarda tu versión propia.',
      actionLabel: 'Muéstrame un ejemplo',
      actionType: 'ejemplo',
    };
  }
  if (signals.hintsConsulted >= 2 && signals.attempts === 0) {
    return {
      title: 'Ya estás listo para probar',
      message:
        'Consultaste varias pistas. Recuerda que aquí no se califica ni se entrega nada: escribe una idea breve de 2 líneas y prueba la orientación automática.',
      actionLabel: 'Ver paso a paso',
      actionType: 'paso',
    };
  }
  if (signals.hasSavedCreation && signals.versionsCount === 1) {
    return {
      title: 'Pequeño reto de mejora (opcional)',
      message:
        'Ya guardaste tu primera versión. Puedes modificar un solo detalle para ver cómo evoluciona en tu historial de mejoras sin perder el original.',
      actionLabel: 'Ayúdame a mejorar',
      actionType: 'retry',
    };
  }
  return null;
}
