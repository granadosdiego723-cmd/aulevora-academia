import { useMemo, useState } from 'react';
import { InteractiveLabShell, type LabFeedbackItem } from './InteractiveLabShell';

type FormatKey = 'vertical' | 'youtube' | 'ad';
type IssueKey = 'noisy_audio' | 'slow_pace' | 'low_visuals' | 'horizontal_to_vertical';
type GoalKey = 'educate' | 'retain' | 'convert';
type ToolKey = 'capcut' | 'resolve' | 'premiere' | 'descript';

const FORMATS: Record<FormatKey, { label: string; specs: string; hookWindow: string; bitrate: string }> = {
  vertical: {
    label: 'Reel / TikTok 9:16',
    specs: '1080×1920 · 30 fps · MP4/H.264 · AAC 48 kHz',
    hookWindow: '0–3 s',
    bitrate: '8–14 Mbps',
  },
  youtube: {
    label: 'YouTube 16:9',
    specs: '1920×1080 (o 4K) · 24/30 fps · MP4/H.264 · AAC 48 kHz',
    hookWindow: '0–15 s',
    bitrate: '12–20 Mbps (1080p) / 35–45 Mbps (4K)',
  },
  ad: {
    label: 'Anuncio corto (15–30 s)',
    specs: '1080×1920 o 1080×1350 · 30 fps · MP4/H.264 · AAC 48 kHz',
    hookWindow: '0–2 s',
    bitrate: '10–15 Mbps',
  },
};

const ISSUES: Record<IssueKey, { label: string; steps: string[]; avoid: string; why: string }> = {
  noisy_audio: {
    label: 'Audio con ruido o eco',
    steps: [
      'Aisla la pista de voz y aplica limpieza IA moderada (40–65 %) para conservar naturalidad.',
      'Aplica filtro paso alto (~80 Hz), compresión suave y normaliza hacia -14 LUFS / -1.0 dBTP.',
      'Atenúa la música de fondo (ducking -24 a -32 dB bajo diálogo).',
      'Revisa la mezcla final en altavoz de celular antes de exportar.',
    ],
    avoid: 'Evita llevar la reducción de ruido al 100 %: genera voz metálica y «robótica».',
    why: 'Un audio limpio sostiene retención incluso más que la cámara: el público tolera imagen regular, nunca voz molesta.',
  },
  slow_pace: {
    label: 'Ritmo lento con pausas',
    steps: [
      'Transcribe el clip y realiza el corte maestro en edición basada en texto.',
      'Elimina silencios y muletillas dejando padding de 80–150 ms para respiraciones naturales.',
      'Aplica cortes J-cut/L-cut entre frases clave para eliminar tiempos muertos.',
      'Ajusta el gancho inicial para entrar directo a la promesa dentro del primer corte.',
    ],
    avoid: 'No borres absolutamente todas las pausas: deja micro-respiros antes de ideas importantes.',
    why: 'Eliminar fricción y tiempos muertos reduce el abandono temprano y eleva la tasa de finalización.',
  },
  low_visuals: {
    label: 'Falta de dinamismo visual',
    steps: [
      'Inserta B-roll inteligente o gráficos simples cada 4–7 s para ilustrar lo hablado.',
      'Alterna punch-ins suaves (10–15 %) en énfasis clave para ocultar cortes directos.',
      'Añade subtítulos dinámicos de alto contraste respetando zona segura.',
      'Sincroniza efectos sonoros puntuales (whoosh/clic sutil) solo donde aporten claridad.',
    ],
    avoid: 'Evita saturar con transiciones llamativas cada segundo: distraen y fatigan la vista.',
    why: 'Renovar el estímulo visual con propósito reinicia la atención y facilita comprender el mensaje.',
  },
  horizontal_to_vertical: {
    label: 'Encuadre horizontal (16:9 → 9:16)',
    steps: [
      'Aplica Auto Reframe / Smart Reframe centrado en el rostro del hablante.',
      'Revisa los keyframes generados manualmente para eliminar oscilaciones o cortes bruscos.',
      'En tutoriales, usa pantalla dividida (arriba demostración, abajo rostro) en vez de recortar datos.',
      'Verifica zonas seguras 9:16 para que títulos y subtítulos no queden tapados por botones.',
    ],
    avoid: 'No exportes con barras negras enormes ni dejes al sujeto pegado al borde.',
    why: 'Llenar el lienzo vertical manteniendo composición legible maximiza claridad y permanencia móvil.',
  },
};

const GOALS: Record<GoalKey, string> = {
  educate: 'Educar / Tutorial claro',
  retain: 'Retener historia / Entretenimiento',
  convert: 'Convertir / Venta directa',
};

const TOOLS: Record<ToolKey, string> = {
  capcut: 'CapCut (flujo ágil móvil/escritorio)',
  resolve: 'DaVinci Resolve (color, Fairlight y versión gratuita)',
  premiere: 'Premiere Pro (Text-Based Editing, Auto Reframe, Remix)',
  descript: 'Descript (edición por texto y Studio Sound)',
};

