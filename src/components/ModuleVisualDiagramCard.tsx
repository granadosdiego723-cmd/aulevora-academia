import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Eye,
  Lightbulb,
  Maximize2,
  X,
} from 'lucide-react';
import stopmotionStudioImg from '../assets/images/studio_stopmotion_craft_1798649653204.jpg';
import aiStudioImg from '../assets/images/studio_ai_systems_1798649653826.jpg';
import designStudioImg from '../assets/images/studio_design_atelier_1798649656272.jpg';
import cinemaStudioImg from '../assets/images/studio_cinema_production_1798649655519.jpg';
import literaryStudioImg from '../assets/images/studio_literary_desk_1798649656867.jpg';
import businessStudioImg from '../assets/images/studio_business_strategy_1798649658359.jpg';
import {
  VISUAL_ENGINE_LABELS,
  type ModuleVisualDiagram,
  type ModuleVisualNode,
  type StudioPhotoTheme,
} from '../data/moduleVisuals/types';

interface ModuleVisualDiagramCardProps {
  diagram: ModuleVisualDiagram;
  accentHex: string;
  initialNodeIndex?: number;
  lessonContextLabel?: string;
}

const STUDIO_THEME_ASSETS: Record<
  StudioPhotoTheme,
  { src: string; alt: string; caption: string }
> = {
  stopmotion: {
    src: stopmotionStudioImg,
    alt: 'Escenario artesanal de cine stop motion en miniatura con bosque de pinos, marioneta de fieltro y cámara macro',
    caption: 'Taller stop motion y óptica macro',
  },
  ai: {
    src: aiStudioImg,
    alt: 'Mesa de arquitectura de sistemas de inteligencia artificial con prisma óptico y diagramas técnicos',
    caption: 'Arquitectura de sistemas de IA',
  },
  design: {
    src: designStudioImg,
    alt: 'Mesa de taller de diseño gráfico con retículas editoriales, pantonera y regla tipográfica de latón',
    caption: 'Composición, retícula y color',
  },
  cinema: {
    src: cinemaStudioImg,
    alt: 'Estudio de producción audiovisual con cámara cinematográfica, iluminación suave, micrófono y storyboards',
    caption: 'Set audiovisual y montaje',
  },
  literary: {
    src: literaryStudioImg,
    alt: 'Escritorio literario con manuscrito abierto, notas editoriales y libros clásicos con luz cálida',
    caption: 'Escritura, estructura y edición',
  },
  business: {
    src: businessStudioImg,
    alt: 'Mesa de estrategia digital con modelo físico de embudo, gráficos de negocio y cuaderno analítico',
    caption: 'Modelo de negocio y métricas',
  },
};

function truncateSvgText(text: string, maxChars: number): string {
  const clean = text.trim();
  if (clean.length <= maxChars) return clean;
  return `${clean.slice(0, Math.max(1, maxChars - 1)).trim()}…`;
}

/**
 * Word-wraps text into at most `maxLines` lines of <= `maxCharsPerLine` characters
 * so SVG labels never collide or overflow their padded box boundaries.
 */
function wrapSvgText(text: string, maxCharsPerLine: number, maxLines = 2): string[] {
  const clean = text.trim().replace(/\s+/g, ' ');
  if (!clean) return [];
  if (clean.length <= maxCharsPerLine) return [clean];

  const words = clean.split(' ');
  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else if (!current) {
      lines.push(truncateSvgText(word, maxCharsPerLine));
      if (lines.length === maxLines) return lines;
    } else {
      lines.push(current);
      if (lines.length === maxLines - 1) {
        const rest = words.slice(i).join(' ');
        lines.push(truncateSvgText(rest, maxCharsPerLine));
        return lines;
      }
      current = word;
    }
  }
  if (current) lines.push(truncateSvgText(current, maxCharsPerLine));
  return lines.slice(0, maxLines);
}

interface EngineCanvasProps {
  diagram: ModuleVisualDiagram;
  activeIdx: number;
  onSelect: (index: number) => void;
  accentHex: string;
  idSuffix?: string;
}

