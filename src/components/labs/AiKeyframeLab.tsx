import { useMemo, useState } from 'react';
import { InteractiveLabShell, type LabFeedbackItem } from './InteractiveLabShell';

const CAMERA_MOVES = [
  'Cámara estática (máxima estabilidad)',
  'Acercamiento lento (slow push-in)',
  'Desplazamiento lateral suave (slow pan)',
  'Órbita de 360° con zoom rápido (riesgo alto)',
];

const LIGHTING_OPTIONS = [
  'Luz natural lateral cálida de ventana',
  'Iluminación nocturna azul fría con lámpara de mesa ámbar',
  'Luz suave difusa de estudio (sin sombras duras)',
];

export function AiKeyframeLab({ accentHex = '#22D3EE' }: { accentHex?: string }) {
  const [subject, setSubject] = useState('Mujer joven de 26 años, cabello negro recogido en coleta baja, lentes de armazón fino');
  const [wardrobe, setWardrobe] = useState('Chamarra azul marino sólida sin texto ni logotipos');
  const [style, setStyle] = useState('Estilo cinematográfico realista con grano fino y textura natural');
  const [setting, setSetting] = useState('Cafetería tranquila frente a ventana lluviosa al atardecer');
  const [lighting, setLighting] = useState(LIGHTING_OPTIONS[0]);
  const [aspect, setAspect] = useState<'9:16' | '16:9'>('9:16');
  const [cameraMove, setCameraMove] = useState(CAMERA_MOVES[1]);
  const [action, setAction] = useState('Levanta lentamente una taza de cerámica humeante y mira por la ventana');

  const handleReset = () => {
    setSubject('Mujer joven de 26 años, cabello negro recogido en coleta baja, lentes de armazón fino');
    setWardrobe('Chamarra azul marino sólida sin texto ni logotipos');
    setStyle('Estilo cinematográfico realista con grano fino y textura natural');
    setSetting('Cafetería tranquila frente a ventana lluviosa al atardecer');
    setLighting(LIGHTING_OPTIONS[0]);
    setAspect('9:16');
    setCameraMove(CAMERA_MOVES[1]);
    setAction('Levanta lentamente una taza de cerámica humeante y mira por la ventana');
  };

  const { score, outputText, feedback } = useMemo(() => {
    const actionWords = action.trim().split(/\s+/).filter(Boolean).length;
    const isRiskyMove = cameraMove.includes('360°');
    const hasSolidWardrobe = /s[oó]lid|sin texto|sin logotipos/i.test(wardrobe);

    let pts = 0;
    const items: LabFeedbackItem[] = [];

    if (subject.trim().length >= 25 && hasSolidWardrobe) {
      pts += 35;
      items.push({
        tone: 'optimal',
        title: 'Bloque Fijo consistente',
        explanation: 'Rasgos estables y vestuario liso sin texto reducen deformaciones y cambios de ropa entre planos.',
      });
    } else {
      pts += 16;
      items.push({
        tone: 'improve',
        title: 'Vestuario o rasgos ambiguos',
        explanation: 'Especifica edad aproximada, peinado, color sólido y ausencia de logotipos para anclar continuidad.',
      });
    }

    if (!isRiskyMove && actionWords <= 18) {
      pts += 35;
      items.push({
        tone: 'optimal',
        title: 'Movimiento único controlado',
        explanation: 'Combinar una sola acción sutil con cámara estable maximiza fidelidad en modelos Image-to-Video.',
      });
    } else {
      pts += 12;
      items.push({
        tone: 'improve',
        title: isRiskyMove ? 'Movimiento de cámara agresivo' : 'Demasiadas acciones simultáneas',
        explanation: 'Órbitas rápidas o acciones largas provocan parpadeo temporal y deformación facial. Divide en 2 clips.',
      });
    }

    if (setting.trim().length >= 15 && lighting) {
      pts += 30;
      items.push({
        tone: 'good',
        title: `Iluminación y formato ${aspect} definidos`,
        explanation: 'Conservar el mismo tipo de luz y relación de aspecto sostiene el raccord visual en toda la secuencia.',
      });
    }

    const output = [
      `[KEYFRAME BASE — ${aspect} · Mantener idéntico entre planos]`,
      `Sujeto: ${subject}. Vestuario: ${wardrobe}. Escenario: ${setting}. Iluminación: ${lighting}. Estilo: ${style}.`,
      ``,
      `[PROMPT IMAGE-TO-VIDEO — 1 movimiento claro]`,
      `Acción: ${action}. Movimiento de cámara: ${cameraMove}. Conservar rostro, vestuario, iluminación y paleta del fotograma clave sin añadir texto ni elementos extra.`,
    ].join('\n');

    return { score: Math.min(100, pts), outputText: output, feedback: items };
  }, [subject, wardrobe, style, setting, lighting, aspect, cameraMove, action]);

  return (
    <InteractiveLabShell
      courseCode="AU-AV-101"
      labTitle="Ensamblador de Keyframe y Continuidad Visual"
      subtitle="Separa el bloque fijo de tu fotograma clave del movimiento único Image-to-Video para reducir parpadeo temporal y deriva de personaje."
      instructions="Prueba cambiar a «Órbita de 360°» o quitar «sin texto» del vestuario para ver qué riesgos detecta el laboratorio."
      pedagogicalPrinciple="Carga Cognitiva de Sweller y Práctica Deliberada de Ericsson"
      skillTrained="Dirección de continuidad visual (raccord) y control de movimiento en video generativo."
      pedagogicalExplanation="Aislar constantes (keyframe) de variables (movimiento único) reduce errores técnicos y automatiza criterios profesionales de control de calidad."
      accentHex={accentHex}
      score={score}
      outputTitle="Prompts duales: Keyframe + Image-to-Video"
      outputText={outputText}
      feedbackItems={feedback}
      onReset={handleReset}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="space-y-1.5 block md:col-span-2">
          <span className="text-xs font-medium text-[#CBD2E8]">Sujeto (biblia visual fija)</span>
          <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]" />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Vestuario sólido</span>
          <input type="text" value={wardrobe} onChange={(e) => setWardrobe(e.target.value)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]" />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Relación de aspecto</span>
          <div className="flex gap-2">
            {(['9:16', '16:9'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setAspect(r)}
                className={`flex-1 py-2 rounded-lg text-xs font-mono cursor-pointer border ${
                  aspect === r
                    ? 'bg-[#0891B2]/30 border-[#22D3EE] text-[#F4F5FA]'
                    : 'bg-[#0D1429] border-[rgba(244,245,250,0.12)] text-[#CBD2E8]'
                }`}
              >
                {r === '9:16' ? '9:16 Vertical' : '16:9 Horizontal'}
              </button>
            ))}
          </div>
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Escenario</span>
          <input type="text" value={setting} onChange={(e) => setSetting(e.target.value)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]" />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Iluminación</span>
          <select value={lighting} onChange={(e) => setLighting(e.target.value)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]">
            {LIGHTING_OPTIONS.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Estilo artístico</span>
          <input type="text" value={style} onChange={(e) => setStyle(e.target.value)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]" />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Movimiento de cámara</span>
          <select value={cameraMove} onChange={(e) => setCameraMove(e.target.value)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]">
            {CAMERA_MOVES.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </label>
        <label className="space-y-1.5 block md:col-span-2">
          <span className="text-xs font-medium text-[#CBD2E8]">Acción breve del plano (1 solo gesto)</span>
          <input type="text" value={action} onChange={(e) => setAction(e.target.value)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]" />
        </label>
      </div>
    </InteractiveLabShell>
  );
}
