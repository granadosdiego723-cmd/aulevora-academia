import { useMemo, useState } from 'react';
import { InteractiveLabShell, type LabFeedbackItem } from './InteractiveLabShell';

type TriggerKey = 'tv_news' | 'unexpected_visit' | 'family_misunderstanding';
type CutKey = 'cliffhanger' | 'comic_punchline' | 'supernatural_twist';

const TRIGGERS: Record<TriggerKey, { label: string; hookHint: string; scene2: string; scene3: string }> = {
  tv_news: {
    label: 'Noticia absurda en TV vieja',
    hookHint: 'La tele antigua interrumpe con un aviso imposible en plena cena.',
    scene2: 'El televisor tubular parpadea con «ÚLTIMA HORA: se prohíbe dejar platos sucios en la noche».',
    scene3: 'Todos se miran en silencio y voltean lentamente hacia el fregadero lleno.',
  },
  unexpected_visit: {
    label: 'Visita inesperada',
    hookHint: 'Alguien sobrenatural toca la puerta en medio de una tarea doméstica común.',
    scene2: 'Tocan la puerta de madera; entra una figura misteriosa pidiendo una taza de café.',
    scene3: 'En lugar de asustarse, el protagonista la regaña por interrumpir antes de desgranar el maíz.',
  },
  family_misunderstanding: {
    label: 'Malentendido familiar',
    hookHint: 'Un objeto cotidiano mal interpretado desata un juicio exprés en la cocina.',
    scene2: 'Aparece una bolsa escondida debajo de la mesa y nadie quiere admitir de quién es.',
    scene3: 'El escéptico lanza un comentario irónico mientras el segundo personaje suda frío.',
  },
};

const CUTS: Record<CutKey, { label: string; ending: string }> = {
  cliffhanger: {
    label: 'Cliffhanger (Parte 2)',
    ending: 'Corte justo cuando se abre la puerta / aparece el verdadero dueño. Texto: «Continuará — Parte 2».',
  },
  comic_punchline: {
    label: 'Remate cómico',
    ending: 'Silencio de 0.6 s y primer plano de reacción incrédula con réplica seca.',
  },
  supernatural_twist: {
    label: 'Giro sobrenatural',
    ending: 'El objeto o la tele responde directamente al protagonista antes de cortar a negro.',
  },
};

