import { useMemo, useState } from 'react';
import { InteractiveLabShell, type LabFeedbackItem } from './InteractiveLabShell';

type CadenceKey = 'on_twos' | 'on_ones' | 'ai_interpolated';

const CADENCES: Record<CadenceKey, { label: string; fps: number; framesPerSec: number; feel: string; warning?: string }> = {
  on_twos: {
    label: 'On twos (12 fps reales sobre timeline 24 fps)',
    fps: 12,
    framesPerSec: 12,
    feel: 'Cadencia artesanal clásica (estilo LAIKA / Wildwood / Wallace & Gromit). Preserva tactilidad y personalidad.',
  },
  on_ones: {
    label: 'On ones (24 fps — una foto por fotograma)',
    fps: 24,
    framesPerSec: 24,
    feel: 'Máxima fluidez para acción rápida o movimientos de cámara muy precisos (doble de fotos).',
  },
  ai_interpolated: {
    label: 'Interpolación IA a 60 fps (no recomendada)',
    fps: 60,
    framesPerSec: 12,
    feel: 'Genera fotogramas artificiales intermedios que suavizan en exceso y producen efecto «plástico».',
    warning: 'Evita interpolar a 60 fps en stop motion: destruye la estética artesanal frame-a-frame.',
  },
};

export function StopMotionLab({ accentHex = '#D97706' }: { accentHex?: string }) {
  const [durationSec, setDurationSec] = useState(12);
  const [cadence, setCadence] = useState<CadenceKey>('on_twos');
  const [cleanPlate, setCleanPlate] = useState(true);
  const [lockedLight, setLockedLight] = useState(true);
  const [useAiPrev, setUseAiPrev] = useState(true);

  const handleReset = () => {
    setDurationSec(12);
    setCadence('on_twos');
    setCleanPlate(true);
    setLockedLight(true);
    setUseAiPrev(true);
  };

  const { totalPhotos, score, outputText, feedback } = useMemo(() => {
    const c = CADENCES[cadence];
    const photos = durationSec * c.framesPerSec;
    const estMinutes = Math.round(photos * 0.45);

    let pts = 0;
    const items: LabFeedbackItem[] = [];

    if (cadence === 'on_twos') {
      pts += 40;
      items.push({
        tone: 'optimal',
        title: 'Cadencia artesanal óptima (on twos)',
        explanation: c.feel,
      });
    } else if (cadence === 'on_ones') {
      pts += 28;
      items.push({
        tone: 'good',
        title: 'Alta precisión (doble carga de captura)',
        explanation: c.feel,
      });
    } else {
      pts += 10;
      items.push({
        tone: 'improve',
        title: 'Interpolación IA excesiva',
        explanation: c.warning || c.feel,
      });
    }

    if (cleanPlate && lockedLight) {
      pts += 40;
      items.push({
        tone: 'optimal',
        title: 'Set anti-flicker y Clean Plate listos',
        explanation: 'Capturar una foto vacía (Clean Plate) y bloquear luz/exposición manual agiliza el borrado de rigs.',
      });
    } else {
      pts += 15;
      items.push({
        tone: 'improve',
        title: !cleanPlate ? 'Falta Clean Plate de referencia' : 'Riesgo de parpadeo (flicker)',
        explanation: 'Bloquea exposición/balance de blancos manual y toma 1 foto sin marioneta antes de animar.',
      });
    }

    pts += useAiPrev ? 20 : 10;
    items.push({
      tone: useAiPrev ? 'optimal' : 'good',
      title: useAiPrev ? 'Flujo híbrido eficiente' : 'Previsualización manual',
      explanation: useAiPrev
        ? 'Usar IA solo en previsualización, borrado de rigs y foley protege la artesanía física del cuadro.'
        : 'La IA puede ahorrarte horas en pruebas de iluminación y borrado de soportes.',
    });

    const summary = [
      `PLAN TÉCNICO DE MICROCORTO STOP MOTION + IA (AU-AC-101)`,
      `• Duración meta: ${durationSec} s | Cadencia: ${c.label}`,
      `• Fotografías físicas requeridas: ${photos} fotos (aprox. ${estMinutes} min de captura)`,
      `• Clean Plate capturado: ${cleanPlate ? 'Sí' : 'Pendiente'} | Luz manual anti-flicker: ${lockedLight ? 'Sí' : 'Pendiente'}`,
      `• Rol de la IA: ${useAiPrev ? 'Previsualización, borrado de rigs y apoyo en foley (conservando tactilidad física)' : 'Solo captura tradicional'}`,
    ].join('\n');

    return { totalPhotos: photos, score: Math.min(100, pts), outputText: summary, feedback: items };
  }, [durationSec, cadence, cleanPlate, lockedLight, useAiPrev]);

  return (
    <InteractiveLabShell
      courseCode="AU-AC-101"
      labTitle="Calculadora de Cadencia Stop Motion (On Twos) y Pipeline Híbrido"
      subtitle="Calcula cuántas fotografías físicas necesitas según duración y cadencia, protegiendo la estética artesanal frente al flicker y la sobre-interpolación IA."
      instructions="Alterna entre On twos (12 fps), On ones (24 fps) e interpolación IA para ver el impacto en realismo y carga de captura."
      pedagogicalPrinciple="Aprendizaje Experiencial de Kolb y Carga Cognitiva de Sweller"
      skillTrained="Planificación técnica de captura cuadro a cuadro y criterio de uso híbrido de IA."
      pedagogicalExplanation="Visualizar en vivo el número de fotos y el riesgo de interpolación enseña cuándo automatizar y cuándo proteger la artesanía."
      accentHex={accentHex}
      score={score}
      outputTitle="Ficha técnica de rodaje stop motion"
      outputText={outputText}
      feedbackItems={feedback}
      onReset={handleReset}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.1)] p-3.5 space-y-2 block">
          <div className="flex justify-between text-xs">
            <span className="text-[#CBD2E8]">Duración de la toma / microcorto</span>
            <span className="font-mono font-bold text-[#F59E0B]">{durationSec} s · {totalPhotos} fotos</span>
          </div>
          <input type="range" min={3} max={60} value={durationSec} onChange={(e) => setDurationSec(Number(e.target.value))} className="w-full accent-[#D97706]" />
        </label>

        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Cadencia de captura</span>
          <select value={cadence} onChange={(e) => setCadence(e.target.value as CadenceKey)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2.5 text-xs sm:text-sm text-[#F4F5FA]">
            {(Object.keys(CADENCES) as CadenceKey[]).map((k) => (
              <option key={k} value={k}>{CADENCES[k].label}</option>
            ))}
          </select>
        </label>

        <div className="md:col-span-2 flex flex-wrap gap-5 text-xs text-[#E8ECFA] pt-1">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={cleanPlate} onChange={(e) => setCleanPlate(e.target.checked)} className="accent-[#D97706]" />
            Incluir Clean Plate (set vacío para borrar rigs)
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={lockedLight} onChange={(e) => setLockedLight(e.target.checked)} className="accent-[#D97706]" />
            Bloqueo manual de exposición y luz (anti-flicker)
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={useAiPrev} onChange={(e) => setUseAiPrev(e.target.checked)} className="accent-[#D97706]" />
            Usar IA solo en previsualización, rigs y foley
          </label>
        </div>
      </div>
    </InteractiveLabShell>
  );
}
