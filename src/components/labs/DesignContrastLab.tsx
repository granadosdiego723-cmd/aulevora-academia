import { useMemo, useState } from 'react';
import { InteractiveLabShell, type LabFeedbackItem } from './InteractiveLabShell';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = Number.parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a: string, b: string): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const light = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (light + 0.05) / (dark + 0.05);
}

const PRESETS = [
  { name: 'Editorial Oscuro', bg60: '#0D1326', surf30: '#182242', accent10: '#00B8D9', text: '#F4F5FA' },
  { name: 'Marfil y Tinta', bg60: '#F6F4EE', surf30: '#E5E0D5', accent10: '#B91C1C', text: '#1A1D24' },
  { name: 'Error de contraste (prueba)', bg60: '#FFFFFF', surf30: '#E2E8F0', accent10: '#FACC15', text: '#94A3B8' },
];

export function DesignContrastLab({ accentHex = '#F87171' }: { accentHex?: string }) {
  const [bg60, setBg60] = useState(PRESETS[0].bg60);
  const [surf30, setSurf30] = useState(PRESETS[0].surf30);
  const [accent10, setAccent10] = useState(PRESETS[0].accent10);
  const [textColor, setTextColor] = useState(PRESETS[0].text);
  const [scale, setScale] = useState(1.25);
  const [align, setAlign] = useState<'left' | 'center'>('left');

  const handleReset = () => {
    setBg60(PRESETS[0].bg60);
    setSurf30(PRESETS[0].surf30);
    setAccent10(PRESETS[0].accent10);
    setTextColor(PRESETS[0].text);
    setScale(1.25);
    setAlign('left');
  };

  const { ratioBg, ratioSurf, score, cssTokens, feedback } = useMemo(() => {
    const rBg = contrastRatio(bg60, textColor);
    const rSurf = contrastRatio(surf30, textColor);
    const minRatio = Math.min(rBg, rSurf);

    let pts = 0;
    if (minRatio >= 7) pts += 60;
    else if (minRatio >= 4.5) pts += 48;
    else if (minRatio >= 3) pts += 24;
    else pts += 6;

    if (scale >= 1.2 && scale <= 1.5) pts += 25;
    else pts += 12;

    if (align === 'left') pts += 15;
    else pts += 8;

    const items: LabFeedbackItem[] = [];
    if (minRatio >= 7) {
      items.push({
        tone: 'optimal',
        title: `Contraste AAA (${minRatio.toFixed(2)}:1)`,
        explanation: 'Excelente legibilidad tanto en fondo (60%) como en superficie (30%) incluso en móviles al sol.',
      });
    } else if (minRatio >= 4.5) {
      items.push({
        tone: 'optimal',
        title: `Contraste WCAG 2.2 AA (${minRatio.toFixed(2)}:1)`,
        explanation: 'Cumple el mínimo profesional de 4.5:1 para texto normal sobre ambas superficies.',
      });
    } else if (minRatio >= 3) {
      items.push({
        tone: 'good',
        title: `Solo apto para texto grande (${minRatio.toFixed(2)}:1)`,
        explanation: 'Sirve para titulares grandes, pero el cuerpo de texto pierde claridad. Oscurece o aclara el texto.',
      });
    } else {
      items.push({
        tone: 'improve',
        title: `Contraste insuficiente (${minRatio.toFixed(2)}:1)`,
        explanation: 'Falla WCAG 2.2 AA. Aumenta la diferencia de luminancia entre fondo y texto inmediatamente.',
      });
    }

    items.push(
      scale >= 1.2 && scale <= 1.5
        ? {
            tone: 'optimal',
            title: `Escala tipográfica equilibrada (×${scale.toFixed(2)})`,
            explanation: 'Mantiene jerarquía clara entre titular, subtítulo y cuerpo sin saturar la pieza.',
          }
        : {
            tone: 'improve',
            title: `Escala extrema (×${scale.toFixed(2)})`,
            explanation: 'Por debajo de 1.2 los títulos no destacan; por encima de 1.5 compiten con el espacio vacío.',
          }
    );

    items.push(
      align === 'left'
        ? {
            tone: 'optimal',
            title: 'Alineación izquierda legible',
            explanation: 'Crea un eje vertical limpio que facilita el escaneo rápido en carteles y pantallas.',
          }
        : {
            tone: 'good',
            title: 'Centrado solo para bloques cortos',
            explanation: 'En párrafos largos, el texto centrado rompe el margen inicial y retrasa la lectura.',
          }
    );

    const tokens = `:root {\n  --color-bg-60: ${bg60};\n  --color-surface-30: ${surf30};\n  --color-accent-10: ${accent10};\n  --color-text: ${textColor};\n  --type-scale: ${scale.toFixed(2)};\n  /* Contraste fondo/texto: ${rBg.toFixed(2)}:1 | superficie/texto: ${rSurf.toFixed(2)}:1 */\n}`;

    return { ratioBg: rBg, ratioSurf: rSurf, score: pts, cssTokens: tokens, feedback: items };
  }, [bg60, surf30, accent10, textColor, scale, align]);

  const titlePx = Math.round(16 * scale * scale);
  const subPx = Math.round(15 * scale);

  return (
    <InteractiveLabShell
      courseCode="AU-DS-101"
      labTitle="Laboratorio WCAG 2.2, Regla 60-30-10 y Jerarquía"
      subtitle="Ajusta colores dominantes, secundarios y de acento junto con la escala tipográfica para validar legibilidad real en pantalla."
      instructions="Prueba los presets o edita los selectores de color hasta lograr contraste mínimo 4.5:1 (WCAG 2.2 AA)."
      pedagogicalPrinciple="Aprendizaje Experiencial de Kolb y Retroalimentación Inmediata"
      skillTrained="Evaluación objetiva de contraste accesible, proporción cromática y escala visual."
      pedagogicalExplanation="Al manipular colores y ver el fallo o acierto instantáneo en una pieza real, el criterio de legibilidad deja de memorizarse y se experimenta."
      accentHex={accentHex}
      score={score}
      outputTitle="Tokens CSS y métricas de contraste"
      outputText={cssTokens}
      feedbackItems={feedback}
      onReset={handleReset}
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => {
              setBg60(p.bg60);
              setSurf30(p.surf30);
              setAccent10(p.accent10);
              setTextColor(p.text);
            }}
            className="px-3 py-1.5 rounded-lg text-xs bg-[#121933] hover:bg-[#1B254A] text-[#E8ECFA] border border-[rgba(244,245,250,0.12)] cursor-pointer"
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-6 grid grid-cols-2 gap-3">
          {[
            { label: 'Fondo (60%)', val: bg60, set: setBg60 },
            { label: 'Superficie (30%)', val: surf30, set: setSurf30 },
            { label: 'Acento (10%)', val: accent10, set: setAccent10 },
            { label: 'Texto principal', val: textColor, set: setTextColor },
          ].map((c) => (
            <label
              key={c.label}
              className="rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.1)] p-3 flex items-center justify-between gap-2 cursor-pointer"
            >
              <div>
                <span className="text-[11px] text-[#9BA3BE] block">{c.label}</span>
                <span className="text-xs font-mono text-[#F4F5FA] uppercase">{c.val}</span>
              </div>
              <input
                type="color"
                value={c.val}
                onChange={(e) => c.set(e.target.value)}
                className="w-9 h-9 rounded-md border-0 bg-transparent cursor-pointer"
              />
            </label>
          ))}

          <div className="col-span-2 rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.1)] p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#CBD2E8]">Escala tipográfica (ratio)</span>
              <span className="font-mono text-[#F4F5FA]">×{scale.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={1.05}
              max={1.75}
              step={0.05}
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
              className="w-full accent-[#F87171]"
            />
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setAlign('left')}
                className={`px-3 py-1 rounded text-xs cursor-pointer ${
                  align === 'left'
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-[#17203F] text-[#CBD2E8]'
                }`}
              >
                Alinear izquierda
              </button>
              <button
                type="button"
                onClick={() => setAlign('center')}
                className={`px-3 py-1 rounded text-xs cursor-pointer ${
                  align === 'center'
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-[#17203F] text-[#CBD2E8]'
                }`}
              >
                Centrar
              </button>
            </div>
          </div>
        </div>

        {/* Live preview card */}
        <div
          className="lg:col-span-6 rounded-xl p-5 border border-[rgba(244,245,250,0.16)] transition-colors"
          style={{ backgroundColor: bg60 }}
        >
          {/* 60-30-10 visual bar */}
          <div className="h-2.5 w-full rounded-full overflow-hidden flex mb-4">
            <div className="w-[60%]" style={{ backgroundColor: bg60, border: '1px solid rgba(128,128,128,0.25)' }} />
            <div className="w-[30%]" style={{ backgroundColor: surf30 }} />
            <div className="w-[10%]" style={{ backgroundColor: accent10 }} />
          </div>

          <div
            className={`rounded-xl p-5 space-y-2.5 ${align === 'center' ? 'text-center' : 'text-left'}`}
            style={{ backgroundColor: surf30, color: textColor }}
          >
            <span
              className="inline-block text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded font-semibold"
              style={{
                backgroundColor: accent10,
                color: contrastRatio(accent10, '#0B0F19') >= contrastRatio(accent10, '#FFFFFF') ? '#0B0F19' : '#FFFFFF',
              }}
            >
              Pieza de ejemplo
            </span>
            <p className="font-display font-bold leading-tight" style={{ fontSize: `${Math.min(34, titlePx)}px` }}>
              Jerarquía clara en 3 segundos
            </p>
            <p className="opacity-90 leading-snug" style={{ fontSize: `${Math.min(20, subPx)}px` }}>
              Taller abierto · Sábado 11:00 h
            </p>
            <p className="text-xs opacity-80 leading-relaxed">
              Fondo/Texto: {ratioBg.toFixed(2)}:1 · Superficie/Texto: {ratioSurf.toFixed(2)}:1
            </p>
          </div>
        </div>
      </div>
    </InteractiveLabShell>
  );
}
