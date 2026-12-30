import { useMemo, useState } from 'react';
import { InteractiveLabShell, type LabFeedbackItem } from './InteractiveLabShell';

const POV_OPTIONS = [
  'Primera persona íntima («yo»)',
  'Tercera persona limitada (cercana al protagonista)',
  'Tercera persona omnisciente selectiva',
];

const ENDING_OPTIONS = [
  'Desastre (fracasa y complica la trama)',
  'Éxito con costo («sí, pero…»)',
  'Revelación inesperada que cambia la meta',
];

export function NovelSceneLab({ accentHex = '#C084FC' }: { accentHex?: string }) {
  const [protagonist, setProtagonist] = useState('Elena, restauradora de libros antiguos');
  const [goal, setGoal] = useState('Recuperar el cuaderno cifrado antes de que cierre el archivo municipal');
  const [obstacle, setObstacle] = useState('El archivista sospecha que ella alteró el catálogo el mes pasado');
  const [subtext, setSubtext] = useState('Mientras hablan de humedad y papel, ambos encubren una culpa familiar');
  const [pov, setPov] = useState(POV_OPTIONS[1]);
  const [ending, setEnding] = useState(ENDING_OPTIONS[1]);
  const [tension, setTension] = useState(7);

  const handleReset = () => {
    setProtagonist('Elena, restauradora de libros antiguos');
    setGoal('Recuperar el cuaderno cifrado antes de que cierre el archivo municipal');
    setObstacle('El archivista sospecha que ella alteró el catálogo el mes pasado');
    setSubtext('Mientras hablan de humedad y papel, ambos encubren una culpa familiar');
    setPov(POV_OPTIONS[1]);
    setEnding(ENDING_OPTIONS[1]);
    setTension(7);
  };

  const { score, outputText, feedback } = useMemo(() => {
    let pts = 0;
    const items: LabFeedbackItem[] = [];

    if (goal.trim().length >= 20 && obstacle.trim().length >= 20) {
      pts += 45;
      items.push({
        tone: 'optimal',
        title: 'Motor dramático claro (Meta vs. Obstáculo)',
        explanation: 'Toda escena memorable enfrenta un deseo concreto con una fuerza opuesta que impide obtenerlo fácil.',
      });
    } else {
      pts += 15;
      items.push({
        tone: 'improve',
        title: 'Conflicto débil o incompleto',
        explanation: 'Asegúrate de precisar qué quiere el personaje hoy y quién o qué se lo bloquea en esta misma escena.',
      });
    }

    if (subtext.trim().length >= 18) {
      pts += 30;
      items.push({
        tone: 'optimal',
        title: 'Subtexto narrativo presente',
        explanation: 'Decir una cosa mientras se siente otra evita diálogos expositivos y da profundidad literaria.',
      });
    } else {
      pts += 10;
      items.push({
        tone: 'good',
        title: 'Escena muy literal',
        explanation: 'Añade un silencio, objeto simbólico o tensión oculta debajo del diálogo superficial.',
      });
    }

    if (tension >= 5 && tension <= 9) {
      pts += 25;
      items.push({
        tone: 'optimal',
        title: `Tensión calibrada (${tension}/10)`,
        explanation: 'Equilibra ritmo y respiro emocional para sostener al lector sin agotar el clímax antes de tiempo.',
      });
    } else {
      pts += 12;
      items.push({
        tone: 'good',
        title: tension < 5 ? 'Tensión baja (riesgo de valle)' : 'Tensión máxima sostenida',
        explanation: tension < 5 ? 'Sube las consecuencias de fallar.' : 'Reserva el 10/10 para giros decisivos o clímax.',
      });
    }

    const blueprint = [
      `FICHA DE ESCENA NARRATIVA — AULEVORA AU-WR-101`,
      `• Personaje foco: ${protagonist || '(por definir)'}`,
      `• Punto de vista (POV): ${pov}`,
      `• Meta inmediata: ${goal || '(por definir)'}`,
      `• Obstáculo activo: ${obstacle || '(por definir)'}`,
      `• Subtexto / capa oculta: ${subtext || '(por definir)'}`,
      `• Nivel de tensión: ${tension}/10 | Cierre: ${ending}`,
      ``,
      `PROMPT EDITORIAL DE APOYO (sin reemplazar tu voz autoral):`,
      `Propón 3 posibles beats de acción física y silencios que muestren la tensión entre "${protagonist}" y su obstáculo ("${obstacle}") usando ${pov.toLowerCase()}, terminando en "${ending.toLowerCase()}". No redactes la escena completa: entrega solo estímulos sensoriales y preguntas para que yo la escriba.`,
    ].join('\n');

    return { score: Math.min(100, pts), outputText: blueprint, feedback: items };
  }, [protagonist, goal, obstacle, subtext, pov, ending, tension]);

  return (
    <InteractiveLabShell
      courseCode="AU-WR-101"
      labTitle="Constructor de Escena Narrativa y Subtexto"
      subtitle="Estructura el corazón dramático de una escena (meta, obstáculo, subtexto y cierre) y genera una guía editorial con IA que respeta tu voz autoral."
      instructions="Completa deseo, obstáculo y subtexto; calibra la tensión para ver cómo evoluciona la fuerza narrativa."
      pedagogicalPrinciple="Andamiaje de Vygotsky y Teoría Cognitivo-Social de Bandura"
      skillTrained="Arquitectura de escena, punto de vista consistente y uso de IA como sparring creativo."
      pedagogicalExplanation="En lugar de delegar la escritura a un algoritmo, el alumno modela la estructura autoral clásica y usa la IA solo para destrabar ideas."
      accentHex={accentHex}
      score={score}
      outputTitle="Ficha de escena y prompt editorial"
      outputText={outputText}
      feedbackItems={feedback}
      onReset={handleReset}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Protagonista o personaje foco</span>
          <input
            type="text"
            value={protagonist}
            onChange={(e) => setProtagonist(e.target.value)}
            className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]"
          />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Punto de vista (POV)</span>
          <select
            value={pov}
            onChange={(e) => setPov(e.target.value)}
            className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]"
          >
            {POV_OPTIONS.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Meta inmediata de la escena</span>
          <textarea
            rows={2}
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]"
          />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Obstáculo o conflicto activo</span>
          <textarea
            rows={2}
            value={obstacle}
            onChange={(e) => setObstacle(e.target.value)}
            className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]"
          />
        </label>
        <label className="space-y-1.5 block md:col-span-2">
          <span className="text-xs font-medium text-[#CBD2E8]">Subtexto (lo que NO se dice directamente)</span>
          <input
            type="text"
            value={subtext}
            onChange={(e) => setSubtext(e.target.value)}
            className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]"
          />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Tipo de cierre (turno de escena)</span>
          <select
            value={ending}
            onChange={(e) => setEnding(e.target.value)}
            className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]"
          >
            {ENDING_OPTIONS.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className="rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.1)] p-3 space-y-1.5 block">
          <div className="flex justify-between text-xs">
            <span className="text-[#CBD2E8]">Tensión emocional</span>
            <span className="font-mono font-bold text-[#C084FC]">{tension}/10</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={tension}
            onChange={(e) => setTension(Number(e.target.value))}
            className="w-full accent-[#C084FC]"
          />
        </label>
      </div>
    </InteractiveLabShell>
  );
}