export function VideoEditingPipelineLab({ accentHex = '#F97316' }: { accentHex?: string }) {
  const [format, setFormat] = useState<FormatKey>('vertical');
  const [issue, setIssue] = useState<IssueKey>('slow_pace');
  const [goal, setGoal] = useState<GoalKey>('educate');
  const [tool, setTool] = useState<ToolKey>('resolve');
  const [reviewHuman, setReviewHuman] = useState(true);

  const handleReset = () => {
    setFormat('vertical');
    setIssue('slow_pace');
    setGoal('educate');
    setTool('resolve');
    setReviewHuman(true);
  };

  const { score, outputText, feedback, steps } = useMemo(() => {
    const f = FORMATS[format];
    const iss = ISSUES[issue];

    const pts = reviewHuman ? 96 : 68;
    const items: LabFeedbackItem[] = [
      {
        tone: 'optimal',
        title: `Por qué mejora retención (${f.label})`,
        explanation: iss.why,
      },
      {
        tone: 'good',
        title: 'Error frecuente a evitar',
        explanation: iss.avoid,
      },
      reviewHuman
        ? {
            tone: 'optimal',
            title: 'QC humano incluido',
            explanation: 'Revisar subtítulos, cortes y audio final en móvil garantiza acabado profesional sin artefactos.',
          }
        : {
            tone: 'improve',
            title: 'Falta revisión humana final',
            explanation: 'La IA acelera el 70 % del trabajo, pero nunca publiques sin validar ortografía, ritmo y picos de audio.',
          },
    ];

    const text = [
      `=== PIPELINE DE EDICIÓN CON IA (AU-EV-101 · 2026) ===`,
      `Formato: ${f.label} | Objetivo: ${GOALS[goal]}`,
      `Herramienta base: ${TOOLS[tool]}`,
      `Problema principal detectado: ${iss.label}`,
      `Ventana crítica de gancho: ${f.hookWindow}`,
      ``,
      `PASOS RECOMENDADOS:`,
      ...iss.steps.map((s, i) => `${i + 1}. ${s}`),
      ``,
      `AJUSTES TÉCNICOS DE EXPORTACIÓN:`,
      `• Especificación: ${f.specs}`,
      `• Bitrate sugerido: ${f.bitrate}`,
      `• Audio estándar: -14 LUFS integrados · -1.0 dBTP · ducking -24 a -32 dB`,
      `• QC humano final: ${reviewHuman ? 'Activado (aprobado antes de publicar)' : 'Pendiente — recomendado'}`,
      ``,
      `ERROR A EVITAR: ${iss.avoid}`,
      `IMPACTO EN RETENCIÓN: ${iss.why}`,
    ].join('\n');

    return { score: pts, outputText: text, feedback: items, steps: iss.steps };
  }, [format, issue, goal, tool, reviewHuman]);

  return (
    <InteractiveLabShell
      courseCode="AU-EV-101"
      labTitle="Diseñador de Pipeline de Edición con IA y Diagnóstico de Retención"
      subtitle="Elige tu formato, el problema principal del material grabado y tu objetivo para obtener al instante un flujo exacto de edición, ajustes de exportación y errores a evitar."
      instructions="Cambia el formato, problema y herramienta para comparar cómo se adapta el pipeline paso a paso y copia el flujo listo para tu próximo proyecto."
      pedagogicalPrinciple="Andamiaje (Vygotsky) y Teoría de la Carga Cognitiva (Sweller)"
      skillTrained="Toma de decisiones técnicas en postproducción y priorización de mejoras según retención."
      pedagogicalExplanation="Organizar las decisiones por bloques guiados reduce la saturación de opciones técnicas y entrena el criterio de edición antes de abrir la línea de tiempo."
      accentHex={accentHex}
      score={score}
      copyButtonLabel="Copiar flujo de edición"
      outputTitle="Pipeline personalizado listo para ejecutar"
      outputText={outputText}
      feedbackItems={feedback}
      onReset={handleReset}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Formato de entrega</span>
          <select value={format} onChange={(e) => setFormat(e.target.value as FormatKey)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]">
            {(Object.keys(FORMATS) as FormatKey[]).map((k) => (
              <option key={k} value={k}>{FORMATS[k].label}</option>
            ))}
          </select>
        </label>

        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Problema principal del material</span>
          <select value={issue} onChange={(e) => setIssue(e.target.value as IssueKey)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]">
            {(Object.keys(ISSUES) as IssueKey[]).map((k) => (
              <option key={k} value={k}>{ISSUES[k].label}</option>
            ))}
          </select>
        </label>

        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Objetivo del video</span>
          <select value={goal} onChange={(e) => setGoal(e.target.value as GoalKey)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]">
            {(Object.keys(GOALS) as GoalKey[]).map((k) => (
              <option key={k} value={k}>{GOALS[k]}</option>
            ))}
          </select>
        </label>

        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[#CBD2E8]">Herramienta principal (2026)</span>
          <select value={tool} onChange={(e) => setTool(e.target.value as ToolKey)} className="w-full rounded-lg bg-[#0D1429] border border-[rgba(244,245,250,0.14)] px-3 py-2 text-xs sm:text-sm text-[#F4F5FA]">
            {(Object.keys(TOOLS) as ToolKey[]).map((k) => (
              <option key={k} value={k}>{TOOLS[k]}</option>
            ))}
          </select>
        </label>

        <label className="md:col-span-2 flex items-center gap-2.5 text-xs text-[#E8ECFA] cursor-pointer pt-1">
          <input type="checkbox" checked={reviewHuman} onChange={(e) => setReviewHuman(e.target.checked)} className="accent-[#F97316]" />
          Incluir control de calidad (QC) humano final: subtítulos, sincronía labial, zonas seguras y audio en móvil
        </label>
      </div>

      {/* Live step-by-step cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {steps.map((s, i) => (
          <div key={i} className="rounded-xl bg-[#080D1C] border border-[rgba(244,245,250,0.1)] p-3.5 flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-[#EA580C]/25 border border-[#F97316]/50 text-[#F97316] font-mono text-xs font-bold flex items-center justify-center shrink-0">
              {i + 1}
            </span>
            <p className="text-xs text-[#E8ECFA] leading-relaxed">{s}</p>
          </div>
        ))}
      </div>
    </InteractiveLabShell>
  );
}
