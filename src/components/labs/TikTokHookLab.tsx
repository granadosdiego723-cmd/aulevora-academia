import { useMemo, useState } from 'react';
import { InteractiveLabShell, type LabFeedbackItem } from './InteractiveLabShell';

type Trigger = 'curiosity' | 'error' | 'contrast' | 'story';

const TRIGGERS: Record<Trigger, { label: string; template: (topic: string) => string }> = {
  curiosity: {
    label: 'Curiosidad abierta',
    template: (t) => `Casi nadie te explica este detalle de ${t} hasta que ya perdiste tiempo.`,
  },
  error: {
    label: 'Error frecuente',
    template: (t) => `Deja de hacer esto con ${t}: por eso tus resultados no avanzan.`,
  },
  contrast: {
    label: 'Contraste inmediato',
    template: (t) => `Antes vs. ahora: el único ajuste que cambia ${t} en 15 segundos.`,
  },
  story: {
    label: 'Micro-historia',
    template: (t) => `Pensé que ${t} era imposible sin equipo caro… hasta que probé esto.`,
  },
};

export function TikTokHookLab({ accentHex = '#FB7185' }: { accentHex?: string }) {
  const [topic, setTopic] = useState('ahorrar con tu primer sueldo');
  const [trigger, setTrigger] = useState<Trigger>('error');
  const [customHook, setCustomHook] = useState(TRIGGERS.error.template('ahorrar con tu primer sueldo'));
  const [duration, setDuration] = useState(42);
  const [silentReady, setSilentReady] = useState(true);
  const [aiLabelChecked, setAiLabelChecked] = useState(true);

  const applyTemplate = (next: Trigger) => {
    setTrigger(next);
    setCustomHook(TRIGGERS[next].template(topic));
  };

  const handleReset = () => {
    const t = 'ahorrar con tu primer sueldo';
    setTopic(t);
    setTrigger('error');
    setCustomHook(TRIGGERS.error.template(t));
    setDuration(42);
    setSilentReady(true);
    setAiLabelChecked(true);
  };

  const { wordCount, wps, score, outputText, feedback } = useMemo(() => {
    const words = customHook.trim().split(/\s+/).filter(Boolean).length;
    const rate = words / 3; // first 3 seconds!

    let pts = 0;
    const items: LabFeedbackItem[] = [];

    if (words >= 6 && words <= 14) {
      pts += 40;
      items.push({
        tone: 'optimal',
        title: `Longitud ideal de gancho (${words} palabras · ${rate.toFixed(1)} pal/s)`,
        explanation: 'Cabe cómodamente en los primeros 3 segundos sin apresurar la locución ni tapar el rostro.',
      });
    } else if (words < 6) {
      pts += 22;
      items.push({
        tone: 'good',
        title: `Gancho muy breve (${words} palabras)`,
        explanation: 'Puede funcionar si el apoyo visual cuenta la promesa; confirma que se entienda el beneficio.',
      });
    } else {
      pts += 14;
      items.push({
        tone: 'improve',
        title: `Sobrecarga en 0–3 s (${words} palabras)`,
        explanation: 'Recorta a 8–13 palabras. Los saludos largos («Hola, hoy les vengo a…») disparan el abandono.',
      });
    }

    if (silentReady) {
      pts += 30;
      items.push({
        tone: 'optimal',
        title: 'Comprensible en silencio',
        explanation: 'Incluir texto clave en zona segura retiene a quienes ven videos en transporte o sin audio.',
      });
    } else {
      pts += 10;
      items.push({
        tone: 'improve',
        title: 'Vulnerable sin audio',
        explanation: 'Añade un titular breve de alto contraste dentro de la zona central 9:16.',
      });
    }

    if (aiLabelChecked) {
      pts += 30;
      items.push({
        tone: 'optimal',
        title: 'Transparencia de IA prevista',
        explanation: 'Activar la etiqueta «AI-generated content» cuando uses contenido sintético realista protege tu cuenta.',
      });
    } else {
      pts += 12;
      items.push({
        tone: 'good',
        title: 'Revisa etiquetado C2PA / TikTok',
        explanation: 'Si incluyes rostros, voces o escenas realistas con IA, recuerda divulgarlo antes de publicar.',
      });
    }

    const variants = (Object.keys(TRIGGERS) as Trigger[])
      .map((k) => `• ${TRIGGERS[k].label}: ${TRIGGERS[k].template(topic)}`)
      .join('\n');

    const output = [
      `GANCHO PRINCIPAL (0–3 s · ${words} palabras · video de ${duration} s):`,
      `"${customHook}"`,
      ``,
      `ALTERNATIVAS PARA PRUEBA A/B:`,
      variants,
      ``,
      `CHECKLIST: Texto legible sin audio = ${silentReady ? 'Sí' : 'Pendiente'} | Etiqueta IA verificada = ${aiLabelChecked ? 'Sí' : 'Revisar'}`,
    ].join('\n');

    return { wordCount: words, wps: rate, score: Math.min(100, pts), outputText: output, feedback: items };
  }, [topic, customHook, duration, silentReady, aiLabelChecked]);

  return (
    <InteractiveLabShell
      courseCode="AU-TK-101"
      labTitle="Laboratorio de Ganchos (0–3 s) y Retención Vertical"
      subtitle="Calibra la densidad de palabras en los primeros tres segundos, prueba cuatro detonantes psicológicos y valida transparencia de IA."
      instructions="Escribe tu tema, elige un detonante, edita el gancho y mantén entre 6 y 14 palabras para lectura inmediata."
      pedagogicalPrinciple="Práctica Deliberada de Ericsson y Retroalimentación Inmediata"
      skillTrained="Síntesis persuasiva de apertura y diseño ético orientado al consumo móvil vertical."
      pedagogicalExplanation="Repetir micro-variaciones con métricas claras (palabras/segundo y comprensión sin audio) acelera la mejora del arranque."
      accentHex={accentHex}
      score={score}
      outputTitle="Gancho validado + variantes A/B"
      outputText={outputText}
      feedbackItems={feedback}
      onReset={handleReset}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Tema central del video</span>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]"
          />
        </label>
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-[#CBD2E8] block">Detonante psicológico</span>
          <div className="grid grid-cols-2 gap-1.5">
            {(Object.keys(TRIGGERS) as Trigger[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => applyTemplate(k)}
                className={`px-2.5 py-1.5 rounded-lg text-xs cursor-pointer border ${
                  trigger === k
                    ? 'bg-[#E11D48]/25 border-[#FB7185] text-[#F4F5FA]'
                    : 'bg-[#0D1429] border-[rgba(244,245,250,0.12)] text-[#CBD2E8]'
                }`}
              >
                {TRIGGERS[k].label}
              </button>
            ))}
          </div>
        </div>
        <label className="space-y-1.5 block md:col-span-2">
          <div className="flex justify-between text-xs">
            <span className="text-[#CBD2E8]">Tu frase de apertura (primeros 3 segundos)</span>
            <span className="font-mono text-[#9BA3BE]">{wordCount} palabras · {wps.toFixed(1)} pal/s</span>
          </div>
          <textarea
            rows={2}
            value={customHook}
            onChange={(e) => setCustomHook(e.target.value)}
            className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]"
          />
        </label>
        <label className="rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.1)] p-3 space-y-1.5 block">
          <div className="flex justify-between text-xs">
            <span className="text-[#CBD2E8]">Duración objetivo</span>
            <span className="font-mono font-bold text-[#FB7185]">{duration} s</span>
          </div>
          <input type="range" min={15} max={90} value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="w-full accent-[#FB7185]" />
        </label>
        <div className="rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.1)] p-3 space-y-2 text-xs text-[#E8ECFA]">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={silentReady} onChange={(e) => setSilentReady(e.target.checked)} className="accent-[#FB7185]" />
            Titular en zona segura legible sin audio
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={aiLabelChecked} onChange={(e) => setAiLabelChecked(e.target.checked)} className="accent-[#FB7185]" />
            Aplicar etiqueta IA cuando corresponda (TikTok/C2PA)
          </label>
        </div>
      </div>
    </InteractiveLabShell>
  );
}