export function MicroNovelaLab({ accentHex = '#38BDF8' }: { accentHex?: string }) {
  const [archetype, setArchetype] = useState('Matriarca práctica de carácter fuerte (Doña Martha)');
  const [wardrobe, setWardrobe] = useState('Mandil floreado azul sobre blusa blanca lisa y rebozo gris fijo');
  const [voiceTone, setVoiceTone] = useState('Voz firme, cálida y con cadencia regional natural (Speech-to-Speech)');
  const [visualTrait, setVisualTrait] = useState('Chongo bajo canoso, arrugas expresivas naturales, sin piel plástica');
  const [location, setLocation] = useState('Cocina rústica mexicana con azulejo antiguo, foco cálido y tele vieja al fondo');
  const [trigger, setTrigger] = useState<TriggerKey>('unexpected_visit');
  const [cutType, setCutType] = useState<CutKey>('cliffhanger');
  const [hookSeconds, setHookSeconds] = useState(3);

  const handleReset = () => {
    setArchetype('Matriarca práctica de carácter fuerte (Doña Martha)');
    setWardrobe('Mandil floreado azul sobre blusa blanca lisa y rebozo gris fijo');
    setVoiceTone('Voz firme, cálida y con cadencia regional natural (Speech-to-Speech)');
    setVisualTrait('Chongo bajo canoso, arrugas expresivas naturales, sin piel plástica');
    setLocation('Cocina rústica mexicana con azulejo antiguo, foco cálido y tele vieja al fondo');
    setTrigger('unexpected_visit');
    setCutType('cliffhanger');
    setHookSeconds(3);
  };

  const { score, scenes, outputText, feedback } = useMemo(() => {
    const trig = TRIGGERS[trigger];
    const cut = CUTS[cutType];
    const hasWardrobeAnchor = wardrobe.trim().length >= 18;
    const hasLocation = location.trim().length >= 15;
    const hookOk = hookSeconds <= 3;

    const builtScenes = [
      {
        num: 1,
        label: `Gancho (0–${hookSeconds} s)`,
        shot: 'Plano Medio (PM) · Cámara fija documental',
        duration: hookSeconds,
        imgPrompt: `Fotorrealista 9:16, cámara real, luz cálida doméstica. ${archetype}. Vestuario ancla: ${wardrobe}. Rasgos: ${visualTrait}. Locación: ${location}. Expresión inicial de conflicto directo.`,
        motionPrompt: 'Sujeto: voltea hacia la puerta/cámara con gesto firme. Cámara: fija documental, ligero zoom in dramático.',
      },
      {
        num: 2,
        label: `Detonante (${hookSeconds}–15 s)`,
        shot: 'Plano General (PG) → Plano Medio',
        duration: Math.max(8, 15 - hookSeconds),
        imgPrompt: `Fotorrealista 9:16. Misma locación (${location}) y misma iluminación cálida. ${trig.scene2}`,
        motionPrompt: 'Sujeto: una sola acción natural (mirar el objeto o entrar con calma). Cámara: estática.',
      },
      {
        num: 3,
        label: 'Escalada (15–45 s)',
        shot: 'Plano-Contraplano (1 hablante por clip para Lip-Sync limpio)',
        duration: 30,
        imgPrompt: `Fotorrealista 9:16. ${archetype} con idéntico vestuario (${wardrobe}). Rasgos idénticos: ${visualTrait}. ${trig.scene3}`,
        motionPrompt: 'Sujeto: señala brevemente o arquea la ceja al hablar (1 gesto). Cámara: plano-contraplano limpio.',
      },
      {
        num: 4,
        label: `Cierre · ${cut.label} (45–60 s)`,
        shot: 'Primer Plano (PP) de reacción',
        duration: 15,
        imgPrompt: `Fotorrealista 9:16 primer plano. ${archetype} (${wardrobe}, ${visualTrait}). Luz y fondo consistentes. ${cut.ending}`,
        motionPrompt: 'Sujeto: silencio de 0.6 s y micro-expresión de asombro/burla. Cámara: zoom in lento para remate.',
      },
    ];

    let pts = 0;
    const items: LabFeedbackItem[] = [];

    if (hookOk) {
      pts += 35;
      items.push({
        tone: 'optimal',
        title: `Gancho dentro de regla (${hookSeconds} s)`,
        explanation: 'Presentar premisa y conflicto en ≤ 3 s evita el abandono inicial antes de que arranque la historia.',
      });
    } else {
      pts += 10;
      items.push({
        tone: 'improve',
        title: `Gancho demasiado lento (${hookSeconds} s)`,
        explanation: 'Supera los 3 segundos recomendados. Recorta saludos o planos vacíos para entrar directo al conflicto.',
      });
    }

    if (hasWardrobeAnchor && hasLocation) {
      pts += 40;
      items.push({
        tone: 'optimal',
        title: 'Consistencia visual blindada',
        explanation: 'El vestuario ancla y la locación fija se repiten automáticamente en las 4 escenas para evitar cambios de ropa o cara.',
      });
    } else {
      pts += 14;
      items.push({
        tone: 'improve',
        title: 'Falta detalle de vestuario o locación',
        explanation: 'Especifica prenda exacta, color y tipo de luz (mín. 18 caracteres) para que los generadores no inventen cambios.',
      });
    }

    pts += 25;
    items.push({
      tone: 'optimal',
      title: `Plano-contraplano y voz listos`,
      explanation: `Escena 3 separa hablantes para lip-sync limpio. Dirección vocal: ${voiceTone.split('(')[0].trim()}.`,
    });

    const fullText = [
      `=== BIBLIA DE PERSONAJE ANCLA (PROMPT BASE) ===`,
      `Arquetipo: ${archetype}`,
      `Vestuario ancla: ${wardrobe}`,
      `Rasgos visuales: ${visualTrait}`,
      `Voz / Dirección: ${voiceTone}`,
      `Locación fija: ${location}`,
      ``,
      `=== ESTRUCTURA DEL EPISODIO (4 ESCENAS · ${builtScenes.reduce((a, b) => a + b.duration, 0)} s) ===`,
      `Disparador: ${trig.label} | Corte: ${cut.label}`,
      ...builtScenes.map(
        (s) =>
          `\n[Escena ${s.num} — ${s.label} | ${s.duration} s]\nPlano: ${s.shot}\nImagen: ${s.imgPrompt}\nMovimiento: ${s.motionPrompt}`
      ),
      ``,
      `NOTA TRANSPARENCIA 2026: Activa etiqueta «Contenido generado por IA» en TikTok/Reels (C2PA) y mezcla voz a -14 LUFS / -1.0 dBTP.`,
    ].join('\n');

    return { score: Math.min(100, pts), scenes: builtScenes, outputText: fullText, feedback: items };
  }, [archetype, wardrobe, voiceTone, visualTrait, location, trigger, cutType, hookSeconds]);

  return (
    <InteractiveLabShell
      courseCode="AU-NV-101"
      labTitle="Estudio de Biblia de Serie y Constructor de Escenas Episódicas"
      subtitle="Configura tu personaje ancla, elige disparador y tipo de corte para armar en vivo las 4 escenas consistentes de un capítulo vertical listo para producir."
      instructions="Ajusta vestuario ancla, duración del gancho y disparador para comprobar la retroalimentación automática de consistencia y retención."
      pedagogicalPrinciple="Andamiaje Cognitivo (Vygotsky) y Teoría de la Carga Cognitiva (Sweller)"
      skillTrained="Diseño de continuidad visual, estructura episódica de 4 tiempos y dirección de movimiento antes de gastar créditos."
      pedagogicalExplanation="En lugar de enfrentar al alumno a una hoja en blanco con decenas de parámetros técnicos, el constructor divide la producción en bloques estructurados con retroalimentación inmediata."
      accentHex={accentHex}
      score={score}
      outputTitle="Ficha de Consistencia + Guion Técnico de 4 Escenas"
      outputText={outputText}
      feedbackItems={feedback}
      onReset={handleReset}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Arquetipo del personaje ancla</span>
          <input type="text" value={archetype} onChange={(e) => setArchetype(e.target.value)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]" />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Vestuario ancla (fijo entre episodios)</span>
          <input type="text" value={wardrobe} onChange={(e) => setWardrobe(e.target.value)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]" />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Rasgo visual realista (evita aspecto «plástico»)</span>
          <input type="text" value={visualTrait} onChange={(e) => setVisualTrait(e.target.value)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]" />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Tono de voz y técnica</span>
          <input type="text" value={voiceTone} onChange={(e) => setVoiceTone(e.target.value)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]" />
        </label>
        <label className="space-y-1.5 block md:col-span-2">
          <span className="text-xs font-medium text-[#CBD2E8]">Locación fija (1–2 escenarios reconocibles)</span>
          <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]" />
        </label>

        <div className="space-y-1.5">
          <span className="text-xs font-medium text-[#CBD2E8] block">Disparador de capítulo</span>
          <div className="grid grid-cols-1 gap-1.5">
            {(Object.keys(TRIGGERS) as TriggerKey[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setTrigger(k)}
                className={`text-left px-3 py-2 rounded-lg text-xs border cursor-pointer ${
                  trigger === k
                    ? 'bg-[#0284C7]/25 border-[#38BDF8] text-[#F4F5FA]'
                    : 'bg-[#0D1429] border-[rgba(244,245,250,0.1)] text-[#CBD2E8]'
                }`}
              >
                {TRIGGERS[k].label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-[#CBD2E8] block">Tipo de corte</span>
            <div className="grid grid-cols-1 gap-1.5">
              {(Object.keys(CUTS) as CutKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setCutType(k)}
                  className={`text-left px-3 py-2 rounded-lg text-xs border cursor-pointer ${
                    cutType === k
                      ? 'bg-[#0284C7]/25 border-[#38BDF8] text-[#F4F5FA]'
                      : 'bg-[#0D1429] border-[rgba(244,245,250,0.1)] text-[#CBD2E8]'
                  }`}
                >
                  {CUTS[k].label}
                </button>
              ))}
            </div>
          </div>

          <label className="rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.1)] p-3 space-y-1.5 block">
            <div className="flex justify-between text-xs">
              <span className="text-[#CBD2E8]">Duración del gancho (meta ≤ 3 s)</span>
              <span className={`font-mono font-bold ${hookSeconds <= 3 ? 'text-emerald-300' : 'text-amber-300'}`}>
                {hookSeconds} s
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={8}
              value={hookSeconds}
              onChange={(e) => setHookSeconds(Number(e.target.value))}
              className="w-full accent-[#38BDF8]"
            />
          </label>
        </div>
      </div>

      {/* Live 4-scene board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {scenes.map((s) => (
          <div
            key={s.num}
            className="rounded-xl bg-[#080D1C] border border-[rgba(244,245,250,0.1)] p-3.5 space-y-1.5"
          >
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-[#38BDF8]">Escena {s.num} · {s.label}</span>
              <span className="text-[#9BA3BE]">{s.duration} s</span>
            </div>
            <p className="text-xs font-semibold text-[#F4F5FA]">{s.shot}</p>
            <p className="text-[11px] text-[#CBD2E8] leading-relaxed line-clamp-3">{s.imgPrompt}</p>
          </div>
        ))}
      </div>
    </InteractiveLabShell>
  );
}
