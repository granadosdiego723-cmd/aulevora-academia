import { useMemo, useState } from 'react';
import { InteractiveLabShell, type LabFeedbackItem } from './InteractiveLabShell';

const CAST = [
  { name: 'Fresa Valeria', look: 'fresa roja brillante antropomórfica, corona verde despeinada, ojos expresivos', flaw: 'dramática e impulsiva', tag: '«¡Ay, no inventes!»' },
  { name: 'Aguacate Beto', look: 'aguacate verde mate con hueso visible y chaleco pequeño azul marino', flaw: 'prudente y realista', tag: '«A ver, con calma…»' },
  { name: 'Limón Doña Inés', look: 'limón amarillo rugoso con lentes redondos pequeños y mirada escéptica', flaw: 'sarcástica y observadora', tag: '«Yo solo digo lo que veo.»' },
];

const TAGS = ['[whispers]', '[sighs]', '[sarcastic]', '[excited]', '[laughs]', '[gasps]'];

export function AnimatedSeriesLab({ accentHex = '#F97316' }: { accentHex?: string }) {
  const [idx, setIdx] = useState(0);
  const [audioTag, setAudioTag] = useState('[gasps]');
  const [line, setLine] = useState('¿Desde cuándo el mango dejó su llave junto a los yogures?');
  const [singleGesture, setSingleGesture] = useState(true);
  const [c2paReady, setC2paReady] = useState(true);

  const char = CAST[idx];

  const handleReset = () => {
    setIdx(0);
    setAudioTag('[gasps]');
    setLine('¿Desde cuándo el mango dejó su llave junto a los yogures?');
    setSingleGesture(true);
    setC2paReady(true);
  };

  const { score, outputText, feedback } = useMemo(() => {
    const words = line.trim().split(/\s+/).filter(Boolean).length;
    const pts = (singleGesture ? 35 : 12) + (words >= 4 && words <= 14 ? 35 : 16) + (c2paReady ? 30 : 12);
    const items: LabFeedbackItem[] = [
      singleGesture
        ? { tone: 'optimal', title: 'Regla de un solo gesto activa', explanation: 'Evita deformaciones faciales al animar imagen-a-video y mejora el ritmo cómico.' }
        : { tone: 'improve', title: 'Riesgo de deriva visual', explanation: 'Pedir varias acciones juntas puede deformar ojos o silueta del personaje.' },
      words >= 4 && words <= 14
        ? { tone: 'optimal', title: `Réplica ágil (${words} palabras)`, explanation: `Perfecta para capítulos cortos verticales con ${audioTag}.` }
        : { tone: 'improve', title: 'Ajusta longitud del diálogo', explanation: 'Usa entre 4 y 14 palabras para lectura rápida y subtítulos en zona segura.' },
      c2paReady
        ? { tone: 'optimal', title: 'Etiqueta IA/C2PA y -14 LUFS previstos', explanation: 'Cumple transparencia en redes y voz clara sobre música -24 a -32 dB.' }
        : { tone: 'good', title: 'Verifica divulgación antes de publicar', explanation: 'Conserva borradores humanos y revisa el etiquetado de cada plataforma.' },
    ];
    const output = [
      `BLOQUE FIJO: @${char.name.replace(/\s+/g, '')} (${char.look}) · Defecto: ${char.flaw} · Muletilla: ${char.tag}.`,
      `BLOQUE VARIABLE: ${singleGesture ? 'Un solo gesto claro + micro-reacción.' : 'Múltiples gestos (riesgo de artefactos).'}`,
      `VOZ: ${char.name}: ${audioTag} ${line}`,
      `EXPORTACIÓN: -14 LUFS / -1.0 dBTP · 48 kHz · Etiqueta IA/C2PA: ${c2paReady ? 'Verificada' : 'Pendiente'}`,
    ].join('\n');
    return { score: pts, outputText: output, feedback: items };
  }, [char, audioTag, line, singleGesture, c2paReady]);

  return (
    <InteractiveLabShell
      courseCode="AU-SA-101"
      labTitle="Estudio de Biblia Episódica y Prompts Modulares"
      subtitle="Separa Bloque Fijo (identidad antropomórfica) de Bloque Variable con Audio Tags y checklist C2PA / -14 LUFS."
      instructions="Elige personaje, etiqueta expresiva y edita la réplica para generar un plano seriado consistente."
      pedagogicalPrinciple="Andamiaje de Vygotsky y Teoría Cognitivo-Social de Bandura"
      skillTrained="Continuidad visual y vocal entre capítulos de micro-series verticales."
      pedagogicalExplanation="Modelar la separación entre invariantes y variables entrena al alumno a dirigir episodios consistentes."
      accentHex={accentHex}
      score={score}
      outputTitle="Ficha y prompt modular del episodio"
      outputText={outputText}
      feedbackItems={feedback}
      onReset={handleReset}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {CAST.map((c, i) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setIdx(i)}
              className={`text-left rounded-xl p-3 border text-xs cursor-pointer ${
                idx === i ? 'bg-[#EA580C]/20 border-[#F97316] text-[#F4F5FA]' : 'bg-[#0D1429] border-[rgba(244,245,250,0.1)] text-[#CBD2E8]'
              }`}
            >
              <p className="font-semibold">{c.name}</p>
              <p className="text-[11px] opacity-80">{c.flaw}</p>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TAGS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setAudioTag(t)}
              className={`px-2.5 py-1 rounded font-mono text-[11px] border cursor-pointer ${
                audioTag === t ? 'bg-[#EA580C]/25 border-[#F97316] text-[#F4F5FA]' : 'bg-[#0D1429] border-[rgba(244,245,250,0.12)] text-[#CBD2E8]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={line}
          onChange={(e) => setLine(e.target.value)}
          className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-sm text-[#F4F5FA]"
        />
        <div className="flex flex-wrap gap-5 text-xs text-[#E8ECFA]">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={singleGesture} onChange={(e) => setSingleGesture(e.target.checked)} className="accent-[#F97316]" />
            Regla de un solo gesto por clip
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={c2paReady} onChange={(e) => setC2paReady(e.target.checked)} className="accent-[#F97316]" />
            Verificar etiqueta IA/C2PA y -14 LUFS
          </label>
        </div>
      </div>
    </InteractiveLabShell>
  );
}