function SvgMultilineText({
  lines,
  x,
  y,
  lineHeight,
  fill,
  fontSize,
  fontWeight = '600',
  fontFamily,
  textAnchor = 'middle',
}: {
  lines: string[];
  x: number;
  y: number;
  lineHeight: number;
  fill: string;
  fontSize: number;
  fontWeight?: string;
  fontFamily?: string;
  textAnchor?: 'start' | 'middle' | 'end';
}) {
  if (lines.length === 0) return null;
  const startY = lines.length === 1 ? y : y - ((lines.length - 1) * lineHeight) / 2;
  return (
    <text
      x={x}
      y={startY}
      textAnchor={textAnchor}
      fill={fill}
      fontSize={fontSize}
      fontWeight={fontWeight}
      fontFamily={fontFamily}
    >
      {lines.map((line, idx) => (
        <tspan key={idx} x={x} dy={idx === 0 ? 0 : lineHeight}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

/**
 * Renders a crisp domain-specific technical blueprint inside the central chamber
 * of `anatomy_blueprint_grid` so each discipline displays authentic geometry.
 */
function BlueprintCenterArtwork({
  theme,
  accentHex,
}: {
  theme: StudioPhotoTheme;
  accentHex: string;
}) {
  if (theme === 'stopmotion') {
    // Articulated ball-and-socket stop-motion armature with tie-down bolts
    return (
      <g>
        {/* Head & facial registration axis */}
        <circle cx="460" cy="126" r="24" fill="rgba(15,23,42,0.7)" stroke="rgba(226,232,240,0.62)" strokeWidth="1.5" />
        <line x1="444" y1="126" x2="476" y2="126" stroke={accentHex} strokeOpacity="0.65" strokeDasharray="2 2" />
        {/* Neck & spine rod */}
        <line x1="460" y1="150" x2="460" y2="232" stroke="rgba(226,232,240,0.75)" strokeWidth="3" />
        {/* Chest brass block */}
        <rect x="434" y="164" width="52" height="32" rx="5" fill="#101C3D" stroke={accentHex} strokeWidth="1.5" />
        <circle cx="444" cy="180" r="3" fill={accentHex} />
        <circle cx="476" cy="180" r="3" fill={accentHex} />
        {/* Pelvis & hip ball joints */}
        <rect x="438" y="220" width="44" height="22" rx="4" fill="#101C3D" stroke="rgba(226,232,240,0.58)" strokeWidth="1.4" />
        {/* Articulated arms */}
        <polyline points="434,174 404,200 398,236" fill="none" stroke="rgba(226,232,240,0.65)" strokeWidth="2.2" />
        <polyline points="486,174 516,200 522,236" fill="none" stroke="rgba(226,232,240,0.65)" strokeWidth="2.2" />
        <circle cx="404" cy="200" r="4.5" fill="#0B132B" stroke={accentHex} strokeWidth="1.5" />
        <circle cx="516" cy="200" r="4.5" fill="#0B132B" stroke={accentHex} strokeWidth="1.5" />
        {/* Articulated legs + tie-down baseplate */}
        <polyline points="446,242 440,276 436,304" fill="none" stroke="rgba(226,232,240,0.72)" strokeWidth="2.5" />
        <polyline points="474,242 480,276 484,304" fill="none" stroke="rgba(226,232,240,0.72)" strokeWidth="2.5" />
        <circle cx="440" cy="276" r="4.5" fill="#0B132B" stroke={accentHex} strokeWidth="1.5" />
        <circle cx="480" cy="276" r="4.5" fill="#0B132B" stroke={accentHex} strokeWidth="1.5" />
        <rect x="416" y="304" width="88" height="10" rx="2" fill="#0E1B3A" stroke={accentHex} strokeOpacity="0.7" />
      </g>
    );
  }

  if (theme === 'ai') {
    // Layered neural processing prism & attention routing matrix
    return (
      <g>
        <polygon points="460,100 526,154 526,254 460,308 394,254 394,154" fill="rgba(14,25,52,0.72)" stroke={accentHex} strokeOpacity="0.55" strokeWidth="1.5" />
        <polygon points="460,126 504,164 504,244 460,282 416,244 416,164" fill="none" stroke="rgba(226,232,240,0.34)" strokeDasharray="3 3" />
        {[150, 204, 258].map((ny, i) => (
          <g key={i}>
            <line x1="416" y1={ny} x2="504" y2={204} stroke="rgba(56,189,248,0.32)" strokeWidth="1.1" />
            <line x1="416" y1={204} x2="504" y2={ny} stroke="rgba(56,189,248,0.32)" strokeWidth="1.1" />
            <circle cx="416" cy={ny} r="5.5" fill="#0B132B" stroke="#E2E8F0" strokeWidth="1.4" />
            <circle cx="504" cy={ny} r="5.5" fill="#0B132B" stroke="#E2E8F0" strokeWidth="1.4" />
          </g>
        ))}
        <circle cx="460" cy="204" r="16" fill={accentHex} fillOpacity="0.22" stroke={accentHex} strokeWidth="1.8" />
        <circle cx="460" cy="204" r="5" fill="#FFFFFF" />
      </g>
    );
  }

  if (theme === 'design') {
    // Editorial Swiss modular grid & golden-ratio spiral geometry
    return (
      <g>
        <rect x="386" y="106" width="148" height="196" rx="4" fill="#0B1530" stroke="rgba(226,232,240,0.55)" strokeWidth="1.4" />
        {/* Modular column guides */}
        <line x1="435" y1="106" x2="435" y2="302" stroke="rgba(56,189,248,0.28)" strokeDasharray="3 3" />
        <line x1="485" y1="106" x2="485" y2="302" stroke="rgba(56,189,248,0.28)" strokeDasharray="3 3" />
        <line x1="386" y1="176" x2="534" y2="176" stroke="rgba(56,189,248,0.28)" strokeDasharray="3 3" />
        <line x1="386" y1="240" x2="534" y2="240" stroke="rgba(56,189,248,0.28)" strokeDasharray="3 3" />
        {/* Golden focal circle & typographic specimen blocks */}
        <circle cx="460" cy="176" r="44" fill="none" stroke={accentHex} strokeWidth="1.6" />
        <rect x="400" y="122" width="120" height="16" rx="2" fill={accentHex} fillOpacity="0.28" />
        <rect x="400" y="254" width="76" height="8" rx="2" fill="rgba(226,232,240,0.35)" />
        <rect x="400" y="270" width="104" height="6" rx="2" fill="rgba(226,232,240,0.2)" />
        <rect x="400" y="282" width="90" height="6" rx="2" fill="rgba(226,232,240,0.2)" />
      </g>
    );
  }

  if (theme === 'cinema') {
    // Cinema viewfinder with safe action/title zones and rule of thirds
    return (
      <g>
        <rect x="378" y="124" width="164" height="160" rx="6" fill="#0B1530" stroke="rgba(226,232,240,0.58)" strokeWidth="1.5" />
        <rect x="394" y="140" width="132" height="128" rx="3" fill="none" stroke={accentHex} strokeOpacity="0.6" strokeDasharray="4 3" />
        {/* Rule of thirds */}
        <line x1="432" y1="124" x2="432" y2="284" stroke="rgba(148,163,184,0.28)" />
        <line x1="488" y1="124" x2="488" y2="284" stroke="rgba(148,163,184,0.28)" />
        <line x1="378" y1="178" x2="542" y2="178" stroke="rgba(148,163,184,0.28)" />
        <line x1="378" y1="230" x2="542" y2="230" stroke="rgba(148,163,184,0.28)" />
        {/* Center optical reticle */}
        <circle cx="460" cy="204" r="24" fill="none" stroke={accentHex} strokeWidth="1.5" />
        <line x1="448" y1="204" x2="472" y2="204" stroke="#F8FAFC" strokeWidth="1.2" />
        <line x1="460" y1="192" x2="460" y2="216" stroke="#F8FAFC" strokeWidth="1.2" />
      </g>
    );
  }

  if (theme === 'literary') {
    // Open editorial manuscript spread with narrative spine
    return (
      <g>
        <path d="M 382 126 L 456 134 L 456 286 L 382 278 Z" fill="#0B1530" stroke="rgba(226,232,240,0.55)" strokeWidth="1.4" />
        <path d="M 538 126 L 464 134 L 464 286 L 538 278 Z" fill="#0D1938" stroke={accentHex} strokeOpacity="0.65" strokeWidth="1.4" />
        <line x1="460" y1="126" x2="460" y2="294" stroke={accentHex} strokeWidth="2" />
        {[154, 174, 194, 214, 234, 254].map((ly, i) => (
          <g key={i}>
            <line x1="396" y1={ly} x2="444" y2={ly + 4} stroke="rgba(226,232,240,0.28)" strokeWidth="2" />
            <line x1="476" y1={ly + 4} x2="524" y2={ly} stroke={i === 1 ? accentHex : 'rgba(226,232,240,0.32)'} strokeWidth="2" />
          </g>
        ))}
      </g>
    );
  }

  // Business: isometric strategic value block + dial indicators
  return (
    <g>
      <polygon points="460,108 532,148 460,188 388,148" fill={accentHex} fillOpacity="0.2" stroke={accentHex} strokeWidth="1.5" />
      <polygon points="388,148 460,188 460,282 388,242" fill="#0C1734" stroke="rgba(226,232,240,0.45)" strokeWidth="1.3" />
      <polygon points="532,148 460,188 460,282 532,242" fill="#102046" stroke="rgba(226,232,240,0.45)" strokeWidth="1.3" />
      <line x1="460" y1="188" x2="460" y2="282" stroke={accentHex} strokeWidth="1.6" />
      <circle cx="460" cy="148" r="14" fill="#060B18" stroke={accentHex} strokeWidth="1.6" />
      <circle cx="460" cy="148" r="4" fill="#FFFFFF" />
    </g>
  );
}

function InteractiveSvgEngine({
  diagram,
  activeIdx,
  onSelect,
  accentHex,
  idSuffix = 'main',
}: EngineCanvasProps) {
  const nodes = diagram.nodes;
  const uid = `${diagram.id.replace(/[^a-z0-9]/gi, '')}_${idSuffix}`;
  const unitLabel =
    diagram.visualParams?.unitLabel ?? VISUAL_ENGINE_LABELS[diagram.engine].toUpperCase();

  const renderDraftingFrame = (rightMeta?: string) => (
    <>
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#091126" />
          <stop offset="55%" stopColor="#070D1D" />
          <stop offset="100%" stopColor="#050914" />
        </linearGradient>
        <linearGradient id={`accent-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={accentHex} stopOpacity="0.98" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id={`area-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accentHex} stopOpacity="0.34" />
          <stop offset="100%" stopColor={accentHex} stopOpacity="0.02" />
        </linearGradient>
        <radialGradient id={`halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accentHex} stopOpacity="0.28" />
          <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
        </radialGradient>
        <pattern id={`grid-minor-${uid}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M 16 0 L 0 0 0 16"
            fill="none"
            stroke="rgba(148,163,184,0.05)"
            strokeWidth="0.7"
          />
        </pattern>
        <pattern id={`grid-major-${uid}`} width="64" height="64" patternUnits="userSpaceOnUse">
          <rect width="64" height="64" fill={`url(#grid-minor-${uid})`} />
          <path
            d="M 64 0 L 0 0 0 64"
            fill="none"
            stroke="rgba(148,163,184,0.1)"
            strokeWidth="0.85"
          />
        </pattern>
        <filter id={`glow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <marker
          id={`arrow-muted-${uid}`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="rgba(148,163,184,0.68)" />
        </marker>
        <marker
          id={`arrow-active-${uid}`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={accentHex} />
        </marker>
      </defs>

      {/* Outer plate + dual-scale engineering grid */}
      <rect width="920" height="380" rx="14" fill={`url(#bg-${uid})`} />
      <rect width="920" height="380" rx="14" fill={`url(#grid-major-${uid})`} />
      <rect
        x="1"
        y="1"
        width="918"
        height="378"
        rx="13"
        fill="none"
        stroke="rgba(226,232,240,0.1)"
      />

      {/* Architectural registration corners */}
      <g stroke={accentHex} strokeOpacity="0.45" strokeWidth="1.2" fill="none">
        <path d="M 12 24 L 12 12 L 24 12" />
        <path d="M 896 12 L 908 12 L 908 24" />
        <path d="M 12 356 L 12 368 L 24 368" />
        <path d="M 896 368 L 908 368 L 908 356" />
      </g>

      {/* Top technical header bar (y: 0..44 — strictly separated from diagram stage y >= 56) */}
      <rect x="2" y="2" width="916" height="42" rx="12" fill="rgba(11,19,43,0.72)" />
      <line x1="16" y1="44" x2="904" y2="44" stroke="rgba(148,163,184,0.18)" />
      <rect x="28" y="18" width="8" height="8" rx="2" fill={accentHex} />
      <text
        x="44"
        y="26"
        fill="#CBD5E1"
        fontSize="11"
        fontFamily="monospace"
        fontWeight="600"
        letterSpacing="1.1"
      >
        {truncateSvgText(unitLabel, 50)}
      </text>
      <text
        x="892"
        y="26"
        textAnchor="end"
        fill={accentHex}
        fontSize="10.5"
        fontFamily="monospace"
        fontWeight="600"
      >
        {truncateSvgText(
          rightMeta ??
            `${VISUAL_ENGINE_LABELS[diagram.engine].toUpperCase()} · ${activeIdx + 1}/${nodes.length}`,
          32
        )}
      </text>
    </>
  );

  // =========================================================================
  // 1. TIMELINE / CADENCE FILMSTRIP (Supports 4 or 5 frames cleanly)
  // =========================================================================
  if (diagram.engine === 'timeline_cadence_strip') {
    const count = nodes.length;
    const trackX = 36;
    const trackW = 848;
    const slotW = trackW / count;
    const cellGap = count > 4 ? 10 : 14;
    const activeCenterX = trackX + activeIdx * slotW + slotW / 2;

    return (
      <svg
        viewBox="0 0 920 380"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Diagrama interactivo de línea de tiempo: ${diagram.title}`}
      >
        {renderDraftingFrame(
          `${diagram.visualParams?.leftLabel ?? 'INICIO'} → ${diagram.visualParams?.rightLabel ?? 'CIERRE'}`
        )}

        {/* Filmstrip outer housing */}
        <rect
          x="26"
          y="74"
          width="868"
          height="226"
          rx="10"
          fill="#0A1228"
          stroke="rgba(148,163,184,0.22)"
        />
        {/* Top & bottom sprocket rails */}
        <rect x="26" y="74" width="868" height="24" rx="8" fill="#050914" />
        <rect x="26" y="276" width="868" height="24" rx="8" fill="#050914" />
        <line x1="26" y1="98" x2="894" y2="98" stroke="rgba(148,163,184,0.16)" />
        <line x1="26" y1="276" x2="894" y2="276" stroke="rgba(148,163,184,0.16)" />

        {/* Sprocket perforations */}
        {Array.from({ length: 24 }).map((_, i) => {
          const sx = 38 + i * 35.5;
          return (
            <g key={i}>
              <rect x={sx} y="81" width="16" height="10" rx="2" fill="rgba(226,232,240,0.2)" />
              <rect x={sx} y="283" width="16" height="10" rx="2" fill="rgba(226,232,240,0.2)" />
            </g>
          );
        })}

        {/* Non-obstructive top & bottom playhead indicators */}
        <polygon
          points={`${activeCenterX - 8},56 ${activeCenterX + 8},56 ${activeCenterX},69`}
          fill={accentHex}
          filter={`url(#glow-${uid})`}
        />
        <polygon
          points={`${activeCenterX - 7},322 ${activeCenterX + 7},322 ${activeCenterX},308`}
          fill={accentHex}
        />

        {/* Interactive frame cells */}
        {nodes.map((node, idx) => {
          const x = trackX + idx * slotW + cellGap / 2;
          const w = slotW - cellGap;
          const isActive = idx === activeIdx;
          const labelLines = wrapSvgText(node.label, count > 4 ? 17 : 21, 2);
          const metricLines = wrapSvgText(node.shortMetric ?? '', count > 4 ? 16 : 20, 2);
          const cadenceBars = [0.45, 0.82, 0.6, 0.95, 0.52, 0.76, 0.4];

          return (
            <g
              key={node.id}
              onClick={() => onSelect(idx)}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`Seleccionar ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(idx);
                }
              }}
            >
              <rect
                x={x}
                y="106"
                width={w}
                height="162"
                rx="9"
                fill={isActive ? 'rgba(22,36,74,0.92)' : 'rgba(12,19,40,0.88)'}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.24)'}
                strokeWidth={isActive ? 2.2 : 1}
              />

              {/* Top accent bar on active cell */}
              {isActive && (
                <rect x={x + 12} y="106" width={w - 24} height="3" rx="1.5" fill={accentHex} />
              )}

              {/* Frame code header */}
              <rect
                x={x + 12}
                y="116"
                width={w - 24}
                height="22"
                rx="5"
                fill={isActive ? accentHex : 'rgba(148,163,184,0.12)'}
                fillOpacity={isActive ? 0.18 : 1}
              />
              <text
                x={x + w / 2}
                y="131"
                textAnchor="middle"
                fill={isActive ? accentHex : '#CBD5E1'}
                fontSize="10.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                {truncateSvgText(node.code, 10)}
              </text>

              {/* Micro cadence waveform visual (purely in y=146..168, zero text collision) */}
              <g opacity={isActive ? 0.9 : 0.45}>
                {cadenceBars.map((bar, bi) => {
                  const barCount = cadenceBars.length;
                  const usableW = Math.min(w - 36, 96);
                  const barStart = x + (w - usableW) / 2;
                  const bx = barStart + (bi * usableW) / barCount;
                  const bh = Math.round(bar * 18);
                  return (
                    <rect
                      key={bi}
                      x={bx}
                      y={166 - bh}
                      width="6"
                      height={bh}
                      rx="2"
                      fill={isActive ? accentHex : '#64748B'}
                    />
                  );
                })}
              </g>

              {/* 2-line wrapped title */}
              <SvgMultilineText
                lines={labelLines}
                x={x + w / 2}
                y={198}
                lineHeight={16}
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize={12}
                fontWeight="700"
              />

              {/* Subtle divider + wrapped metric */}
              <line
                x1={x + 16}
                y1="224"
                x2={x + w - 16}
                y2="224"
                stroke="rgba(148,163,184,0.16)"
              />
              <SvgMultilineText
                lines={metricLines}
                x={x + w / 2}
                y={246}
                lineHeight={13}
                fill={isActive ? accentHex : '#94A3B8'}
                fontSize={10}
                fontWeight="600"
                fontFamily="monospace"
              />
            </g>
          );
        })}

        {/* Graduated bottom timecode ruler */}
        <line x1="36" y1="334" x2="884" y2="334" stroke="rgba(148,163,184,0.34)" />
        {Array.from({ length: 21 }).map((_, i) => {
          const rx = 36 + i * (848 / 20);
          const isMajor = i % 5 === 0;
          return (
            <line
              key={i}
              x1={rx}
              y1={isMajor ? '327' : '330'}
              x2={rx}
              y2={isMajor ? '342' : '338'}
              stroke={isMajor ? 'rgba(226,232,240,0.5)' : 'rgba(148,163,184,0.28)'}
            />
          );
        })}
        <text
          x="460"
          y="362"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="10.5"
          fontFamily="monospace"
          letterSpacing="0.8"
        >
          SELECCIONA CUALQUIER FOTOGRAMA O ETAPA PARA INSPECCIONAR SU FUNCIÓN TÉCNICA
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 2. OPTICAL CAMERA RIG & DEPTH OF FIELD
  // =========================================================================
  if (diagram.engine === 'optical_camera_rig') {
    const beaconXs = [254, 416, 580, 766];
    const cardW = 198;
    const cardGap = 18;
    const cardStartX = 37;

    return (
      <svg
        viewBox="0 0 920 380"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Esquema óptico de cámara: ${diagram.title}`}
      >
        {renderDraftingFrame()}

        {/* Optical bench background zone (y=58..228) */}
        <rect
          x="28"
          y="58"
          width="864"
          height="168"
          rx="10"
          fill="rgba(9,16,36,0.75)"
          stroke="rgba(148,163,184,0.16)"
        />

        {/* Optical cone of light radiating from front lens element */}
        <polygon
          points="192,124 876,66 876,216 192,158"
          fill={`url(#area-${uid})`}
          stroke="rgba(56,189,248,0.22)"
          strokeDasharray="5 4"
        />
        {/* Marginal optical rays & central optical axis */}
        <line x1="192" y1="141" x2="880" y2="141" stroke="rgba(226,232,240,0.22)" strokeDasharray="6 4" />
        <line x1="192" y1="128" x2="876" y2="96" stroke={accentHex} strokeOpacity="0.2" />
        <line x1="192" y1="154" x2="876" y2="186" stroke={accentHex} strokeOpacity="0.2" />

        {/* Detailed Cinema Camera Body + Matte Box + Glass Lens (x=42..192) */}
        <g>
          {/* Top viewfinder & handle */}
          <rect x="64" y="88" width="54" height="14" rx="4" fill="#1E293B" stroke="rgba(226,232,240,0.34)" />
          <rect x="46" y="102" width="96" height="78" rx="8" fill="#111B36" stroke="rgba(226,232,240,0.42)" strokeWidth="1.5" />
          {/* Sensor plane indicator inside body */}
          <line x1="66" y1="114" x2="66" y2="168" stroke={accentHex} strokeWidth="2.5" />
          <text x="98" y="145" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            SENSOR
          </text>
          {/* Lens barrel + focus ring + front glass */}
          <rect x="142" y="114" width="32" height="54" rx="4" fill="#0B132B" stroke={accentHex} strokeWidth="1.5" />
          <line x1="154" y1="116" x2="154" y2="166" stroke="rgba(226,232,240,0.24)" strokeDasharray="2 2" />
          <polygon points="174,110 192,104 192,178 174,172" fill="#0E1A38" stroke="rgba(226,232,240,0.35)" />
          <ellipse cx="192" cy="141" rx="4.5" ry="30" fill="#38BDF8" fillOpacity="0.42" />
        </g>

        {/* Sharp Depth of Field (DOF) Focal Zone — sits strictly above cards */}
        <rect
          x="508"
          y="68"
          width="144"
          height="148"
          rx="8"
          fill={accentHex}
          fillOpacity="0.09"
          stroke={accentHex}
          strokeOpacity="0.58"
          strokeDasharray="5 3"
        />
        <text
          x="580"
          y="85"
          textAnchor="middle"
          fill={accentHex}
          fontSize="9.5"
          fontFamily="monospace"
          fontWeight="700"
          letterSpacing="0.8"
        >
          PLANO FOCAL NÍTIDO
        </text>

        {/* Distance tick scale at bottom of optical bench */}
        {[
          { x: 254, t: '0.4m' },
          { x: 416, t: '1.2m' },
          { x: 580, t: '2.4m' },
          { x: 766, t: '∞' },
        ].map((mark, i) => (
          <g key={i}>
            <line x1={mark.x} y1="212" x2={mark.x} y2="224" stroke="rgba(148,163,184,0.45)" />
            <text x={mark.x + 8} y="220" fill="#94A3B8" fontSize="9" fontFamily="monospace">
              {mark.t}
            </text>
          </g>
        ))}

        {/* Interactive Optical Beacons + Cleanly Separated Station Cards Below */}
        {nodes.slice(0, 4).map((node, idx) => {
          const bx = beaconXs[idx] ?? beaconXs[3];
          const cx = cardStartX + idx * (cardW + cardGap);
          const cardCenterX = cx + cardW / 2;
          const isActive = idx === activeIdx;
          const labelLines = wrapSvgText(node.label, 21, 2);

          return (
            <g
              key={node.id}
              onClick={() => onSelect(idx)}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`Inspeccionar ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(idx);
                }
              }}
            >
              {/* Crisp elbow connector from beacon on optical axis to lower station card */}
              <path
                d={`M ${bx} 165 L ${bx} 234 L ${cardCenterX} 234 L ${cardCenterX} 248`}
                fill="none"
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.34)'}
                strokeWidth={isActive ? 2 : 1.2}
              />

              {/* Beacon node along optical axis */}
              {isActive && <circle cx={bx} cy="141" r="34" fill={`url(#halo-${uid})`} />}
              <circle
                cx={bx}
                cy="141"
                r={isActive ? 23 : 19}
                fill={isActive ? accentHex : '#0D1733'}
                fillOpacity={isActive ? 0.26 : 0.96}
                stroke={isActive ? accentHex : 'rgba(226,232,240,0.45)'}
                strokeWidth={isActive ? 2.4 : 1.3}
              />
              <text
                x={bx}
                y="146"
                textAnchor="middle"
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize="12"
                fontFamily="monospace"
                fontWeight="700"
              >
                {truncateSvgText(node.code, 4)}
              </text>

              {/* Station Card (y=248..356 — zero overlap with optical bench) */}
              <rect
                x={cx}
                y="248"
                width={cardW}
                height="108"
                rx="10"
                fill={isActive ? 'rgba(22,36,74,0.92)' : 'rgba(11,18,38,0.92)'}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.24)'}
                strokeWidth={isActive ? 2.2 : 1}
              />
              <rect
                x={cx + 12}
                y="258"
                width="36"
                height="19"
                rx="4"
                fill={isActive ? accentHex : 'rgba(148,163,184,0.16)'}
              />
              <text
                x={cx + 30}
                y="271"
                textAnchor="middle"
                fill={isActive ? '#050914' : '#CBD5E1'}
                fontSize="10"
                fontFamily="monospace"
                fontWeight="700"
              >
                {truncateSvgText(node.code, 4)}
              </text>
              <text
                x={cx + cardW - 12}
                y="271"
                textAnchor="end"
                fill="#64748B"
                fontSize="9.5"
                fontFamily="monospace"
              >
                0{idx + 1}
              </text>

              <SvgMultilineText
                lines={labelLines}
                x={cx + 12}
                y={299}
                lineHeight={15}
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize={12}
                fontWeight="700"
                textAnchor="start"
              />

              <line
                x1={cx + 12}
                y1="326"
                x2={cx + cardW - 12}
                y2="326"
                stroke="rgba(148,163,184,0.14)"
              />
              <text
                x={cx + 12}
                y="343"
                fill={isActive ? accentHex : '#94A3B8'}
                fontSize="10"
                fontFamily="monospace"
              >
                {truncateSvgText(node.shortMetric ?? '', 23)}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  // =========================================================================
  // 3. STUDIO STAGE BLUEPRINT (CENITAL ARCHITECTURAL FLOOR PLAN)
  // =========================================================================
  if (diagram.engine === 'studio_stage_blueprint') {
    const cards = [
      { x: 32, y: 74, side: 'left' as const, portX: 294, portY: 126, ringX: 424, ringY: 174 },
      { x: 626, y: 74, side: 'right' as const, portX: 626, portY: 126, ringX: 496, ringY: 174 },
      { x: 32, y: 222, side: 'left' as const, portX: 294, portY: 274, ringX: 424, ringY: 234 },
      { x: 626, y: 222, side: 'right' as const, portX: 626, portY: 274, ringX: 496, ringY: 234 },
    ];
    const cardW = 262;
    const cardH = 104;

    return (
      <svg
        viewBox="0 0 920 380"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Plano cenital de estudio: ${diagram.title}`}
      >
        {renderDraftingFrame()}

        {/* Central Studio Floor Plan (x=336..584 — 42px separation from side cards) */}
        <rect
          x="336"
          y="68"
          width="248"
          height="266"
          rx="12"
          fill="#091229"
          stroke="rgba(148,163,184,0.28)"
          strokeDasharray="6 4"
        />

        {/* Curved cyclorama backdrop */}
        <path
          d="M 366 106 Q 460 80 554 106"
          fill="none"
          stroke="rgba(226,232,240,0.34)"
          strokeWidth="2.2"
        />
        <text
          x="460"
          y="118"
          textAnchor="middle"
          fill="#64748B"
          fontSize="9"
          fontFamily="monospace"
          letterSpacing="1.2"
        >
          CICLORAMA / FONDO
        </text>

        {/* Subtle ambient cone from active station toward stage center */}
        {(() => {
          const st = cards[activeIdx] ?? cards[0];
          const beamBaseX = st.side === 'left' ? 344 : 576;
          const beamBaseY = st.portY;
          return (
            <polygon
              points={`${beamBaseX},${beamBaseY} 444,174 476,234`}
              fill={accentHex}
              fillOpacity="0.11"
            />
          );
        })()}

        {/* Crosshair optical axes inside stage */}
        <line x1="460" y1="126" x2="460" y2="286" stroke="rgba(56,189,248,0.2)" strokeDasharray="3 3" />
        <line x1="364" y1="204" x2="556" y2="204" stroke="rgba(56,189,248,0.2)" strokeDasharray="3 3" />

        {/* Central Turntable / Subject Target */}
        <circle cx="460" cy="204" r="52" fill={accentHex} fillOpacity="0.07" stroke={accentHex} strokeOpacity="0.5" />
        <circle cx="460" cy="204" r="24" fill="#0F1C3D" stroke="#F8FAFC" strokeWidth="1.5" />
        <text x="460" y="208" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="700">
          SET
        </text>

        {/* Camera Tripod Emblem at bottom of stage */}
        <g transform="translate(460, 294)">
          <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#132042" stroke={accentHex} strokeWidth="1.2" />
          <polygon points="-7,-8 7,-8 4,-15 -4,-15" fill={accentHex} fillOpacity="0.7" />
          <text x="0" y="24" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">
            EJE DE CÁMARA
          </text>
        </g>

        {/* Station cards & clean perimeter beams */}
        {nodes.slice(0, 4).map((node, idx) => {
          const c = cards[idx] ?? cards[0];
          const isActive = idx === activeIdx;
          const labelLines = wrapSvgText(node.label, 25, 2);

          return (
            <g
              key={node.id}
              onClick={() => onSelect(idx)}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`Inspeccionar ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(idx);
                }
              }}
            >
              {/* Clean elbow connector from card inner edge to turntable perimeter */}
              <path
                d={`M ${c.portX} ${c.portY} L ${c.side === 'left' ? 320 : 600} ${c.portY} L ${c.ringX} ${c.ringY}`}
                fill="none"
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.34)'}
                strokeWidth={isActive ? 2.2 : 1.2}
                strokeDasharray={isActive ? undefined : '4 3'}
              />
              <circle
                cx={c.ringX}
                cy={c.ringY}
                r={isActive ? 5.5 : 4}
                fill={isActive ? accentHex : '#64748B'}
              />

              <rect
                x={c.x}
                y={c.y}
                width={cardW}
                height={cardH}
                rx="10"
                fill={isActive ? 'rgba(22,36,74,0.94)' : 'rgba(11,18,38,0.92)'}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.26)'}
                strokeWidth={isActive ? 2.2 : 1}
              />

              <rect
                x={c.x + 14}
                y={c.y + 12}
                width="38"
                height="20"
                rx="5"
                fill={isActive ? accentHex : 'rgba(148,163,184,0.16)'}
              />
              <text
                x={c.x + 33}
                y={c.y + 26}
                textAnchor="middle"
                fill={isActive ? '#050914' : '#CBD5E1'}
                fontSize="10"
                fontFamily="monospace"
                fontWeight="700"
              >
                {truncateSvgText(node.code, 4)}
              </text>
              <text
                x={c.x + 60}
                y={c.y + 26}
                fill={isActive ? accentHex : '#94A3B8'}
                fontSize="10"
                fontFamily="monospace"
              >
                {truncateSvgText(node.shortMetric ?? '', 24)}
              </text>

              <SvgMultilineText
                lines={labelLines}
                x={c.x + 14}
                y={c.y + 66}
                lineHeight={17}
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize={13}
                fontWeight="700"
                textAnchor="start"
              />
            </g>
          );
        })}

        <text
          x="460"
          y="362"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="10"
          fontFamily="monospace"
          letterSpacing="0.8"
        >
          PLANO CENITAL · CONTROL ESPACIAL, ILUMINACIÓN Y COBERTURA DE CÁMARA
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 4. ANATOMY BLUEPRINT GRID (DOMAIN-MATCHED TECHNICAL SCHEMATIC)
  // =========================================================================
  if (diagram.engine === 'anatomy_blueprint_grid') {
    const callouts = [
      { bx: 32, by: 76, side: 'left' as const, anchorX: 418, anchorY: 148 },
      { bx: 624, by: 76, side: 'right' as const, anchorX: 502, anchorY: 148 },
      { bx: 32, by: 226, side: 'left' as const, anchorX: 418, anchorY: 258 },
      { bx: 624, by: 226, side: 'right' as const, anchorX: 502, anchorY: 258 },
    ];
    const cardW = 264;
    const cardH = 106;

    return (
      <svg
        viewBox="0 0 920 380"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Plano técnico constructivo: ${diagram.title}`}
      >
        {renderDraftingFrame()}

        {/* Central Technical Blueprint Chamber */}
        <rect
          x="336"
          y="68"
          width="248"
          height="274"
          rx="10"
          fill="#081229"
          stroke={accentHex}
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        {/* Precision caliper ruler ticks inside chamber */}
        <line x1="460" y1="74" x2="460" y2="336" stroke="rgba(56,189,248,0.16)" strokeDasharray="3 3" />
        <line x1="344" y1="204" x2="576" y2="204" stroke="rgba(56,189,248,0.16)" strokeDasharray="3 3" />
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={i}
            x1="342"
            y1={96 + i * 26}
            x2={i % 2 === 0 ? '352' : '348'}
            y2={96 + i * 26}
            stroke="rgba(148,163,184,0.34)"
          />
        ))}
        <text
          x="460"
          y="88"
          textAnchor="middle"
          fill="#64748B"
          fontSize="9"
          fontFamily="monospace"
          letterSpacing="1.1"
        >
          ESQUEMA CONSTRUCTIVO · ESCALA 1:1
        </text>

        <BlueprintCenterArtwork theme={diagram.studioTheme} accentHex={accentHex} />

        {/* 4 Engineering Callout Cards */}
        {nodes.slice(0, 4).map((node, idx) => {
          const c = callouts[idx] ?? callouts[0];
          const isActive = idx === activeIdx;
          const edgeX = c.side === 'left' ? c.bx + cardW : c.bx;
          const midY = c.by + cardH / 2;
          const elbowX = c.side === 'left' ? 320 : 600;
          const labelLines = wrapSvgText(node.label, 25, 2);

          return (
            <g
              key={node.id}
              onClick={() => onSelect(idx)}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`Inspeccionar ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(idx);
                }
              }}
            >
              <path
                d={`M ${edgeX} ${midY} L ${elbowX} ${midY} L ${c.anchorX} ${c.anchorY}`}
                fill="none"
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.36)'}
                strokeWidth={isActive ? 2.2 : 1.2}
              />
              <circle
                cx={c.anchorX}
                cy={c.anchorY}
                r={isActive ? 6.5 : 4.5}
                fill={isActive ? accentHex : '#64748B'}
                stroke="#050914"
                strokeWidth="1.5"
              />

              <rect
                x={c.bx}
                y={c.by}
                width={cardW}
                height={cardH}
                rx="10"
                fill={isActive ? 'rgba(22,36,74,0.94)' : 'rgba(11,18,38,0.92)'}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.26)'}
                strokeWidth={isActive ? 2.2 : 1}
              />
              <rect
                x={c.bx + 14}
                y={c.by + 12}
                width="34"
                height="20"
                rx="5"
                fill={isActive ? accentHex : 'rgba(148,163,184,0.16)'}
              />
              <text
                x={c.bx + 31}
                y={c.by + 26}
                textAnchor="middle"
                fill={isActive ? '#050914' : '#CBD5E1'}
                fontSize="10.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                {truncateSvgText(node.code, 4)}
              </text>
              <text
                x={c.bx + 56}
                y={c.by + 26}
                fill={isActive ? accentHex : '#94A3B8'}
                fontSize="10"
                fontFamily="monospace"
              >
                {truncateSvgText(node.shortMetric ?? '', 24)}
              </text>

              <SvgMultilineText
                lines={labelLines}
                x={c.bx + 14}
                y={c.by + 66}
                lineHeight={17}
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize={13}
                fontWeight="700"
                textAnchor="start"
              />
            </g>
          );
        })}
      </svg>
    );
  }

  // =========================================================================
  // 5. SPLIT COMPARISON LENS (BEFORE / AFTER — ZERO HORIZONTAL COLLISION)
  // =========================================================================
  if (diagram.engine === 'split_comparison_lens') {
    return (
      <svg
        viewBox="0 0 920 380"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Comparador óptico: ${diagram.title}`}
      >
        {renderDraftingFrame()}

        {/* Left container (Error / Raw approach) */}
        <rect
          x="28"
          y="60"
          width="408"
          height="296"
          rx="12"
          fill="#140F1F"
          stroke="rgba(248,113,113,0.28)"
        />
        <text x="44" y="83" fill="#FCA5A5" fontSize="11" fontFamily="monospace" fontWeight="700">
          ✕ {truncateSvgText(diagram.visualParams?.leftLabel ?? 'PRÁCTICA SIN CALIBRAR', 36)}
        </text>
        <line x1="40" y1="92" x2="424" y2="92" stroke="rgba(248,113,113,0.2)" />

        {/* Right container (Calibrated Pro standard) */}
        <rect
          x="484"
          y="60"
          width="408"
          height="296"
          rx="12"
          fill="#08162E"
          stroke={accentHex}
          strokeOpacity="0.48"
        />
        <text x="500" y="83" fill={accentHex} fontSize="11" fontFamily="monospace" fontWeight="700">
          ✓ {truncateSvgText(diagram.visualParams?.rightLabel ?? 'ESTÁNDAR PROFESIONAL', 36)}
        </text>
        <line x1="496" y1="92" x2="880" y2="92" stroke="rgba(56,189,248,0.22)" />

        {/* Center Optical Split Loupe (48px clear channel: x=436..484) */}
        <line x1="460" y1="58" x2="460" y2="358" stroke={accentHex} strokeWidth="2" />
        <circle cx="460" cy="216" r="17" fill="#070D1D" stroke={accentHex} strokeWidth="2" />
        <text x="460" y="220" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="monospace">
          ⇄
        </text>

        {/* 4 Cleanly Stacked Comparison Rows */}
        {nodes.slice(0, 4).map((node, idx) => {
          const y = 104 + idx * 61;
          const isActive = idx === activeIdx;
          const pitfallLines = wrapSvgText(node.commonPitfall, 46, 2);

          return (
            <g
              key={node.id}
              onClick={() => onSelect(idx)}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`Comparar ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(idx);
                }
              }}
            >
              {/* Left pitfall card */}
              <rect
                x="40"
                y={y}
                width="384"
                height="53"
                rx="8"
                fill={isActive ? 'rgba(248,113,113,0.16)' : 'rgba(255,255,255,0.03)'}
                stroke={isActive ? '#F87171' : 'rgba(248,113,113,0.2)'}
                strokeWidth={isActive ? 1.8 : 1}
              />
              <SvgMultilineText
                lines={pitfallLines}
                x={54}
                y={y + 27}
                lineHeight={15}
                fill={isActive ? '#FEE2E2' : '#CBD5E1'}
                fontSize={11.2}
                fontWeight="500"
                textAnchor="start"
              />

              {/* Right calibrated standard card (2 distinct vertical rows — NEVER overlaps!) */}
              <rect
                x="496"
                y={y}
                width="384"
                height="53"
                rx="8"
                fill={isActive ? 'rgba(24,42,84,0.94)' : 'rgba(13,22,46,0.85)'}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.25)'}
                strokeWidth={isActive ? 2 : 1}
              />
              <rect
                x="506"
                y={y + 10}
                width="36"
                height="33"
                rx="6"
                fill={isActive ? accentHex : 'rgba(148,163,184,0.14)'}
              />
              <text
                x="524"
                y={y + 31}
                textAnchor="middle"
                fill={isActive ? '#050914' : '#E2E8F0'}
                fontSize="10.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                {truncateSvgText(node.code, 4)}
              </text>
              <text
                x="554"
                y={y + 23}
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize="12.5"
                fontWeight="700"
              >
                {truncateSvgText(node.label, 35)}
              </text>
              <text
                x="554"
                y={y + 42}
                fill={isActive ? accentHex : '#94A3B8'}
                fontSize="10.2"
                fontFamily="monospace"
              >
                {truncateSvgText(node.shortMetric ?? 'Parámetro calibrado', 38)}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  // =========================================================================
  // 6. AUDIO MIX CONSOLE & MASTER LUFS BRIDGE
  // =========================================================================
  if (diagram.engine === 'audio_mix_console') {
    const faderLevels = [0.82, 0.64, 0.36, 0.54];
    const chW = 154;
    const chGap = 14;

    return (
      <svg
        viewBox="0 0 920 380"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Consola de mezcla sonora: ${diagram.title}`}
      >
        {renderDraftingFrame()}

        {/* 4 Console Channel Strips */}
        {nodes.slice(0, 4).map((node, idx) => {
          const x = 30 + idx * (chW + chGap);
          const isActive = idx === activeIdx;
          const level = faderLevels[idx] ?? 0.6;
          const faderY = 228 - level * 102;
          const labelLines = wrapSvgText(node.label, 16, 2);

          return (
            <g
              key={node.id}
              onClick={() => onSelect(idx)}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`Inspeccionar canal ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(idx);
                }
              }}
            >
              <rect
                x={x}
                y="62"
                width={chW}
                height="294"
                rx="10"
                fill={isActive ? 'rgba(22,36,74,0.9)' : '#0A1226'}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.24)'}
                strokeWidth={isActive ? 2.2 : 1}
              />

              {/* Top channel code + Pan/Trim rotary knob */}
              <text
                x={x + 14}
                y="84"
                fill={isActive ? accentHex : '#CBD5E1'}
                fontSize="11"
                fontFamily="monospace"
                fontWeight="700"
              >
                {truncateSvgText(node.code, 5)}
              </text>
              <circle cx={x + chW - 26} cy="80" r="12" fill="#060B18" stroke="rgba(148,163,184,0.45)" strokeWidth="1.2" />
              <line
                x1={x + chW - 26}
                y1="80"
                x2={x + chW - 26 + Math.cos(-1.1 + idx * 0.65) * 9}
                y2={80 + Math.sin(-1.1 + idx * 0.65) * 9}
                stroke={isActive ? accentHex : '#E2E8F0'}
                strokeWidth="2"
              />
              <line x1={x + 12} y1="100" x2={x + chW - 12} y2="100" stroke="rgba(148,163,184,0.14)" />

              {/* dB Scale ticks */}
              {['+6', '0', '-6', '-12', '-∞'].map((db, ti) => (
                <text
                  key={db}
                  x={x + 16}
                  y={122 + ti * 28}
                  fill="#64748B"
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  {db}
                </text>
              ))}

              {/* Fader rail + brushed cap */}
              <rect x={x + 54} y="114" width="8" height="128" rx="4" fill="#050814" stroke="rgba(148,163,184,0.28)" />
              <rect
                x={x + 40}
                y={faderY}
                width="36"
                height="18"
                rx="4"
                fill={isActive ? accentHex : '#CBD5E1'}
                stroke="#050914"
              />
              <line x1={x + 45} y1={faderY + 9} x2={x + 71} y2={faderY + 9} stroke="#050914" strokeWidth="2" />

              {/* 12-Segment LED VU Meter */}
              {Array.from({ length: 12 }).map((_, b) => {
                const barY = 234 - b * 10.5;
                const lit = b / 12 <= level;
                const barColor = b >= 10 ? '#F87171' : b >= 7 ? '#FBBF24' : '#34D399';
                return (
                  <rect
                    key={b}
                    x={x + 98}
                    y={barY}
                    width="34"
                    height="6.5"
                    rx="1.5"
                    fill={lit ? barColor : 'rgba(148,163,184,0.12)'}
                  />
                );
              })}

              {/* Scribble Strip Panel (y=256..346) */}
              <rect
                x={x + 8}
                y="256"
                width={chW - 16}
                height="90"
                rx="7"
                fill="#060B18"
                stroke="rgba(148,163,184,0.18)"
              />
              <SvgMultilineText
                lines={labelLines}
                x={x + chW / 2}
                y={285}
                lineHeight={15}
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize={11.5}
                fontWeight="700"
              />
              <line x1={x + 18} y1="312" x2={x + chW - 18} y2="312" stroke="rgba(148,163,184,0.14)" />
              <text
                x={x + chW / 2}
                y="332"
                textAnchor="middle"
                fill={isActive ? accentHex : '#94A3B8'}
                fontSize="10"
                fontFamily="monospace"
              >
                {truncateSvgText(node.shortMetric ?? '', 17)}
              </text>
            </g>
          );
        })}

        {/* Master Stereo LUFS Bridge (x=706..890) */}
        <rect
          x="706"
          y="62"
          width="184"
          height="294"
          rx="10"
          fill="#070E22"
          stroke="rgba(56,189,248,0.45)"
          strokeWidth="1.4"
        />
        <text x="798" y="86" textAnchor="middle" fill="#38BDF8" fontSize="11.5" fontFamily="monospace" fontWeight="700">
          MASTER BUS · LUFS
        </text>
        <line x1="720" y1="100" x2="876" y2="100" stroke="rgba(56,189,248,0.2)" />

        {/* Stereo L/R columns */}
        <rect x="756" y="116" width="24" height="132" rx="4" fill="#040712" />
        <rect x="816" y="116" width="24" height="132" rx="4" fill="#040712" />
        <rect x="756" y="152" width="24" height="96" rx="4" fill={`url(#accent-${uid})`} />
        <rect x="816" y="158" width="24" height="90" rx="4" fill={`url(#accent-${uid})`} />
        <line x1="734" y1="152" x2="862" y2="152" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="3 2" />
        <text x="798" y="144" textAnchor="middle" fill="#FBBF24" fontSize="9" fontFamily="monospace" fontWeight="700">
          TARGET
        </text>
        <text x="768" y="264" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
          L
        </text>
        <text x="828" y="264" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
          R
        </text>

        <rect x="722" y="278" width="152" height="64" rx="7" fill="#050914" stroke="rgba(56,189,248,0.25)" />
        <text x="798" y="304" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontFamily="monospace" fontWeight="700">
          -14 / -16 LUFS
        </text>
        <text x="798" y="326" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
          TRUE PEAK ≤ -1.0 dBTP
        </text>
      </svg>
    );
  }

  // =========================================================================
  // 7. ECOSYSTEM ORBIT MAP (MATHEMATICALLY GUARANTEED ZERO OVERLAP FOR 4 & 5 NODES)
  // =========================================================================
  if (diagram.engine === 'ecosystem_orbit_map') {
    const cx = 460;
    const cy = 216;
    const count = nodes.length;
    const cardW = 228;
    const cardH = 74;

    const docks4 = [
      { x: 168, y: 120 },
      { x: 752, y: 120 },
      { x: 752, y: 312 },
      { x: 168, y: 312 },
    ];
    const docks5 = [
      { x: 460, y: 96 },
      { x: 768, y: 186 },
      { x: 692, y: 320 },
      { x: 228, y: 320 },
      { x: 152, y: 186 },
    ];
    const docks = count === 5 ? docks5 : docks4;
    const centerLines = wrapSvgText(diagram.visualParams?.centerLabel ?? 'NÚCLEO', 11, 2);

    return (
      <svg
        viewBox="0 0 920 380"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Mapa sistémico: ${diagram.title}`}
      >
        {renderDraftingFrame()}

        {/* Concentric orbital reference tracks */}
        <ellipse
          cx={cx}
          cy={cy}
          rx="268"
          ry="114"
          fill="none"
          stroke="rgba(148,163,184,0.18)"
          strokeDasharray="5 5"
        />
        <ellipse
          cx={cx}
          cy={cy}
          rx="156"
          ry="74"
          fill="none"
          stroke={accentHex}
          strokeOpacity="0.22"
        />

        {/* Connectors first (underneath hub and cards) */}
        {nodes.slice(0, docks.length).map((node, idx) => {
          const d = docks[idx];
          const isActive = idx === activeIdx;
          return (
            <line
              key={`conn-${node.id}`}
              x1={cx}
              y1={cy}
              x2={d.x}
              y2={d.y}
              stroke={isActive ? accentHex : 'rgba(148,163,184,0.3)'}
              strokeWidth={isActive ? 2.4 : 1.2}
              strokeDasharray={isActive ? undefined : '4 3'}
            />
          );
        })}

        {/* Central Hub */}
        <circle cx={cx} cy={cy} r="64" fill={`url(#halo-${uid})`} />
        <circle
          cx={cx}
          cy={cy}
          r="52"
          fill="#0C1736"
          stroke={accentHex}
          strokeWidth="2.2"
        />
        <circle
          cx={cx}
          cy={cy}
          r="44"
          fill="none"
          stroke="rgba(226,232,240,0.16)"
          strokeDasharray="3 3"
        />
        <SvgMultilineText
          lines={centerLines}
          x={cx}
          y={cy + 4}
          lineHeight={14}
          fill="#FFFFFF"
          fontSize={11.5}
          fontWeight="700"
          fontFamily="monospace"
        />

        {/* Orbital Node Cards */}
        {nodes.slice(0, docks.length).map((node, idx) => {
          const d = docks[idx];
          const isActive = idx === activeIdx;
          const labelLines = wrapSvgText(node.label, 23, 2);

          return (
            <g
              key={node.id}
              onClick={() => onSelect(idx)}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`Inspeccionar ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(idx);
                }
              }}
            >
              <rect
                x={d.x - cardW / 2}
                y={d.y - cardH / 2}
                width={cardW}
                height={cardH}
                rx="10"
                fill={isActive ? '#16254E' : '#0B132B'}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.3)'}
                strokeWidth={isActive ? 2.2 : 1}
              />
              <rect
                x={d.x - cardW / 2 + 10}
                y={d.y - cardH / 2 + 10}
                width="32"
                height="20"
                rx="5"
                fill={isActive ? accentHex : 'rgba(148,163,184,0.16)'}
              />
              <text
                x={d.x - cardW / 2 + 26}
                y={d.y - cardH / 2 + 24}
                textAnchor="middle"
                fill={isActive ? '#050914' : '#CBD5E1'}
                fontSize="10"
                fontFamily="monospace"
                fontWeight="700"
              >
                {truncateSvgText(node.code, 4)}
              </text>
              <text
                x={d.x - cardW / 2 + 50}
                y={d.y - cardH / 2 + 24}
                fill={isActive ? accentHex : '#94A3B8'}
                fontSize="9.8"
                fontFamily="monospace"
              >
                {truncateSvgText(node.shortMetric ?? '', 23)}
              </text>
              <SvgMultilineText
                lines={labelLines}
                x={d.x - cardW / 2 + 12}
                y={d.y + 16}
                lineHeight={14.5}
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize={12}
                fontWeight="700"
                textAnchor="start"
              />
            </g>
          );
        })}
      </svg>
    );
  }

  // =========================================================================
  // 8. DECISION PIPELINE FLOW
  // =========================================================================
  if (diagram.engine === 'decision_pipeline_flow') {
    const count = Math.min(nodes.length, 4);
    const boxW = 192;
    const gap = 28;
    const startX = (920 - (count * boxW + (count - 1) * gap)) / 2;
    const firstCenterX = startX + boxW / 2;
    const lastCenterX = startX + (count - 1) * (boxW + gap) + boxW / 2;

    return (
      <svg
        viewBox="0 0 920 380"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Flujo operativo: ${diagram.title}`}
      >
        {renderDraftingFrame()}

        {/* Smooth feedback return loop with directional arrowhead */}
        <path
          d={`M ${lastCenterX} 266 L ${lastCenterX} 312 Q ${lastCenterX} 326 ${lastCenterX - 16} 326 L ${firstCenterX + 16} 326 Q ${firstCenterX} 326 ${firstCenterX} 312 L ${firstCenterX} 274`}
          fill="none"
          stroke={accentHex}
          strokeOpacity="0.55"
          strokeDasharray="6 4"
          strokeWidth="1.8"
          markerEnd={`url(#arrow-active-${uid})`}
        />
        <rect
          x="312"
          y="314"
          width="296"
          height="24"
          rx="12"
          fill="#070D1D"
          stroke="rgba(148,163,184,0.28)"
        />
        <text
          x="460"
          y="330"
          textAnchor="middle"
          fill="#CBD5E1"
          fontSize="10"
          fontFamily="monospace"
          letterSpacing="0.8"
        >
          CICLO DE VERIFICACIÓN Y MEJORA CONTINUA
        </text>

        {nodes.slice(0, count).map((node, idx) => {
          const x = startX + idx * (boxW + gap);
          const isActive = idx === activeIdx;
          const labelLines = wrapSvgText(node.label, 19, 2);
          const metricLines = wrapSvgText(node.shortMetric ?? '', 21, 2);

          return (
            <g
              key={node.id}
              onClick={() => onSelect(idx)}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`Paso ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(idx);
                }
              }}
            >
              {/* Directional arrow to next stage */}
              {idx < count - 1 && (
                <line
                  x1={x + boxW + 2}
                  y1="176"
                  x2={x + boxW + gap - 4}
                  y2="176"
                  stroke={idx < activeIdx ? accentHex : 'rgba(148,163,184,0.52)'}
                  strokeWidth="2.2"
                  markerEnd={
                    idx < activeIdx ? `url(#arrow-active-${uid})` : `url(#arrow-muted-${uid})`
                  }
                />
              )}

              <rect
                x={x}
                y="86"
                width={boxW}
                height="180"
                rx="11"
                fill={isActive ? 'rgba(22,36,74,0.94)' : 'rgba(11,18,38,0.92)'}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.26)'}
                strokeWidth={isActive ? 2.4 : 1}
              />

              {/* Top stage code + step counter */}
              <rect
                x={x + 14}
                y="102"
                width="44"
                height="24"
                rx="6"
                fill={isActive ? accentHex : 'rgba(148,163,184,0.16)'}
              />
              <text
                x={x + 36}
                y="118"
                textAnchor="middle"
                fill={isActive ? '#050914' : '#E2E8F0'}
                fontSize="11"
                fontFamily="monospace"
                fontWeight="700"
              >
                {truncateSvgText(node.code, 4)}
              </text>
              <text
                x={x + boxW - 14}
                y="118"
                textAnchor="end"
                fill={isActive ? accentHex : '#64748B'}
                fontSize="10"
                fontFamily="monospace"
                fontWeight="700"
              >
                PASO 0{idx + 1}
              </text>

              {/* Wrapped Stage Title */}
              <SvgMultilineText
                lines={labelLines}
                x={x + 14}
                y={156}
                lineHeight={17}
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize={13.5}
                fontWeight="700"
                textAnchor="start"
              />

              <line
                x1={x + 14}
                y1="194"
                x2={x + boxW - 14}
                y2="194"
                stroke="rgba(148,163,184,0.16)"
              />

              {/* Wrapped Stage Metric */}
              <SvgMultilineText
                lines={metricLines}
                x={x + 14}
                y={222}
                lineHeight={15}
                fill={isActive ? accentHex : '#94A3B8'}
                fontSize={10.5}
                fontWeight="600"
                fontFamily="monospace"
                textAnchor="start"
              />

              {/* Active bottom bar */}
              {isActive && (
                <rect x={x + 16} y="259" width={boxW - 32} height="4" rx="2" fill={accentHex} />
              )}
            </g>
          );
        })}
      </svg>
    );
  }

  // =========================================================================
  // 9. LAYERED STACK DIAGRAM (TRUE 3D ISOMETRIC EXTRUSION + 2-LINE CARDS)
  // =========================================================================
  if (diagram.engine === 'layered_stack_diagram') {
    const count = Math.min(nodes.length, 4);
    const cx = 224;
    const halfW = 152;
    const halfH = 34;
    const depth = 11;

    return (
      <svg
        viewBox="0 0 920 380"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Arquitectura por capas: ${diagram.title}`}
      >
        {renderDraftingFrame()}

        {/* Render bottom to top for realistic 3D overlap */}
        {[...nodes.slice(0, count)].reverse().map((node, revIdx) => {
          const idx = count - 1 - revIdx;
          const y = 66 + idx * 66;
          const isActive = idx === activeIdx;
          const cardY = y + 8;

          return (
            <g
              key={node.id}
              onClick={() => onSelect(idx)}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`Capa ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(idx);
                }
              }}
            >
              {/* Left & right 3D isometric thickness faces */}
              <polygon
                points={`${cx - halfW},${y + halfH} ${cx},${y + 2 * halfH} ${cx},${y + 2 * halfH + depth} ${cx - halfW},${y + halfH + depth}`}
                fill={isActive ? accentHex : '#091229'}
                fillOpacity={isActive ? 0.45 : 0.96}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.28)'}
              />
              <polygon
                points={`${cx + halfW},${y + halfH} ${cx},${y + 2 * halfH} ${cx},${y + 2 * halfH + depth} ${cx + halfW},${y + halfH + depth}`}
                fill={isActive ? accentHex : '#0D1938'}
                fillOpacity={isActive ? 0.28 : 0.96}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.28)'}
              />
              {/* Top isometric slab face */}
              <polygon
                points={`${cx},${y} ${cx + halfW},${y + halfH} ${cx},${y + 2 * halfH} ${cx - halfW},${y + halfH}`}
                fill={isActive ? '#172854' : '#101D3D'}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.42)'}
                strokeWidth={isActive ? 2.2 : 1.1}
              />
              <text
                x={cx}
                y={y + halfH + 4}
                textAnchor="middle"
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize="12"
                fontFamily="monospace"
                fontWeight="700"
              >
                {truncateSvgText(node.code, 6)}
              </text>

              {/* Orthogonal leader from slab apex to right specification card */}
              <line
                x1={cx + halfW}
                y1={y + halfH}
                x2="444"
                y2={cardY + 29}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.36)'}
                strokeWidth={isActive ? 2.2 : 1.2}
              />
              <circle
                cx={cx + halfW}
                cy={y + halfH}
                r={isActive ? 4.5 : 3.2}
                fill={isActive ? accentHex : '#64748B'}
              />

              {/* Spacious 2-line Right Index Card (ZERO horizontal overlap!) */}
              <rect
                x="444"
                y={cardY}
                width="444"
                height="58"
                rx="10"
                fill={isActive ? 'rgba(22,36,74,0.94)' : 'rgba(11,18,38,0.92)'}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.24)'}
                strokeWidth={isActive ? 2.2 : 1}
              />
              <rect
                x="456"
                y={cardY + 12}
                width="40"
                height="34"
                rx="7"
                fill={isActive ? accentHex : 'rgba(148,163,184,0.15)'}
              />
              <text
                x="476"
                y={cardY + 33}
                textAnchor="middle"
                fill={isActive ? '#050914' : '#CBD5E1'}
                fontSize="11"
                fontFamily="monospace"
                fontWeight="700"
              >
                {truncateSvgText(node.code, 4)}
              </text>
              <text
                x="510"
                y={cardY + 26}
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize="13.2"
                fontWeight="700"
              >
                {truncateSvgText(node.label, 38)}
              </text>
              <text
                x="510"
                y={cardY + 45}
                fill={isActive ? accentHex : '#94A3B8'}
                fontSize="10.5"
                fontFamily="monospace"
              >
                {truncateSvgText(node.shortMetric ?? `Nivel estructural 0${idx + 1}`, 44)}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  // =========================================================================
  // 10. NARRATIVE TENSION ARC (CURVE-CLEAR NON-OVERLAPPING CALLOUT BOXES)
  // =========================================================================
  if (diagram.engine === 'narrative_tension_arc') {
    const pts = [
      { x: 184, y: 266, boxY: 164 }, // above curve
      { x: 382, y: 196, boxY: 88 },  // above curve
      { x: 586, y: 106, boxY: 150 }, // cleanly tucked UNDER peak arch
      { x: 788, y: 182, boxY: 226 }, // cleanly below descending curve
    ];
    const boxW = 178;
    const boxH = 68;

    return (
      <svg
        viewBox="0 0 920 380"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Curva de tensión y ritmo: ${diagram.title}`}
      >
        {renderDraftingFrame()}

        {/* Horizontal percentile reference gridlines */}
        {[
          { y: 92, pct: '100%' },
          { y: 168, pct: '66%' },
          { y: 244, pct: '33%' },
        ].map((row) => (
          <g key={row.pct}>
            <line x1="84" y1={row.y} x2="884" y2={row.y} stroke="rgba(148,163,184,0.12)" strokeDasharray="4 4" />
            <text x="76" y={row.y + 3} textAnchor="end" fill="#64748B" fontSize="9" fontFamily="monospace">
              {row.pct}
            </text>
          </g>
        ))}

        {/* Coordinate Axes */}
        <line x1="84" y1="68" x2="84" y2="322" stroke="rgba(148,163,184,0.48)" strokeWidth="1.4" />
        <line x1="84" y1="322" x2="886" y2="322" stroke="rgba(148,163,184,0.48)" strokeWidth="1.4" />
        <text x="884" y="348" textAnchor="end" fill="#94A3B8" fontSize="10.5" fontFamily="monospace">
          {truncateSvgText(diagram.visualParams?.axisX ?? 'PROGRESO TEMPORAL', 44)} →
        </text>
        <text
          x="32"
          y="196"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="10.2"
          fontFamily="monospace"
          transform="rotate(-90 32 196)"
        >
          {truncateSvgText(diagram.visualParams?.axisY ?? 'INTENSIDAD', 26)}
        </text>

        {/* Smooth Bezier Curve passing cleanly through all 4 pts */}
        <path
          d="M 84 304 C 122 290, 152 278, 184 266 C 254 240, 316 220, 382 196 C 462 166, 520 100, 586 106 C 660 112, 718 198, 788 182 L 788 322 L 84 322 Z"
          fill={`url(#area-${uid})`}
        />
        <path
          d="M 84 304 C 122 290, 152 278, 184 266 C 254 240, 316 220, 382 196 C 462 166, 520 100, 586 106 C 660 112, 718 198, 788 182"
          fill="none"
          stroke={`url(#accent-${uid})`}
          strokeWidth="3.2"
        />

        {/* 4 Curve Points & Non-Overlapping Callout Cards */}
        {nodes.slice(0, 4).map((node, idx) => {
          const p = pts[idx] ?? pts[3];
          const isActive = idx === activeIdx;
          const isAbove = p.boxY < p.y;
          const stemEndY = isAbove ? p.boxY + boxH : p.boxY;
          const labelLines = wrapSvgText(node.label, 19, 2);

          return (
            <g
              key={node.id}
              onClick={() => onSelect(idx)}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`Beat ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(idx);
                }
              }}
            >
              {/* Subtle drop line to X-axis */}
              <line
                x1={p.x}
                y1={p.y}
                x2={p.x}
                y2="322"
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.22)'}
                strokeDasharray="3 3"
              />
              {/* Crisp solid stem to callout card */}
              <line
                x1={p.x}
                y1={p.y}
                x2={p.x}
                y2={stemEndY}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.52)'}
                strokeWidth={isActive ? 2 : 1.2}
              />

              {/* Curve marker dot */}
              {isActive && <circle cx={p.x} cy={p.y} r="20" fill={`url(#halo-${uid})`} />}
              <circle
                cx={p.x}
                cy={p.y}
                r={isActive ? 10 : 7.5}
                fill={isActive ? accentHex : '#091126'}
                stroke={isActive ? '#FFFFFF' : accentHex}
                strokeWidth="2.2"
              />

              {/* Callout Card */}
              <rect
                x={p.x - boxW / 2}
                y={p.boxY}
                width={boxW}
                height={boxH}
                rx="9"
                fill={isActive ? 'rgba(22,36,74,0.96)' : 'rgba(10,17,36,0.94)'}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.3)'}
                strokeWidth={isActive ? 2.2 : 1}
              />
              <text
                x={p.x}
                y={p.boxY + 18}
                textAnchor="middle"
                fill={isActive ? accentHex : '#94A3B8'}
                fontSize="9.8"
                fontFamily="monospace"
                fontWeight="700"
              >
                {truncateSvgText(node.code, 10)}
                {node.shortMetric ? ` · ${truncateSvgText(node.shortMetric, 12)}` : ''}
              </text>
              <SvgMultilineText
                lines={labelLines}
                x={p.x}
                y={p.boxY + 45}
                lineHeight={15}
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize={11.8}
                fontWeight="700"
              />
            </g>
          );
        })}
      </svg>
    );
  }

  // =========================================================================
  // 11. FUNNEL CONVERSION MODEL (DIMENSIONAL TIERS + DEDICATED SIDE READOUTS)
  // =========================================================================
  if (diagram.engine === 'funnel_conversion_model') {
    const tiers = [
      { topW: 364, botW: 304 },
      { topW: 296, botW: 236 },
      { topW: 228, botW: 168 },
      { topW: 160, botW: 114 },
    ];
    const cx = 224;

    return (
      <svg
        viewBox="0 0 920 380"
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Modelo de embudo: ${diagram.title}`}
      >
        {renderDraftingFrame()}

        {nodes.slice(0, 4).map((node, idx) => {
          const t = tiers[idx] ?? tiers[3];
          const y = 70 + idx * 71;
          const h = 58;
          const isActive = idx === activeIdx;
          const rightMidX = cx + (t.topW + t.botW) / 4;

          return (
            <g
              key={node.id}
              onClick={() => onSelect(idx)}
              className="cursor-pointer"
              tabIndex={0}
              role="button"
              aria-label={`Etapa ${node.label}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(idx);
                }
              }}
            >
              {/* Trapezoid tier */}
              <polygon
                points={`${cx - t.topW / 2},${y} ${cx + t.topW / 2},${y} ${cx + t.botW / 2},${y + h} ${cx - t.botW / 2},${y + h}`}
                fill={isActive ? '#172957' : '#0D1836'}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.34)'}
                strokeWidth={isActive ? 2.2 : 1.1}
              />
              {/* Top specular bevel highlight */}
              <line
                x1={cx - t.topW / 2 + 8}
                y1={y + 3}
                x2={cx + t.topW / 2 - 8}
                y2={y + 3}
                stroke={isActive ? accentHex : 'rgba(226,232,240,0.16)'}
                strokeWidth="2"
              />
              {/* Crisp centered tier code (NEVER overflows sloped walls!) */}
              <text
                x={cx}
                y={y + 27}
                textAnchor="middle"
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize="12.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                {truncateSvgText(node.code, 6)}
              </text>
              <text
                x={cx}
                y={y + 45}
                textAnchor="middle"
                fill={isActive ? accentHex : '#94A3B8'}
                fontSize="9.5"
                fontFamily="monospace"
              >
                NIVEL 0{idx + 1}
              </text>

              {/* Connector line to dedicated right readout */}
              <line
                x1={rightMidX}
                y1={y + h / 2}
                x2="446"
                y2={y + h / 2}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.34)'}
                strokeWidth={isActive ? 2.2 : 1.2}
              />
              <circle
                cx={rightMidX}
                cy={y + h / 2}
                r={isActive ? 4.5 : 3.2}
                fill={isActive ? accentHex : '#64748B'}
              />

              {/* Dedicated 2-line Right Card */}
              <rect
                x="446"
                y={y}
                width="442"
                height={h}
                rx="10"
                fill={isActive ? 'rgba(22,36,74,0.94)' : 'rgba(11,18,38,0.92)'}
                stroke={isActive ? accentHex : 'rgba(148,163,184,0.24)'}
                strokeWidth={isActive ? 2.2 : 1}
              />
              <text
                x="464"
                y={y + 24}
                fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                fontSize="13.2"
                fontWeight="700"
              >
                {truncateSvgText(node.label, 38)}
              </text>
              <text
                x="464"
                y={y + 44}
                fill={isActive ? accentHex : '#94A3B8'}
                fontSize="10.5"
                fontFamily="monospace"
              >
                {truncateSvgText(node.shortMetric ?? `Etapa ${idx + 1} del embudo`, 44)}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  // =========================================================================
  // 12. MATRIX QUADRANT CHART (2×2 EXECUTIVE STRATEGIC MATRIX)
  // =========================================================================
  const quadBoxes = [
    { x: 494, y: 66, w: 386, h: 124, dotX: 854, dotY: 94 },  // Q1 top-right
    { x: 84, y: 66, w: 386, h: 124, dotX: 112, dotY: 94 },   // Q2 top-left
    { x: 494, y: 206, w: 386, h: 124, dotX: 854, dotY: 302 }, // Q3 bottom-right
    { x: 84, y: 206, w: 386, h: 124, dotX: 112, dotY: 302 },  // Q4 bottom-left
  ];

  return (
    <svg
      viewBox="0 0 920 380"
      className="w-full h-auto block select-none"
      role="img"
      aria-label={`Matriz estratégica: ${diagram.title}`}
    >
      {renderDraftingFrame()}

      {/* Center quadrant axes */}
      <line x1="482" y1="60" x2="482" y2="336" stroke="rgba(148,163,184,0.45)" strokeDasharray="5 4" />
      <line x1="76" y1="198" x2="888" y2="198" stroke="rgba(148,163,184,0.45)" strokeDasharray="5 4" />

      <text x="880" y="358" textAnchor="end" fill="#94A3B8" fontSize="10.5" fontFamily="monospace">
        {truncateSvgText(diagram.visualParams?.axisX ?? 'EJE ESTRATÉGICO X', 46)} →
      </text>
      <text
        x="34"
        y="198"
        textAnchor="middle"
        fill="#94A3B8"
        fontSize="10.2"
        fontFamily="monospace"
        transform="rotate(-90 34 198)"
      >
        {truncateSvgText(diagram.visualParams?.axisY ?? 'IMPACTO Y', 26)}
      </text>

      {nodes.slice(0, 4).map((node, idx) => {
        const qb = quadBoxes[idx] ?? quadBoxes[3];
        const isActive = idx === activeIdx;
        const labelLines = wrapSvgText(node.label, 31, 2);

        return (
          <g
            key={node.id}
            onClick={() => onSelect(idx)}
            className="cursor-pointer"
            tabIndex={0}
            role="button"
            aria-label={`Cuadrante ${node.label}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(idx);
              }
            }}
          >
            <rect
              x={qb.x}
              y={qb.y}
              width={qb.w}
              height={qb.h}
              rx="11"
              fill={isActive ? 'rgba(22,36,74,0.94)' : 'rgba(11,18,38,0.92)'}
              stroke={isActive ? accentHex : 'rgba(148,163,184,0.26)'}
              strokeWidth={isActive ? 2.2 : 1}
            />

            {/* Rounded rectangular code badge (plenty of width for 3-4 chars!) */}
            <rect
              x={qb.x + 16}
              y={qb.y + 18}
              width="48"
              height="26"
              rx="6"
              fill={isActive ? accentHex : 'rgba(148,163,184,0.16)'}
            />
            <text
              x={qb.x + 40}
              y={qb.y + 35}
              textAnchor="middle"
              fill={isActive ? '#050914' : '#E2E8F0'}
              fontSize="11"
              fontFamily="monospace"
              fontWeight="700"
            >
              {truncateSvgText(node.code, 4)}
            </text>

            {/* Subtle positional matrix beacon */}
            <circle
              cx={qb.dotX}
              cy={qb.dotY}
              r={isActive ? 6 : 4}
              fill={isActive ? accentHex : 'rgba(148,163,184,0.32)'}
            />

            {/* Wrapped Title */}
            <SvgMultilineText
              lines={labelLines}
              x={qb.x + 76}
              y={qb.y + 40}
              lineHeight={18}
              fill={isActive ? '#FFFFFF' : '#E2E8F0'}
              fontSize={13.5}
              fontWeight="700"
              textAnchor="start"
            />

            <line
              x1={qb.x + 16}
              y1={qb.y + 82}
              x2={qb.x + qb.w - 16}
              y2={qb.y + 82}
              stroke="rgba(148,163,184,0.14)"
            />

            {/* Metric Readout */}
            <text
              x={qb.x + 16}
              y={qb.y + 104}
              fill={isActive ? accentHex : '#94A3B8'}
              fontSize="10.8"
              fontFamily="monospace"
            >
              {truncateSvgText(node.shortMetric ?? '', 38)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ModuleVisualDiagramCard({
  diagram,
  accentHex,
  initialNodeIndex = 0,
  lessonContextLabel,
}: ModuleVisualDiagramCardProps) {
  const safeInitial =
    diagram.nodes.length > 0
      ? Math.max(0, Math.min(initialNodeIndex, diagram.nodes.length - 1))
      : 0;

  const [activeIdx, setActiveIdx] = useState(safeInitial);
  const [isExpanded, setIsExpanded] = useState(true);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    setActiveIdx(safeInitial);
  }, [diagram.id, safeInitial]);

  useEffect(() => {
    if (!isZoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveIdx((prev) => (prev + 1) % diagram.nodes.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIdx((prev) => (prev === 0 ? diagram.nodes.length - 1 : prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isZoomOpen, diagram.nodes.length]);

  const activeNode: ModuleVisualNode = diagram.nodes[activeIdx] ?? diagram.nodes[0];
  const studioAsset = STUDIO_THEME_ASSETS[diagram.studioTheme];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? diagram.nodes.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % diagram.nodes.length);
  };

  return (
    <>
      <section
        aria-label={`Esquema visual pedagógico: ${diagram.title}`}
        className="mb-8 rounded-2xl border border-[rgba(244,245,250,0.12)] bg-[#080E20] overflow-hidden shadow-[0_18px_46px_-24px_rgba(0,0,0,0.85)]"
      >
        {/* Editorial Plate Header with Framed Studio Reference */}
        <div className="p-5 sm:p-6 bg-[#070C1B] border-b border-[rgba(244,245,250,0.08)]">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
            <div className="space-y-2.5 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono-tabular uppercase tracking-[0.14em]">
                <span className="font-semibold" style={{ color: accentHex }}>
                  {diagram.kicker} · Esquema técnico
                </span>
                <span className="text-[#4B5578]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#CBD5E1]">{VISUAL_ENGINE_LABELS[diagram.engine]}</span>
                {lessonContextLabel && lessonContextLabel !== 'Lecciones del módulo' && (
                  <>
                    <span className="text-[#4B5578]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#9BA3BE]">Foco en {lessonContextLabel}</span>
                  </>
                )}
              </div>

              <h3 className="font-display font-bold text-lg sm:text-xl text-[#F8FAFC] leading-snug tracking-tight">
                {diagram.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed max-w-3xl">
                {diagram.subtitle}
              </p>

              <p className="flex items-start gap-1.5 text-[11px] sm:text-xs text-[#9BA3BE] pt-0.5">
                <Compass className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: accentHex }} />
                <span>
                  <strong className="text-[#E2E8F5] font-medium">Referencia aplicada:</strong>{' '}
                  {diagram.realWorldAnchor}
                </span>
              </p>
            </div>

            {/* Right Framed Reference Thumbnail + Clean Controls */}
            <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
              <div className="hidden sm:block relative w-40 h-24 rounded-xl overflow-hidden border border-[rgba(244,245,250,0.14)] bg-[#0A1228]">
                <img
                  src={studioAsset.src}
                  alt={studioAsset.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center opacity-85"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#050914]/90 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute bottom-1.5 left-2 right-2 text-[9.5px] font-mono-tabular text-[#E2E8F5] truncate">
                  {studioAsset.caption}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {isExpanded && (
                  <button
                    type="button"
                    onClick={() => setIsZoomOpen(true)}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0E1836] hover:bg-[#16254E] text-[#E2E8F5] border border-[rgba(244,245,250,0.16)] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" style={{ color: accentHex }} />
                    <span>Ampliar</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsExpanded((v) => !v)}
                  aria-expanded={isExpanded}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0B132B] hover:bg-[#131F42] text-[#E2E8F5] border border-[rgba(244,245,250,0.14)] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" style={{ color: accentHex }} />
                  <span>{isExpanded ? 'Ocultar' : 'Ver esquema'}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5 text-[#9BA3BE]" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-[#9BA3BE]" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Technical Plate + Synchronized Pedagogical Inspector */}
        {isExpanded && (
          <div className="p-4 sm:p-6 space-y-5">
            {/* Pedagogical Objective Line */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9BA3BE]">
              <p className="leading-relaxed">
                <span className="text-[#E2E8F5] font-semibold">Propósito didáctico:</span>{' '}
                {diagram.pedagogicalGoal}
              </p>
              <span className="font-mono-tabular text-[11px] text-[#CBD5E1] shrink-0">
                Elemento {activeIdx + 1} de {diagram.nodes.length}
              </span>
            </div>

            {/* Interactive SVG Drafting Plate */}
            <div className="space-y-1.5">
              <p className="sm:hidden text-[11px] font-mono-tabular text-[#9BA3BE]">
                Desliza el esquema lateralmente, pulsa Ampliar o selecciona un bloque debajo:
              </p>
              <div className="rounded-xl border border-[rgba(244,245,250,0.1)] bg-[#050914] p-2 sm:p-3 overflow-x-auto">
                <div className="min-w-[640px] sm:min-w-0">
                  <InteractiveSvgEngine
                    diagram={diagram}
                    activeIdx={activeIdx}
                    onSelect={setActiveIdx}
                    accentHex={accentHex}
                    idSuffix="inline"
                  />
                </div>
              </div>
            </div>

            {/* Accessible Node Navigation Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label="Componentes del diagrama"
              >
                {diagram.nodes.map((node, idx) => {
                  const isSelected = idx === activeIdx;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveIdx(idx)}
                      className={`min-h-[40px] px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#162246] text-[#F8FAFC] border border-[rgba(244,245,250,0.28)] font-semibold'
                          : 'bg-[#0B1226] text-[#9BA3BE] hover:text-[#F4F5FA] border border-[rgba(244,245,250,0.08)]'
                      }`}
                      style={isSelected ? { borderColor: accentHex } : undefined}
                    >
                      <span
                        className="font-mono-tabular text-[11px]"
                        style={{ color: isSelected ? accentHex : '#7C87A6' }}
                      >
                        {node.code}
                      </span>
                      <span>{node.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Elemento anterior del diagrama"
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg bg-[#0B1226] hover:bg-[#131F42] text-[#CBD5E1] border border-[rgba(244,245,250,0.12)] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Siguiente elemento del diagrama"
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg bg-[#0B1226] hover:bg-[#131F42] text-[#CBD5E1] border border-[rgba(244,245,250,0.12)] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Synchronized Pedagogical Inspector Deck */}
            <div className="rounded-xl border border-[rgba(244,245,250,0.1)] bg-[#0B1226] p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[rgba(244,245,250,0.08)]">
                <div className="flex items-baseline gap-2.5 min-w-0">
                  <span
                    className="font-mono-tabular text-xs font-bold uppercase tracking-wider shrink-0"
                    style={{ color: accentHex }}
                  >
                    {activeNode.code}
                  </span>
                  <h4 className="font-display font-bold text-base sm:text-lg text-[#F8FAFC] break-words">
                    {activeNode.label}
                  </h4>
                </div>
                {activeNode.shortMetric && (
                  <span className="font-mono-tabular text-xs text-[#CBD5E1]">
                    {activeNode.shortMetric}
                  </span>
                )}
              </div>

              <p className="text-sm text-[#E2E8F5] leading-relaxed break-words">
                {activeNode.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                <div className="rounded-lg bg-[#071024] border border-[rgba(52,211,153,0.22)] p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#34D399]">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    Aplicación práctica
                  </div>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                    {activeNode.practicalTip}
                  </p>
                </div>

                <div className="rounded-lg bg-[#160E18] border border-[rgba(248,113,113,0.24)] p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FCA5A5]">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    Error frecuente a evitar
                  </div>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                    {activeNode.commonPitfall}
                  </p>
                </div>
              </div>
            </div>

            {/* Sustainable Pedagogical Takeaway */}
            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-[#CBD5E1]">
              <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" style={{ color: accentHex }} />
              <p className="leading-relaxed">
                <strong className="text-[#F8FAFC] font-semibold">Idea rectora del esquema:</strong>{' '}
                {diagram.takeaway}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Fullscreen High-Clarity Lightbox Zoom Modal */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#030612]/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada: ${diagram.title}`}
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="w-full max-w-[1180px] max-h-[92vh] overflow-y-auto rounded-2xl border border-[rgba(244,245,250,0.16)] bg-[#080E20] shadow-2xl p-4 sm:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[rgba(244,245,250,0.08)] pb-3">
              <div className="min-w-0 space-y-0.5">
                <p
                  className="text-[11px] font-mono-tabular uppercase tracking-wider font-semibold"
                  style={{ color: accentHex }}
                >
                  {VISUAL_ENGINE_LABELS[diagram.engine]} · Vista ampliada ({activeIdx + 1}/
                  {diagram.nodes.length})
                </p>
                <h4 className="font-display font-bold text-base sm:text-xl text-[#F8FAFC] break-words">
                  {diagram.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="Cerrar vista ampliada"
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg bg-[#0E1836] hover:bg-[#192A5C] text-[#E2E8F5] border border-[rgba(244,245,250,0.16)] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl border border-[rgba(244,245,250,0.1)] bg-[#050914] p-2 sm:p-4 overflow-x-auto">
              <div className="min-w-[740px] sm:min-w-0">
                <InteractiveSvgEngine
                  diagram={diagram}
                  activeIdx={activeIdx}
                  onSelect={setActiveIdx}
                  accentHex={accentHex}
                  idSuffix="zoom"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-[#0B1226] border border-[rgba(244,245,250,0.1)] p-4">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span
                    className="font-mono-tabular text-xs font-bold"
                    style={{ color: accentHex }}
                  >
                    {activeNode.code}
                  </span>
                  <span className="font-display font-bold text-sm sm:text-base text-[#F8FAFC]">
                    {activeNode.label}
                  </span>
                  {activeNode.shortMetric && (
                    <span className="font-mono-tabular text-xs text-[#94A3B8]">
                      · {activeNode.shortMetric}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {activeNode.summary}
                </p>
              </div>

              <div className="inline-flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="min-h-[40px] px-3 py-2 rounded-lg bg-[#101A38] hover:bg-[#192A5C] text-xs font-medium text-[#E2E8F5] border border-[rgba(244,245,250,0.14)] cursor-pointer inline-flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[40px] px-3 py-2 rounded-lg bg-[#101A38] hover:bg-[#192A5C] text-xs font-medium text-[#E2E8F5] border border-[rgba(244,245,250,0.14)] cursor-pointer inline-flex items-center gap-1"
                >
                  Siguiente
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
