import { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { InteractiveLabShell, type LabFeedbackItem } from './InteractiveLabShell';

interface ShotRow {
  id: number;
  shotType: string;
  visual: string;
  audio: string;
  seconds: number;
}

const SHOT_TYPES = [
  'Plano General (PG)',
  'Plano Medio (PM)',
  'Primer Plano (PP)',
  'Plano Detalle (PD)',
  'Plano de Reacción',
];

const INITIAL_SHOTS: ShotRow[] = [
  {
    id: 1,
    shotType: 'Primer Plano (PP)',
    visual: 'Sujeto junto a ventana con luz lateral, gesto de curiosidad.',
    audio: 'Gancho: «¿Tu video suena vacío aunque se vea nítido?»',
    seconds: 4,
  },
  {
    id: 2,
    shotType: 'Plano Detalle (PD)',
    visual: 'Manos acercando el micrófono de solapa y ajuste de encuadre.',
    audio: 'Voz en off + SFX suave de clic.',
    seconds: 5,
  },
  {
    id: 3,
    shotType: 'Plano Medio (PM)',
    visual: 'Demostración rápida comparando antes y después con luz natural.',
    audio: '«El audio limpio sostiene la atención más que la cámara cara.»',
    seconds: 6,
  },
];

export function VideoScriptLab({ accentHex = '#38BDF8' }: { accentHex?: string }) {
  const [shots, setShots] = useState<ShotRow[]>(INITIAL_SHOTS);

  const handleReset = () => setShots(INITIAL_SHOTS);

  const updateShot = (id: number, patch: Partial<ShotRow>) => {
    setShots((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const addShot = () => {
    if (shots.length >= 10) return;
    setShots((prev) => [
      ...prev,
      {
        id: Date.now(),
        shotType: 'Plano Medio (PM)',
        visual: '',
        audio: '',
        seconds: 4,
      },
    ]);
  };

  const removeShot = (id: number) => {
    if (shots.length <= 1) return;
    setShots((prev) => prev.filter((s) => s.id !== id));
  };

  const { totalSeconds, avgSeconds, variety, outputText, score, feedback } = useMemo(() => {
    const total = shots.reduce((acc, s) => acc + Math.max(1, s.seconds), 0);
    const avg = shots.length ? total / shots.length : 0;
    const uniqueTypes = new Set(shots.map((s) => s.shotType)).size;
    const hasConsecutiveRepeat = shots.some(
      (s, i) => i > 0 && s.shotType === shots[i - 1].shotType
    );

    let pts = 0;
    const items: LabFeedbackItem[] = [];

    if (avg >= 2.5 && avg <= 6) {
      pts += 35;
      items.push({
        tone: 'optimal',
        title: `Ritmo dinámico (${avg.toFixed(1)} s/plano)`,
        explanation: 'Cortes entre 2.5 y 6 segundos mantienen atención natural sin fatigar la vista.',
      });
    } else if (avg < 2.5) {
      pts += 18;
      items.push({
        tone: 'good',
        title: `Ritmo frenético (${avg.toFixed(1)} s/plano)`,
        explanation: 'Si explicas un concepto, deja al menos 3–4 s para que el espectador procese imagen y voz.',
      });
    } else {
      pts += 14;
      items.push({
        tone: 'improve',
        title: `Planos demasiado largos (${avg.toFixed(1)} s/plano)`,
        explanation: 'En video digital conviene intercalar planos detalle o de reacción para renovar el interés.',
      });
    }

    if (uniqueTypes >= 3 && !hasConsecutiveRepeat) {
      pts += 35;
      items.push({
        tone: 'optimal',
        title: `Variedad visual sólida (${uniqueTypes} tipos de plano)`,
        explanation: 'Alternar escala entre cortes evita saltos bruscos y enriquece el lenguaje audiovisual.',
      });
    } else {
      pts += 16;
      items.push({
        tone: 'improve',
        title: hasConsecutiveRepeat ? 'Planos consecutivos iguales' : 'Poca variedad de encuadre',
        explanation: 'Cambia de escala (ej. PM → PD → PP) para disimular cortes y dar dinamismo.',
      });
    }

    const filledCount = shots.filter((s) => s.visual.trim() && s.audio.trim()).length;
    if (filledCount === shots.length && shots.length >= 3) {
      pts += 30;
      items.push({
        tone: 'optimal',
        title: 'Guion a dos columnas completo',
        explanation: `Total ${total} s en ${shots.length} planos listos para rodaje o edición sin improvisar.`,
      });
    } else {
      pts += 12;
      items.push({
        tone: 'improve',
        title: 'Completa imagen y audio en cada plano',
        explanation: 'Definir ambos canales evita silencios incómodos y tomas faltantes al editar.',
      });
    }

    const lines = [
      `GUION A DOS COLUMNAS — Duración total: ${total} s (${shots.length} planos · prom. ${avg.toFixed(1)} s)`,
      '='.repeat(68),
      ...shots.map(
        (s, idx) =>
          `Plano ${idx + 1} [${s.seconds} s] · ${s.shotType}\n  IMAGEN: ${s.visual || '(pendiente)'}\n  AUDIO:  ${s.audio || '(pendiente)'}`
      ),
    ];

    return {
      totalSeconds: total,
      avgSeconds: avg,
      variety: uniqueTypes,
      outputText: lines.join('\n\n'),
      score: Math.min(100, pts),
      feedback: items,
    };
  }, [shots]);

  return (
    <InteractiveLabShell
      courseCode="AU-MP-101"
      labTitle="Planificador de Guion a Dos Columnas y Ritmo"
      subtitle="Diseña la secuencia exacta de planos, duraciones, imagen y audio antes de grabar; el simulador detecta monotonía visual y exceso de duración."
      instructions="Agrega o edita planos, varía los tipos de encuadre y ajusta los segundos para sostener un promedio ideal de 2.5 a 6 s."
      pedagogicalPrinciple="Aprendizaje Activo y Teoría de la Carga Cognitiva de Sweller"
      skillTrained="Preproducción estructurada, escalado de planos y control de ritmo audiovisual."
      pedagogicalExplanation="Separar visual y audio en columnas paralelas evita saturar la memoria de trabajo durante la grabación y enseña montaje desde el papel."
      accentHex={accentHex}
      score={score}
      outputTitle="Guion a dos columnas exportable"
      outputText={outputText}
      feedbackItems={feedback}
      onReset={handleReset}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-tabular">
        <div className="flex flex-wrap gap-3 text-[#CBD2E8]">
          <span>Planos: <strong className="text-[#F4F5FA]">{shots.length}</strong></span>
          <span>Total: <strong className="text-[#38BDF8]">{totalSeconds} s</strong></span>
          <span>Promedio: <strong className="text-[#F4F5FA]">{avgSeconds.toFixed(1)} s</strong></span>
          <span>Escalas distintas: <strong className="text-[#F4F5FA]">{variety}</strong></span>
        </div>
        <button
          type="button"
          onClick={addShot}
          disabled={shots.length >= 10}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#162140] hover:bg-[#1E2E58] text-[#F4F5FA] border border-[rgba(244,245,250,0.14)] cursor-pointer disabled:opacity-40"
        >
          <Plus className="w-3.5 h-3.5" />
          Añadir plano
        </button>
      </div>

      <div className="space-y-3">
        {shots.map((s, idx) => (
          <div
            key={s.id}
            className="rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.1)] p-3.5 grid grid-cols-1 md:grid-cols-12 gap-3 items-start"
          >
            <div className="md:col-span-3 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#9BA3BE]">
                <span>Plano {idx + 1}</span>
                <button
                  type="button"
                  onClick={() => removeShot(s.id)}
                  disabled={shots.length <= 1}
                  aria-label={`Eliminar plano ${idx + 1}`}
                  className="text-[#9BA3BE] hover:text-rose-400 cursor-pointer disabled:opacity-30"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <select
                value={s.shotType}
                onChange={(e) => updateShot(s.id, { shotType: e.target.value })}
                className="w-full rounded-lg bg-[#080D1C] border border-[rgba(244,245,250,0.12)] px-2.5 py-2 text-xs text-[#F4F5FA]"
              >
                {SHOT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <label className="flex items-center justify-between gap-2 text-[11px] text-[#CBD2E8] pt-1">
                <span>Duración:</span>
                <input
                  type="number"
                  min={1}
                  max={25}
                  value={s.seconds}
                  onChange={(e) => updateShot(s.id, { seconds: Math.max(1, Number(e.target.value) || 1) })}
                  className="w-16 rounded bg-[#080D1C] border border-[rgba(244,245,250,0.14)] px-2 py-1 text-right font-mono text-[#F4F5FA]"
                />
                <span>s</span>
              </label>
            </div>

            <label className="md:col-span-5 space-y-1 block">
              <span className="text-[11px] text-[#9BA3BE]">Columna IMAGEN (qué se ve)</span>
              <textarea
                rows={2}
                value={s.visual}
                onChange={(e) => updateShot(s.id, { visual: e.target.value })}
                placeholder="Describe encuadre, acción, luz..."
                className="w-full rounded-lg bg-[#080D1C] border border-[rgba(244,245,250,0.12)] px-3 py-2 text-xs text-[#F4F5FA] placeholder:text-[#7D87A8]"
              />
            </label>

            <label className="md:col-span-4 space-y-1 block">
              <span className="text-[11px] text-[#9BA3BE]">Columna AUDIO (voz, música, SFX)</span>
              <textarea
                rows={2}
                value={s.audio}
                onChange={(e) => updateShot(s.id, { audio: e.target.value })}
                placeholder="Diálogo breve, música o efecto..."
                className="w-full rounded-lg bg-[#080D1C] border border-[rgba(244,245,250,0.12)] px-3 py-2 text-xs text-[#F4F5FA] placeholder:text-[#7D87A8]"
              />
            </label>
          </div>
        ))}
      </div>
    </InteractiveLabShell>
  );
}
