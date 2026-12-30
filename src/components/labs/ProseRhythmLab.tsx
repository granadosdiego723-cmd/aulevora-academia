import { useMemo, useState } from 'react';
import { InteractiveLabShell, type LabFeedbackItem } from './InteractiveLabShell';

const SAMPLES = {
  cargado:
    'Es sumamente importante mencionar que actualmente los estudiantes que están leyendo frecuentemente logran comprender rápidamente textos complejos, siendo evidente que básicamente la lectura reflexiva mejora notablemente la capacidad de redactar ideas claramente.',
  limpio:
    'Leer con pausa afina el oído. Quien subraya, discute y reescribe descubre dónde sobran palabras. La claridad no nace de adornos: aparece cuando cada verbo sostiene una imagen precisa.',
};

const FILLERS = [
  'básicamente',
  'actualmente',
  'sumamente',
  'notablemente',
  'literalmente',
  'obviamente',
  'en realidad',
  'es importante mencionar',
];

export function ProseRhythmLab({ accentHex = '#A78BFA' }: { accentHex?: string }) {
  const [text, setText] = useState(SAMPLES.cargado);

  const handleReset = () => setText(SAMPLES.cargado);

  const metrics = useMemo(() => {
    const clean = text.trim();
    const words = clean ? clean.split(/\s+/).filter(Boolean) : [];
    const sentences = clean
      ? clean
          .split(/[.!?]+/)
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
    const avgWords = sentences.length ? words.length / sentences.length : 0;
    const menteMatches = words.filter((w) => /[a-záéíóúñ]{4,}mente[.,;:!?]*$/i.test(w));
    const lower = clean.toLowerCase();
    const foundFillers = FILLERS.filter((f) => lower.includes(f));
    const gerunds = words.filter((w) => /[a-záéíóúñ]+(ando|iendo)[.,;:!?]*$/i.test(w));

    let pts = 100;
    if (avgWords > 26) pts -= 25;
    else if (avgWords > 21) pts -= 10;
    pts -= Math.min(30, menteMatches.length * 8);
    pts -= Math.min(25, foundFillers.length * 8);
    pts -= Math.min(15, Math.max(0, gerunds.length - 1) * 7);
    if (words.length < 10) pts = 20;
    pts = Math.max(0, pts);

    const items: LabFeedbackItem[] = [
      avgWords >= 8 && avgWords <= 21
        ? {
            tone: 'optimal',
            title: `Cadencia ágil (${avgWords.toFixed(1)} pal./oración)`,
            explanation: 'Alternar frases cortas y medianas mejora musicalidad y retención lectora.',
          }
        : {
            tone: 'improve',
            title: `Oraciones muy largas (${avgWords.toFixed(1)} pal./oración)`,
            explanation: 'Divide periodos extensos con punto seguido para dar aire al lector y destacar ideas clave.',
          },
      menteMatches.length <= 1
        ? {
            tone: 'optimal',
            title: `Adverbios «-mente» bajo control (${menteMatches.length})`,
            explanation: 'Elegir verbos precisos tiene mayor fuerza expresiva que acumular adverbios.',
          }
        : {
            tone: 'improve',
            title: `Exceso de «-mente» (${menteMatches.length})`,
            explanation: `Detectados: ${menteMatches.slice(0, 4).join(', ')}. Sustitúyelos por verbos o imágenes concretas.`,
          },
      foundFillers.length === 0
        ? {
            tone: 'optimal',
            title: 'Sin muletillas detectadas',
            explanation: 'Prosa directa y limpia. Buen punto de partida para revisión en voz alta.',
          }
        : {
            tone: 'improve',
            title: `Muletillas halladas (${foundFillers.length})`,
            explanation: `Revisa: ${foundFillers.join(', ')}. Recortarlas aporta precisión sin perder significado.`,
          },
    ];

    const report = [
      `DIAGNÓSTICO DE ESTILO — AULEVORA AU-LR-101`,
      `Palabras: ${words.length} | Oraciones: ${sentences.length} | Media: ${avgWords.toFixed(1)} pal./oración`,
      `Adverbios "-mente": ${menteMatches.length} | Gerundios: ${gerunds.length} | Muletillas: ${foundFillers.length}`,
      `Índice de claridad y ritmo: ${pts}/100`,
    ].join('\n');

    return { words: words.length, sentences: sentences.length, avgWords, mente: menteMatches.length, gerunds: gerunds.length, score: pts, items, report };
  }, [text]);

  return (
    <InteractiveLabShell
      courseCode="AU-LR-101"
      labTitle="Analizador en Vivo de Ritmo y Concisión Editorial"
      subtitle="Evalúa al instante longitud de oraciones, adverbios «-mente», gerundios y muletillas mientras reescribes tu propio párrafo."
      instructions="Compara el ejemplo cargado contra el limpio, o pega un fragmento propio y recorta hasta superar 80/100."
      pedagogicalPrinciple="Aprendizaje Activo y Retroalimentación Inmediata"
      skillTrained="Edición estilística, economía verbal y variación rítmica en redacción creativa y académica."
      pedagogicalExplanation="Hacer visibles los vicios automáticos en vivo transforma la corrección en un hábito consciente de reescritura."
      accentHex={accentHex}
      score={metrics.score}
      outputTitle="Reporte estilístico para bitácora"
      outputText={metrics.report}
      feedbackItems={metrics.items}
      onReset={handleReset}
    >
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setText(SAMPLES.cargado)}
          className="px-3 py-1.5 rounded-lg text-xs bg-[#121933] hover:bg-[#1B254A] text-[#E8ECFA] border border-[rgba(244,245,250,0.12)] cursor-pointer"
        >
          Cargar texto recargado
        </button>
        <button
          type="button"
          onClick={() => setText(SAMPLES.limpio)}
          className="px-3 py-1.5 rounded-lg text-xs bg-[#121933] hover:bg-[#1B254A] text-[#E8ECFA] border border-[rgba(244,245,250,0.12)] cursor-pointer"
        >
          Cargar ejemplo limpio
        </button>
      </div>

      <textarea
        rows={5}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Escribe o pega aquí un párrafo para analizar..."
        className="w-full rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.14)] p-4 text-sm text-[#F4F5FA] leading-relaxed focus:outline-none focus:border-[#A78BFA]"
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Palabras', value: metrics.words },
          { label: 'Oraciones', value: metrics.sentences },
          { label: 'Pal./oración', value: metrics.avgWords.toFixed(1) },
          { label: 'Adverbios -mente', value: metrics.mente },
        ].map((k) => (
          <div key={k.label} className="rounded-xl bg-[#080D1C] border border-[rgba(244,245,250,0.08)] p-3 text-center">
            <span className="text-[11px] font-mono uppercase text-[#9BA3BE] block">{k.label}</span>
            <span className="text-lg font-display font-bold text-[#F4F5FA]">{k.value}</span>
          </div>
        ))}
      </div>
    </InteractiveLabShell>
  );
}
