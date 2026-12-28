import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Eye,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  getDecisionSimulation,
  type CoursePedagogicalKit,
  type OrderStepItem,
  type VisualDiagramId,
} from '../data/pedagogicalVisuals';
import { toOfficialAuCode } from '../data/collectionBridge';

interface LessonVisualKitProps {
  kit: CoursePedagogicalKit;
  moduleNumber: number;
  accentHex: string;
}

/**
 * Clean, calm, accessible inline SVG diagrams tailored to each of the 8 active disciplines.
 * Zero external image dependencies; crisp on desktop and mobile.
 */
function DisciplineSvgDiagram({
  diagramId,
  accentHex,
}: {
  diagramId: VisualDiagramId;
  accentHex: string;
}) {
  if (diagramId === 'ai_pipeline') {
    const nodes = [
      { x: 18, label: '1. Datos', sub: 'Ejemplos reales' },
      { x: 158, label: '2. Patrones', sub: 'Entrenamiento' },
      { x: 298, label: '3. Prompt', sub: 'Contexto + meta' },
      { x: 438, label: '4. Salida', sub: 'Borrador IA' },
      { x: 578, label: '5. Revisión', sub: 'Criterio humano' },
    ];
    return (
      <svg viewBox="0 0 710 135" className="w-full h-auto" role="img" aria-label="Diagrama de flujo de un sistema de IA">
        <rect x="0" y="0" width="710" height="135" rx="14" fill="#090B14" />
        {nodes.map((n, idx) => (
          <g key={n.label}>
            <rect
              x={n.x}
              y="26"
              width="114"
              height="82"
              rx="10"
              fill={idx === 4 ? '#132426' : '#11172E'}
              stroke={idx === 2 || idx === 4 ? accentHex : 'rgba(244,245,250,0.16)'}
              strokeWidth="1.5"
            />
            <text x={n.x + 57} y="60" textAnchor="middle" fill="#F4F5FA" fontSize="13" fontWeight="600">
              {n.label}
            </text>
            <text x={n.x + 57} y="82" textAnchor="middle" fill="#9BA3BE" fontSize="11">
              {n.sub}
            </text>
            {idx < nodes.length - 1 && (
              <path
                d={`M ${n.x + 118} 67 L ${n.x + 136} 67 M ${n.x + 131} 62 L ${n.x + 136} 67 L ${n.x + 131} 72`}
                stroke={accentHex}
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            )}
          </g>
        ))}
      </svg>
    );
  }

  if (diagramId === 'spaced_repetition') {
    return (
      <svg viewBox="0 0 710 165" className="w-full h-auto" role="img" aria-label="Gráfica de repaso espaciado y retención">
        <rect x="0" y="0" width="710" height="165" rx="14" fill="#090B14" />
        <line x1="62" y1="130" x2="665" y2="130" stroke="rgba(244,245,250,0.2)" strokeWidth="1.5" />
        <line x1="62" y1="22" x2="62" y2="130" stroke="rgba(244,245,250,0.2)" strokeWidth="1.5" />
        <text x="18" y="34" fill="#9BA3BE" fontSize="11">100%</text>
        <text x="24" y="128" fill="#9BA3BE" fontSize="11">20%</text>
        {/* Decay curve without review */}
        <path
          d="M 70 34 Q 160 105 320 122"
          stroke="#FB7185"
          strokeWidth="2"
          strokeDasharray="5 5"
          fill="none"
        />
        <text x="210" y="114" fill="#FB7185" fontSize="11">Sin repaso activo</text>
        {/* Spaced review boosts */}
        <path
          d="M 70 34 Q 125 65 180 76 L 180 34 Q 260 55 340 60 L 340 32 Q 430 44 510 48 L 510 30 Q 590 36 655 38"
          stroke={accentHex}
          strokeWidth="2.5"
          fill="none"
        />
        {[
          { x: 70, label: 'Día 1' },
          { x: 180, label: 'Día 3 (Repaso 1)' },
          { x: 340, label: 'Día 7 (Repaso 2)' },
          { x: 510, label: 'Día 14 (Repaso 3)' },
        ].map((pt) => (
          <g key={pt.label}>
            <circle cx={pt.x} cy="34" r="5" fill={accentHex} />
            <text x={pt.x} y="150" textAnchor="middle" fill="#D2D7EA" fontSize="11">
              {pt.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (diagramId === 'design_hierarchy') {
    return (
      <svg viewBox="0 0 710 155" className="w-full h-auto" role="img" aria-label="Diagrama de regla 60-30-10 y jerarquía visual">
        <rect x="0" y="0" width="710" height="155" rx="14" fill="#090B14" />
        {/* Left: 60-30-10 color bar */}
        <text x="24" y="30" fill="#F4F5FA" fontSize="12" fontWeight="600">Regla cromática 60 · 30 · 10</text>
        <rect x="24" y="42" width="180" height="84" rx="8" fill="#161D38" stroke="rgba(244,245,250,0.15)" />
        <text x="114" y="88" textAnchor="middle" fill="#D2D7EA" fontSize="12">60% Fondo / Aire</text>
        <rect x="212" y="42" width="90" height="84" rx="8" fill="#4C3591" />
        <text x="257" y="88" textAnchor="middle" fill="#F4F5FA" fontSize="12">30% Base</text>
        <rect x="310" y="42" width="44" height="84" rx="8" fill={accentHex} />
        <text x="332" y="88" textAnchor="middle" fill="#090B14" fontSize="11" fontWeight="700">10%</text>
        {/* Right: Visual Hierarchy */}
        <text x="392" y="30" fill="#F4F5FA" fontSize="12" fontWeight="600">Jerarquía tipográfica</text>
        <rect x="392" y="42" width="294" height="84" rx="10" fill="#11172E" stroke="rgba(244,245,250,0.14)" />
        <text x="412" y="68" fill="#F4F5FA" fontSize="18" fontWeight="700">1° Título principal</text>
        <text x="412" y="90" fill={accentHex} fontSize="13" fontWeight="500">2° Subtítulo o dato clave</text>
        <text x="412" y="110" fill="#9BA3BE" fontSize="11">3° Texto de apoyo legible y con margen limpio</text>
      </svg>
    );
  }

  if (diagramId === 'video_storyboard') {
    const frames = [
      { x: 20, tag: 'PG · Plano General', desc: 'Ubica lugar y contexto' },
      { x: 192, tag: 'PM · Plano Medio', desc: 'Explica y conversa' },
      { x: 364, tag: 'PP · Primer Plano', desc: 'Enfatiza detalle/emoción' },
      { x: 536, tag: 'Montaje + Audio', desc: 'Ritmo, voz y subtítulos' },
    ];
    return (
      <svg viewBox="0 0 710 150" className="w-full h-auto" role="img" aria-label="Storyboard de planos audiovisuales">
        <rect x="0" y="0" width="710" height="150" rx="14" fill="#090B14" />
        {frames.map((f, i) => (
          <g key={f.tag}>
            <rect
              x={f.x}
              y="20"
              width="154"
              height="86"
              rx="10"
              fill="#11172E"
              stroke={i === 3 ? accentHex : 'rgba(244,245,250,0.18)'}
              strokeWidth="1.5"
            />
            {/* Minimal rule-of-thirds guides */}
            <line x1={f.x + 51} y1="22" x2={f.x + 51} y2="104" stroke="rgba(244,245,250,0.08)" />
            <line x1={f.x + 102} y1="22" x2={f.x + 102} y2="104" stroke="rgba(244,245,250,0.08)" />
            <line x1={f.x + 2} y1="49" x2={f.x + 152} y2="49" stroke="rgba(244,245,250,0.08)" />
            <text x={f.x + 77} y="56" textAnchor="middle" fill={accentHex} fontSize="11" fontWeight="600">
              {f.tag}
            </text>
            <text x={f.x + 77} y="78" textAnchor="middle" fill="#D2D7EA" fontSize="10.5">
              {f.desc}
            </text>
            <text x={f.x + 77} y="128" textAnchor="middle" fill="#9BA3BE" fontSize="11">
              Escena {i + 1}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (diagramId === 'marketing_funnel') {
    const stages = [
      { y: 16, w: 460, label: '1. Descubrimiento — Contenido útil, SEO y redes' },
      { y: 50, w: 380, label: '2. Consideración — Propuesta de valor y prueba real' },
      { y: 84, w: 300, label: '3. Decisión — Oferta clara y canal de contacto' },
      { y: 118, w: 220, label: '4. Fidelización — Atención y recompra' },
    ];
    return (
      <svg viewBox="0 0 710 162" className="w-full h-auto" role="img" aria-label="Embudo de conversión de marketing digital">
        <rect x="0" y="0" width="710" height="162" rx="14" fill="#090B14" />
        {stages.map((s, idx) => {
          const x = (710 - s.w) / 2;
          return (
            <g key={s.label}>
              <rect
                x={x}
                y={s.y}
                width={s.w}
                height="28"
                rx="8"
                fill={idx === 0 ? '#18224A' : idx === 1 ? '#1F2958' : idx === 2 ? '#29326A' : '#133538'}
                stroke={idx === 3 ? accentHex : 'rgba(244,245,250,0.18)'}
                strokeWidth="1.2"
              />
              <text x="355" y={s.y + 18} textAnchor="middle" fill="#F4F5FA" fontSize="11.5" fontWeight="500">
                {s.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (diagramId === 'business_canvas') {
    const blocks = [
      { x: 16, y: 16, w: 128, h: 92, t: 'Aliados clave', s: 'Proveedores y red' },
      { x: 152, y: 16, w: 128, h: 42, t: 'Actividades', s: 'Operación diaria' },
      { x: 152, y: 66, w: 128, h: 42, t: 'Recursos', s: 'Equipo y herramientas' },
      { x: 288, y: 16, w: 134, h: 92, t: 'Propuesta de valor', s: 'Problema resuelto', hi: true },
      { x: 430, y: 16, w: 128, h: 42, t: 'Relación', s: 'Confianza y soporte' },
      { x: 430, y: 66, w: 128, h: 42, t: 'Canales', s: 'Web, redes, WhatsApp' },
      { x: 566, y: 16, w: 128, h: 92, t: 'Clientes', s: 'A quién ayudas' },
      { x: 16, y: 116, w: 335, h: 42, t: 'Estructura de costos', s: 'Costos fijos + variables' },
      { x: 359, y: 116, w: 335, h: 42, t: 'Fuentes de ingresos', s: 'Precio sostenible y margen', hi: true },
    ];
    return (
      <svg viewBox="0 0 710 172" className="w-full h-auto" role="img" aria-label="Lienzo Canvas de 9 bloques">
        <rect x="0" y="0" width="710" height="172" rx="14" fill="#090B14" />
        {blocks.map((b) => (
          <g key={b.t}>
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx="8"
              fill={b.hi ? '#122830' : '#11172E'}
              stroke={b.hi ? accentHex : 'rgba(244,245,250,0.16)'}
              strokeWidth="1.2"
            />
            <text x={b.x + 10} y={b.y + 18} fill="#F4F5FA" fontSize="11" fontWeight="600">
              {b.t}
            </text>
            <text x={b.x + 10} y={b.y + 33} fill="#9BA3BE" fontSize="9.8">
              {b.s}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (diagramId === 'novel_arc') {
    return (
      <svg viewBox="0 0 710 165" className="w-full h-auto" role="img" aria-label="Pirámide de tensión narrativa para novela">
        <rect x="0" y="0" width="710" height="165" rx="14" fill="#090B14" />
        <path
          d="M 55 128 L 165 112 L 315 74 L 445 28 L 560 98 L 655 122"
          stroke={accentHex}
          strokeWidth="2.8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[
          { x: 55, y: 128, t: 'Inicio', dy: 18 },
          { x: 165, y: 112, t: 'Incidente', dy: 22 },
          { x: 315, y: 74, t: 'Obstáculos y giro', dy: -12 },
          { x: 445, y: 28, t: 'CLÍMAX', dy: -10 },
          { x: 560, y: 98, t: 'Resolución', dy: -12 },
          { x: 655, y: 122, t: 'Desenlace', dy: 18 },
        ].map((p) => (
          <g key={p.t}>
            <circle cx={p.x} cy={p.y} r="5.5" fill="#F4F5FA" stroke={accentHex} strokeWidth="2" />
            <text x={p.x} y={p.y + p.dy} textAnchor="middle" fill="#D2D7EA" fontSize="11" fontWeight="600">
              {p.t}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  // ai_video_workflow
  const avSteps = [
    { x: 18, t: '1. Guion', s: 'Escenas claras' },
    { x: 158, t: '2. Ficha Visual', s: 'Personaje fijo' },
    { x: 298, t: '3. Keyframes', s: 'Estilo coherente' },
    { x: 438, t: '4. Clips IA', s: 'Cámara y luz' },
    { x: 578, t: '5. Montaje', s: 'Audio + 9:16/16:9' },
  ];
  return (
    <svg viewBox="0 0 710 135" className="w-full h-auto" role="img" aria-label="Flujo de producción de video con IA">
      <rect x="0" y="0" width="710" height="135" rx="14" fill="#090B14" />
      {avSteps.map((st, idx) => (
        <g key={st.t}>
          <rect
            x={st.x}
            y="26"
            width="114"
            height="82"
            rx="10"
            fill={idx === 1 || idx === 4 ? '#132438' : '#11172E'}
            stroke={idx === 1 || idx === 4 ? accentHex : 'rgba(244,245,250,0.16)'}
            strokeWidth="1.5"
          />
          <text x={st.x + 57} y="60" textAnchor="middle" fill="#F4F5FA" fontSize="12.5" fontWeight="600">
            {st.t}
          </text>
          <text x={st.x + 57} y="82" textAnchor="middle" fill="#9BA3BE" fontSize="10.5">
            {st.s}
          </text>
          {idx < avSteps.length - 1 && (
            <path
              d={`M ${st.x + 118} 67 L ${st.x + 136} 67 M ${st.x + 131} 62 L ${st.x + 136} 67 L ${st.x + 131} 72`}
              stroke={accentHex}
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

export function LessonVisualKit({ kit, moduleNumber, accentHex }: LessonVisualKitProps) {
  const defaultMode: 'flashcards' | 'order' | 'classify' | 'spot_error' | 'simulation' =
    moduleNumber % 5 === 1
      ? 'flashcards'
      : moduleNumber % 5 === 2
      ? 'order'
      : moduleNumber % 5 === 3
      ? 'classify'
      : moduleNumber % 5 === 4
      ? 'spot_error'
      : 'simulation';

  const [activityMode, setActivityMode] = useState<
    'flashcards' | 'order' | 'classify' | 'spot_error' | 'simulation'
  >(defaultMode);
  const [selectedSimChoice, setSelectedSimChoice] = useState<string | null>(null);
  const decisionSim = getDecisionSimulation(kit.courseCode);

  // Flashcards state
  const [flippedIdx, setFlippedIdx] = useState<Record<number, boolean>>({});

  // Order steps state (deterministically reversed initially so user actually orders them)
  const [orderedSteps, setOrderedSteps] = useState<OrderStepItem[]>(() =>
    [...kit.orderActivity.correctOrder].reverse()
  );
  const [orderChecked, setOrderChecked] = useState(false);

  // Classify state
  const [classified, setClassified] = useState<Record<string, string>>({});

  // Spot error state
  const [pickedErrorId, setPickedErrorId] = useState<string | null>(null);

  useEffect(() => {
    setActivityMode(defaultMode);
    setSelectedSimChoice(null);
    setFlippedIdx({});
    setOrderedSteps([...kit.orderActivity.correctOrder].reverse());
    setOrderChecked(false);
    setClassified({});
    setPickedErrorId(null);
  }, [kit, moduleNumber, defaultMode]);

  const moveStep = (index: number, delta: -1 | 1) => {
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= orderedSteps.length) return;
    setOrderedSteps((prev) => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[nextIdx];
      copy[nextIdx] = temp;
      return copy;
    });
    setOrderChecked(false);
  };

  const isOrderCorrect = orderedSteps.every(
    (item, i) => item.id === kit.orderActivity.correctOrder[i]?.id
  );

  return (
    <div className="space-y-5 rounded-2xl border border-[rgba(244,245,250,0.1)] bg-[#0C1124]/90 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(244,245,250,0.08)]">
        <div className="inline-flex items-center gap-2 font-mono-tabular text-[11px] uppercase tracking-wider" style={{ color: accentHex }}>
          <Eye className="w-3.5 h-3.5" />
          Laboratorio visual e interactivo · Aprende → Observa → Practica
        </div>
        <span className="font-mono-tabular text-[11px] text-[#9BA3BE]">
          Módulo {moduleNumber} · {toOfficialAuCode(kit.courseCode)}
        </span>
      </div>

      {/* 1. Visual Diagram / Infographic */}
      <div className="space-y-3">
        <div>
          <h3 className="font-display text-base sm:text-lg font-semibold text-[#F4F5FA]">
            Apréndelo visualmente: {kit.diagramTitle}
          </h3>
          <p className="text-xs text-[#9BA3BE]">{kit.diagramSubtitle}</p>
        </div>
        <div className="rounded-xl overflow-hidden border border-[rgba(244,245,250,0.09)]">
          <DisciplineSvgDiagram diagramId={kit.diagramId} accentHex={accentHex} />
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs text-[#D2D7EA]">
          {kit.diagramTakeaways.map((point) => (
            <li
              key={point}
              className="rounded-lg bg-[#090B14] border border-[rgba(244,245,250,0.08)] p-3 leading-relaxed"
            >
              {point}
            </li>
          ))}
        </ul>
      </div>

      {/* 2. Illustrated Analogy + Before/After Comparison (varied per module parity) */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Analogy Card */}
        <div className="rounded-xl bg-[#090B14] border border-[rgba(244,245,250,0.09)] p-4 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] text-[#C83DFF] uppercase">
            <Lightbulb className="w-3.5 h-3.5" />
            Analogía cotidiana · {kit.analogy.concept}
          </div>
          <p className="font-display text-sm font-semibold text-[#F4F5FA]">
            {kit.analogy.title}
          </p>
          <p className="text-xs text-[#D2D7EA] leading-relaxed">
            <strong className="text-[#F4F5FA]">Imagínalo así:</strong> {kit.analogy.everydayImage}
          </p>
          <p className="text-xs text-[#9BA3BE] leading-relaxed">{kit.analogy.explanation}</p>
          <p className="text-[11px] text-amber-200/90 bg-amber-500/10 border border-amber-400/20 rounded-lg px-3 py-2 leading-relaxed">
            {kit.analogy.limitNote}
          </p>
        </div>

        {/* Incorrect vs Correct Comparison Card */}
        <div className="rounded-xl bg-[#090B14] border border-[rgba(244,245,250,0.09)] p-4 space-y-3">
          <div className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] text-[#00E5FF] uppercase">
            <BookOpen className="w-3.5 h-3.5" />
            Ejemplo comparativo paso a paso
          </div>
          <p className="font-display text-sm font-semibold text-[#F4F5FA]">
            {kit.comparison.title}
          </p>
          <p className="text-xs text-[#9BA3BE]">{kit.comparison.scenario}</p>

          <div className="space-y-2">
            <div className="rounded-lg bg-rose-500/8 border border-rose-400/25 p-3 space-y-1 text-xs">
              <p className="font-semibold text-rose-300 flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5 shrink-0" />
                {kit.comparison.wrongLabel}
              </p>
              <p className="text-[#E6E8F0]">{kit.comparison.wrongExample}</p>
              <p className="text-[11px] text-[#9BA3BE]">{kit.comparison.wrongWhy}</p>
            </div>

            <div className="rounded-lg bg-emerald-500/8 border border-emerald-400/25 p-3 space-y-1 text-xs">
              <p className="font-semibold text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                {kit.comparison.rightLabel}
              </p>
              <p className="text-[#E6E8F0]">{kit.comparison.rightExample}</p>
              <p className="text-[11px] text-[#9BA3BE]">{kit.comparison.rightWhy}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Interactive Reinforcement Activity (Varied by Module) */}
      <div className="rounded-xl bg-[#090B14] border border-[rgba(244,245,250,0.1)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] uppercase" style={{ color: accentHex }}>
            <Sparkles className="w-3.5 h-3.5" />
            Ponlo a prueba · Actividad interactiva de refuerzo
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'flashcards', label: 'Tarjetas' },
                { id: 'order', label: 'Ordenar' },
                { id: 'classify', label: 'Clasificar' },
                { id: 'spot_error', label: 'Detectar error' },
                { id: 'simulation', label: 'Simulación' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActivityMode(tab.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                  activityMode === tab.id
                    ? 'bg-[#7653D6] text-white'
                    : 'bg-[#101426] text-[#9BA3BE] hairline-border hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activityMode === 'simulation' && decisionSim && (
          <div className="space-y-3">
            <p className="font-display text-sm font-semibold text-[#F4F5FA]">
              {decisionSim.title}
            </p>
            <p className="text-[11px] font-mono-tabular text-[#7653D6]">
              Propósito: {decisionSim.purpose}
            </p>
            <p className="text-xs text-[#9BA3BE] leading-relaxed">{decisionSim.scenario}</p>
            <div className="space-y-2">
              {decisionSim.choices.map((choice) => {
                const chosen = selectedSimChoice === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => setSelectedSimChoice(choice.id)}
                    className={`w-full text-left rounded-xl p-3.5 border text-xs space-y-1.5 transition-all cursor-pointer ${
                      chosen
                        ? choice.isOptimal
                          ? 'bg-emerald-50 border-emerald-500/60'
                          : 'bg-rose-50 border-rose-500/50'
                        : 'bg-[#101426] hairline-border hover:border-[#7653D6]/50'
                    }`}
                  >
                    <p className="font-medium text-[#F4F5FA]">{choice.label}</p>
                    {chosen && (
                      <p
                        className={`text-[11px] leading-relaxed ${
                          choice.isOptimal ? 'text-emerald-700 font-medium' : 'text-rose-700'
                        }`}
                      >
                        {choice.feedback}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activityMode === 'flashcards' && (
          <div className="space-y-3">
            <p className="text-xs text-[#9BA3BE]">
              Haz clic en cada tarjeta de memoria para comprobar tu respuesta y reforzar los conceptos clave.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {kit.flashcards.map((card, idx) => {
                const isFlipped = Boolean(flippedIdx[idx]);
                return (
                  <button
                    key={card.front}
                    type="button"
                    onClick={() =>
                      setFlippedIdx((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className={`text-left rounded-xl p-4 border transition-all cursor-pointer min-h-[132px] flex flex-col justify-between gap-3 ${
                      isFlipped
                        ? 'bg-[#122038] border-[#00E5FF]/45'
                        : 'bg-[#101426] border-[rgba(244,245,250,0.1)] hover:border-[rgba(244,245,250,0.25)]'
                    }`}
                  >
                    <span className="font-mono-tabular text-[10px] uppercase text-[#9BA3BE]">
                      {isFlipped ? 'Explicación' : `Tarjeta ${idx + 1} · Toca para girar`}
                    </span>
                    <p className="text-xs sm:text-sm text-[#F4F5FA] leading-relaxed">
                      {isFlipped ? card.back : card.front}
                    </p>
                    <span className="text-[11px] text-[#00E5FF]">
                      {isFlipped ? 'Volver a la pregunta' : `Pista: ${card.hint}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activityMode === 'order' && (
          <div className="space-y-3">
            <p className="font-display text-sm font-semibold text-[#F4F5FA]">
              {kit.orderActivity.title}
            </p>
            <p className="text-xs text-[#9BA3BE]">{kit.orderActivity.instruction}</p>
            <div className="space-y-2">
              {orderedSteps.map((step, idx) => (
                <div
                  key={step.id}
                  className="flex items-center justify-between gap-3 rounded-lg bg-[#101426] border border-[rgba(244,245,250,0.1)] px-3.5 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono-tabular text-[#00E5FF] font-semibold">
                      {idx + 1}.
                    </span>
                    <span className="text-[#E6E8F0] leading-snug">{step.text}</span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveStep(idx, -1)}
                      aria-label="Subir paso"
                      className="p-1.5 rounded bg-[#090B14] text-[#9BA3BE] hover:text-[#F4F5FA] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === orderedSteps.length - 1}
                      onClick={() => moveStep(idx, 1)}
                      aria-label="Bajar paso"
                      className="p-1.5 rounded bg-[#090B14] text-[#9BA3BE] hover:text-[#F4F5FA] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setOrderChecked(true)}
                className="px-4 py-2 rounded-lg nexus-btn-primary text-xs font-medium cursor-pointer"
              >
                Comprobar orden
              </button>
              <button
                type="button"
                onClick={() => {
                  setOrderedSteps([...kit.orderActivity.correctOrder].reverse());
                  setOrderChecked(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg nexus-btn-secondary text-xs cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reiniciar
              </button>
            </div>
            {orderChecked && (
              <p
                role="status"
                className={`text-xs rounded-lg p-3 border ${
                  isOrderCorrect
                    ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-200'
                    : 'bg-amber-500/10 border-amber-400/35 text-amber-200'
                }`}
              >
                {isOrderCorrect
                  ? kit.orderActivity.successExplanation
                  : 'Casi listo: revisa qué paso debe ocurrir primero como preparación y cuál cierra el proceso al final.'}
              </p>
            )}
          </div>
        )}

        {activityMode === 'classify' && (
          <div className="space-y-3">
            <p className="font-display text-sm font-semibold text-[#F4F5FA]">
              {kit.classifyActivity.title}
            </p>
            <p className="text-xs text-[#9BA3BE]">{kit.classifyActivity.instruction}</p>
            <div className="space-y-2.5">
              {kit.classifyActivity.items.map((row) => {
                const picked = classified[row.id];
                const isRight = picked === row.correctCategory;
                return (
                  <div
                    key={row.id}
                    className="rounded-lg bg-[#101426] border border-[rgba(244,245,250,0.09)] p-3.5 space-y-2.5 text-xs"
                  >
                    <p className="text-[#F4F5FA] leading-relaxed">{row.item}</p>
                    <div className="flex flex-wrap gap-2">
                      {kit.classifyActivity.categories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() =>
                            setClassified((prev) => ({ ...prev, [row.id]: cat }))
                          }
                          className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer transition-colors border ${
                            picked === cat
                              ? isRight
                                ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50 font-medium'
                                : 'bg-rose-500/20 text-rose-200 border-rose-400/50 font-medium'
                              : 'bg-[#090B14] text-[#9BA3BE] border-[rgba(244,245,250,0.1)] hover:text-[#F4F5FA]'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                    {picked && (
                      <p className={isRight ? 'text-emerald-300' : 'text-amber-300'}>
                        {isRight ? 'Correcto: ' : `Corresponde a «${row.correctCategory}»: `}
                        {row.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activityMode === 'spot_error' && (
          <div className="space-y-3">
            <p className="font-display text-sm font-semibold text-[#F4F5FA]">
              {kit.spotErrorActivity.title}
            </p>
            <p className="text-xs text-[#D2D7EA] leading-relaxed">
              {kit.spotErrorActivity.scenario}
            </p>
            <div className="space-y-2">
              {kit.spotErrorActivity.options.map((opt) => {
                const selected = pickedErrorId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPickedErrorId(opt.id)}
                    className={`w-full text-left rounded-lg p-3.5 border text-xs transition-colors cursor-pointer space-y-1.5 ${
                      selected
                        ? opt.isError
                          ? 'bg-emerald-500/15 border-emerald-400/45 text-emerald-100'
                          : 'bg-amber-500/15 border-amber-400/45 text-amber-100'
                        : 'bg-[#101426] border-[rgba(244,245,250,0.1)] text-[#D2D7EA] hover:border-[rgba(244,245,250,0.25)]'
                    }`}
                  >
                    <p className="font-medium">{opt.label}</p>
                    {selected && <p className="text-[11px] opacity-90">{opt.explanation}</p>}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
