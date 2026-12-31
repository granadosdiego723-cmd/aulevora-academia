import { motion, useReducedMotion } from 'motion/react';
import { NEXUS_EASE } from './MotionPrimitives';

export type DisciplineKey =
  | 'ai'
  | 'study'
  | 'design'
  | 'video'
  | 'marketing'
  | 'business'
  | 'writing'
  | 'ai-video'
  | 'literature'
  | 'tiktok-lab'
  | 'stop-motion'
  | 'photography';

export function resolveDisciplineKey(code: string): DisciplineKey {
  const upper = code.toUpperCase();
  if (upper.includes('AI-101')) return 'ai';
  if (upper.includes('ED-101')) return 'study';
  if (upper.includes('DS-101')) return 'design';
  if (upper.includes('EV-101')) return 'photography';
  if (upper.includes('NV-101') || upper.includes('SA-101')) return 'video';
  if (upper.includes('AC-101')) return 'stop-motion';
  if (upper.includes('MP-101')) return 'video';
  if (upper.includes('BI-103')) return 'marketing';
  if (upper.includes('BI-102')) return 'business';
  if (upper.includes('WR-101')) return 'writing';
  if (upper.includes('AV-101')) return 'ai-video';
  if (upper.includes('LR-101')) return 'literature';
  if (upper.includes('TK-101')) return 'tiktok-lab';
  return 'ai';
}

interface DisciplineVisualArtworkProps {
  courseCode: string;
  accentHex?: string;
  variant?: 'card' | 'header';
  className?: string;
}

/**
 * Lightweight, accessible discipline-specific SVG motif for each of the 9 AULEVORA programs.
 * Uses GPU-friendly opacity/transform transitions and disables motion when prefers-reduced-motion is set.
 */
export function DisciplineVisualArtwork({
  courseCode,
  accentHex = '#60A5FA',
  variant = 'card',
  className = '',
}: DisciplineVisualArtworkProps) {
  const prefersReduced = useReducedMotion();
  const discipline = resolveDisciplineKey(courseCode);
  const isHeader = variant === 'header';
  const secondaryHex = '#F87171';

  const drawTransition = prefersReduced
    ? { duration: 0 }
    : { duration: 0.9, ease: NEXUS_EASE };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 160"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* 1. INTELIGENCIA ARTIFICIAL (AU-AI-101): Redes neuronales y flujo de datos */}
      {discipline === 'ai' && (
        <g opacity={isHeader ? 0.55 : 0.45}>
          <motion.path
            d="M195 36 L252 62 L308 32 M195 96 L252 62 L308 98 M252 62 L276 126"
            fill="none"
            stroke={accentHex}
            strokeWidth="1"
            strokeOpacity="0.65"
            initial={prefersReduced ? false : { pathLength: 0, opacity: 0.2 }}
            whileInView={{ pathLength: 1, opacity: 0.85 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          {[
            { cx: 195, cy: 36, r: 3.5, c: accentHex },
            { cx: 195, cy: 96, r: 3, c: '#F4F5FA' },
            { cx: 252, cy: 62, r: 5, c: accentHex },
            { cx: 308, cy: 32, r: 4, c: secondaryHex },
            { cx: 308, cy: 98, r: 3.5, c: accentHex },
            { cx: 276, cy: 126, r: 3, c: '#F4F5FA' },
          ].map((node, i) => (
            <g key={i}>
              <circle cx={node.cx} cy={node.cy} r={node.r * 2.2} fill={node.c} fillOpacity="0.14" />
              <circle cx={node.cx} cy={node.cy} r={node.r} fill={node.c} fillOpacity="0.9" />
            </g>
          ))}
        </g>
      )}

      {/* 2. TÉCNICAS DE ESTUDIO (AU-ED-101): Curva de repaso espaciado y nodos cognitivos */}
      {discipline === 'study' && (
        <g opacity={isHeader ? 0.55 : 0.45}>
          <motion.path
            d="M188 120 Q225 42 258 82 T332 34"
            fill="none"
            stroke={accentHex}
            strokeWidth="1.4"
            strokeOpacity="0.75"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          <line x1="188" y1="120" x2="338" y2="120" stroke="#F4F5FA" strokeWidth="0.6" strokeOpacity="0.25" strokeDasharray="3 4" />
          {[
            { cx: 215, cy: 74, r: 4 },
            { cx: 258, cy: 82, r: 4.5 },
            { cx: 296, cy: 52, r: 4 },
            { cx: 332, cy: 34, r: 5 },
          ].map((pt, idx) => (
            <circle
              key={idx}
              cx={pt.cx}
              cy={pt.cy}
              r={pt.r}
              fill={idx === 3 ? secondaryHex : '#0D1122'}
              stroke={idx === 3 ? secondaryHex : accentHex}
              strokeWidth="1.4"
            />
          ))}
        </g>
      )}

      {/* 3. DISEÑO GRÁFICO (AU-DS-101): Retícula áurea, tipografía y muestras cromáticas */}
      {discipline === 'design' && (
        <g opacity={isHeader ? 0.58 : 0.48}>
          <motion.rect
            x="216"
            y="20"
            width="112"
            height="86"
            fill="none"
            stroke={accentHex}
            strokeWidth="0.9"
            strokeOpacity="0.6"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          <line x1="258" y1="20" x2="258" y2="106" stroke="#F4F5FA" strokeWidth="0.6" strokeOpacity="0.3" />
          <line x1="216" y1="54" x2="328" y2="54" stroke="#F4F5FA" strokeWidth="0.6" strokeOpacity="0.3" />
          <circle cx="293" cy="80" r="22" fill="none" stroke={secondaryHex} strokeWidth="1" strokeOpacity="0.65" />
          <rect x="224" y="114" width="14" height="6" rx="2" fill={accentHex} fillOpacity="0.85" />
          <rect x="242" y="114" width="14" height="6" rx="2" fill={secondaryHex} fillOpacity="0.85" />
          <rect x="260" y="114" width="14" height="6" rx="2" fill="#F4F5FA" fillOpacity="0.6" />
        </g>
      )}

      {/* 4. CREACIÓN DE VIDEOS (AU-MP-101): Visor 16:9, línea de tiempo y onda de audio */}
      {discipline === 'video' && (
        <g opacity={isHeader ? 0.58 : 0.48}>
          {/* Viewfinder corners */}
          <path
            d="M214 32 L214 22 L226 22 M320 22 L332 22 L332 32 M214 78 L214 88 L226 88 M320 88 L332 88 L332 78"
            fill="none"
            stroke="#F4F5FA"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          <circle cx="273" cy="55" r="14" fill="none" stroke={accentHex} strokeWidth="1" strokeOpacity="0.7" />
          <polygon points="270,49 281,55 270,61" fill={secondaryHex} fillOpacity="0.85" />
          {/* Timeline tracks */}
          <motion.rect
            x="208"
            y="102"
            width="64"
            height="7"
            rx="2"
            fill={accentHex}
            fillOpacity="0.55"
            initial={prefersReduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
            style={{ transformOrigin: '208px 105px' }}
          />
          <rect x="276" y="102" width="58" height="7" rx="2" fill={secondaryHex} fillOpacity="0.5" />
          <rect x="224" y="113" width="96" height="5" rx="2" fill="#F4F5FA" fillOpacity="0.3" />
        </g>
      )}

      {/* 5. MARKETING DIGITAL (AU-BI-103): Trayectoria de conversión y analítica */}
      {discipline === 'marketing' && (
        <g opacity={isHeader ? 0.58 : 0.48}>
          {[
            { x: 214, h: 24, c: '#F4F5FA', o: 0.25 },
            { x: 236, h: 38, c: accentHex, o: 0.45 },
            { x: 258, h: 52, c: accentHex, o: 0.65 },
            { x: 280, h: 66, c: accentHex, o: 0.85 },
            { x: 302, h: 80, c: secondaryHex, o: 0.85 },
          ].map((bar, i) => (
            <rect
              key={i}
              x={bar.x}
              y={114 - bar.h}
              width="14"
              height={bar.h}
              rx="2"
              fill={bar.c}
              fillOpacity={bar.o}
            />
          ))}
          <motion.path
            d="M210 86 L243 68 L265 56 L287 40 L315 24"
            fill="none"
            stroke="#F4F5FA"
            strokeWidth="1.2"
            strokeOpacity="0.7"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
        </g>
      )}

      {/* 6. EMPRENDIMIENTO DIGITAL (AU-BI-102): Bloques Canvas y vector de lanzamiento */}
      {discipline === 'business' && (
        <g opacity={isHeader ? 0.56 : 0.46}>
          <rect x="212" y="26" width="38" height="72" rx="3" fill="none" stroke={accentHex} strokeWidth="0.9" strokeOpacity="0.6" />
          <rect x="254" y="26" width="36" height="34" rx="3" fill="none" stroke="#F4F5FA" strokeWidth="0.75" strokeOpacity="0.4" />
          <rect x="254" y="64" width="36" height="34" rx="3" fill="none" stroke="#F4F5FA" strokeWidth="0.75" strokeOpacity="0.4" />
          <rect x="294" y="26" width="38" height="72" rx="3" fill="none" stroke={secondaryHex} strokeWidth="0.9" strokeOpacity="0.65" />
          <motion.path
            d="M212 114 L268 114 L332 104"
            fill="none"
            stroke={accentHex}
            strokeWidth="1.2"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          <circle cx="332" cy="104" r="3.5" fill={secondaryHex} />
        </g>
      )}

      {/* 7. ESCRITURA CON IA (AU-WR-101): Páginas editoriales y arco narrativo */}
      {discipline === 'writing' && (
        <g opacity={isHeader ? 0.56 : 0.46}>
          <rect x="216" y="22" width="52" height="76" rx="3" fill="none" stroke="#F4F5FA" strokeWidth="0.8" strokeOpacity="0.4" />
          <rect x="274" y="22" width="52" height="76" rx="3" fill="none" stroke={accentHex} strokeWidth="0.9" strokeOpacity="0.6" />
          <line x1="226" y1="38" x2="258" y2="38" stroke="#F4F5FA" strokeWidth="0.9" strokeOpacity="0.45" />
          <line x1="226" y1="48" x2="254" y2="48" stroke="#F4F5FA" strokeWidth="0.7" strokeOpacity="0.3" />
          <line x1="226" y1="58" x2="258" y2="58" stroke="#F4F5FA" strokeWidth="0.7" strokeOpacity="0.3" />
          <motion.path
            d="M214 114 Q264 62 332 106"
            fill="none"
            stroke={secondaryHex}
            strokeWidth="1.3"
            strokeOpacity="0.8"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
        </g>
      )}

      {/* 8. VIDEO CON IA (AU-AV-101): Secuencia de storyboard, keyframes y continuidad */}
      {discipline === 'ai-video' && (
        <g opacity={isHeader ? 0.58 : 0.48}>
          <rect x="204" y="26" width="38" height="52" rx="3" fill="none" stroke={accentHex} strokeWidth="0.9" strokeOpacity="0.7" />
          <rect x="250" y="26" width="38" height="52" rx="3" fill="none" stroke="#F4F5FA" strokeWidth="0.8" strokeOpacity="0.45" />
          <rect x="296" y="26" width="38" height="52" rx="3" fill="none" stroke={secondaryHex} strokeWidth="0.9" strokeOpacity="0.75" />
          <motion.path
            d="M223 94 L269 94 L315 94"
            fill="none"
            stroke={accentHex}
            strokeWidth="1.2"
            strokeDasharray="4 3"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          <polygon points="223,89 228,94 223,99 218,94" fill={accentHex} />
          <polygon points="269,89 274,94 269,99 264,94" fill="#F4F5FA" />
          <polygon points="315,89 320,94 315,99 310,94" fill={secondaryHex} />
          <path d="M223 110 C252 122, 286 102, 315 112" fill="none" stroke={secondaryHex} strokeWidth="1" strokeOpacity="0.65" />
        </g>
      )}

      {/* 8. LITERATURA Y REDACCIÓN CREATIVA CON IA (AU-LR-101): Libro abierto, líneas editoriales y trazo estilográfico */}
      {discipline === 'literature' && (
        <g opacity={isHeader ? 0.62 : 0.52}>
          {/* Open book spreads */}
          <path
            d="M204 34 Q238 26 268 38 L268 106 Q238 96 204 104 Z"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="1.2"
            strokeOpacity="0.85"
          />
          <path
            d="M332 34 Q298 26 268 38 L268 106 Q298 96 332 104 Z"
            fill="none"
            stroke="#F4F5FA"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          {/* Editorial lines left & right */}
          <line x1="216" y1="52" x2="256" y2="54" stroke="#F4F5FA" strokeWidth="1" strokeOpacity="0.45" />
          <line x1="216" y1="64" x2="254" y2="66" stroke="#F4F5FA" strokeWidth="0.8" strokeOpacity="0.32" />
          <line x1="216" y1="76" x2="250" y2="78" stroke="#8B5CF6" strokeWidth="0.9" strokeOpacity="0.65" />
          <line x1="280" y1="54" x2="320" y2="52" stroke="#F4F5FA" strokeWidth="1" strokeOpacity="0.45" />
          <line x1="280" y1="66" x2="318" y2="64" stroke="#F4F5FA" strokeWidth="0.8" strokeOpacity="0.32" />
          <line x1="280" y1="78" x2="312" y2="76" stroke={secondaryHex} strokeWidth="0.9" strokeOpacity="0.7" />
          {/* Calligraphic ink flourish underneath */}
          <motion.path
            d="M198 122 Q242 110 268 120 T338 112"
            fill="none"
            stroke="#A78BFA"
            strokeWidth="1.4"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0, opacity: 0.25 }}
            whileInView={{ pathLength: 1, opacity: 0.9 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          <circle cx="338" cy="112" r="3" fill={secondaryHex} />
          <circle cx="268" cy="24" r="2.5" fill="#A78BFA" fillOpacity="0.85" />
        </g>
      )}

      {/* 9. CREACIÓN DE CONTENIDO PARA TIKTOK CON IA (AU-TK-101): Tarjeta móvil vertical, onda creativa y barras de analítica TikTok Studio */}
      {discipline === 'tiktok-lab' && (
        <g opacity={isHeader ? 0.64 : 0.54}>
          {/* Left audio/creator pulse bars */}
          <rect x="200" y="68" width="4" height="16" rx="2" fill="#EC4899" fillOpacity="0.65" />
          <rect x="209" y="54" width="4" height="30" rx="2" fill="#F472B6" fillOpacity="0.85" />
          <rect x="218" y="62" width="4" height="22" rx="2" fill="#22F3FF" fillOpacity="0.7" />
          {/* Tilted vertical creator studio card */}
          <rect x="238" y="18" width="52" height="92" rx="9" fill="none" stroke="#EC4899" strokeWidth="1.3" strokeOpacity="0.9" />
          <circle cx="264" cy="48" r="11" fill="#EC4899" fillOpacity="0.18" stroke="#F472B6" strokeWidth="1" />
          <polygon points="261,43 271,48 261,53" fill="#F4F5FA" fillOpacity="0.92" />
          <line x1="250" y1="74" x2="278" y2="74" stroke="#F4F5FA" strokeWidth="1.3" strokeOpacity="0.4" strokeLinecap="round" />
          <line x1="250" y1="82" x2="268" y2="82" stroke="#F472B6" strokeWidth="1.3" strokeOpacity="0.75" strokeLinecap="round" />
          <rect x="250" y="92" width="28" height="4" rx="2" fill="#22F3FF" fillOpacity="0.65" />
          {/* Right TikTok Studio growth & monetization bars */}
          <motion.rect
            x="306"
            y="84"
            width="8"
            height="32"
            rx="2"
            fill="#EC4899"
            fillOpacity="0.55"
            initial={prefersReduced ? false : { opacity: 0.25 }}
            whileInView={{ opacity: 0.7 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          <motion.rect
            x="319"
            y="64"
            width="8"
            height="52"
            rx="2"
            fill="#F472B6"
            fillOpacity="0.75"
            initial={prefersReduced ? false : { opacity: 0.25 }}
            whileInView={{ opacity: 0.85 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          <motion.rect
            x="332"
            y="42"
            width="8"
            height="74"
            rx="2"
            fill="#22F3FF"
            fillOpacity="0.8"
            initial={prefersReduced ? false : { opacity: 0.25 }}
            whileInView={{ opacity: 0.9 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          {/* Subtle growth arrow line */}
          <motion.path
            d="M304 72 L319 52 L336 32"
            fill="none"
            stroke="#F4F5FA"
            strokeWidth="1.2"
            strokeOpacity="0.75"
            strokeLinecap="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          <circle cx="336" cy="32" r="2.6" fill="#22F3FF" />
        </g>
      )}

      {/* 11. CINE STOP MOTION E INTELIGENCIA ARTIFICIAL (AU-AC-101): Tira 12fps + esqueleto articulado + haz de estudio + visor macro */}
      {discipline === 'stop-motion' && (
        <g opacity={isHeader ? 0.62 : 0.5}>
          {/* Tira de película stop motion superior (cuadros on twos) */}
          <rect
            x="194"
            y="18"
            width="148"
            height="28"
            rx="4"
            fill="none"
            stroke={accentHex}
            strokeWidth="1.15"
            strokeOpacity="0.8"
          />
          {[206, 232, 258, 284, 310].map((fx) => (
            <g key={fx}>
              <rect x={fx} y="22" width="18" height="20" rx="2" fill="none" stroke={accentHex} strokeWidth="0.75" strokeOpacity="0.55" />
              <circle cx={fx + 9} cy="15" r="1.4" fill="#FBBF24" fillOpacity="0.75" />
              <circle cx={fx + 9} cy="49" r="1.4" fill="#FBBF24" fillOpacity="0.75" />
            </g>
          ))}
          {/* Haz de luz clave tungsteno hacia el mini-set */}
          <path
            d="M326 60 L256 128 L296 138 Z"
            fill={accentHex}
            fillOpacity="0.14"
          />
          <circle cx="326" cy="60" r="5" fill="none" stroke="#FBBF24" strokeWidth="1.2" />
          {/* Visor macro circular con retícula */}
          <circle cx="248" cy="96" r="30" fill="none" stroke={accentHex} strokeWidth="1.1" strokeDasharray="4 3" strokeOpacity="0.75" />
          <path
            d="M214 96 L224 96 M272 96 L282 96 M248 62 L248 72 M248 120 L248 130"
            stroke="#F4F5FA"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          {/* Esqueleto articulado (armature) en arco de movimiento */}
          <motion.path
            d="M248 77 L248 100 M236 86 L248 84 L261 80 M248 100 L238 117 M248 100 L259 115"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={prefersReduced ? false : { pathLength: 0, opacity: 0.35 }}
            whileInView={{ pathLength: 1, opacity: 0.95 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          <circle cx="248" cy="73" r="4.2" fill="none" stroke="#F4F5FA" strokeWidth="1.3" />
          {/* Arco de animación onion-skin (trayectoria de salto) */}
          <motion.path
            d="M204 128 Q248 62 298 118"
            fill="none"
            stroke={accentHex}
            strokeWidth="1.2"
            strokeDasharray="3 4"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          <circle cx="204" cy="128" r="2.2" fill={accentHex} />
          <circle cx="298" cy="118" r="2.2" fill="#FBBF24" />
        </g>
      )}

      {/* 12. FOTOGRAFÍA DIGITAL (AU-EV-101): Diafragma óptico + retícula de tercios + triángulo de exposición */}
      {discipline === 'photography' && (
        <g opacity={isHeader ? 0.62 : 0.52}>
          {/* Visor con marcas de encuadre y regla de tercios */}
          <rect
            x="194"
            y="18"
            width="148"
            height="112"
            rx="6"
            fill="none"
            stroke={accentHex}
            strokeWidth="1.1"
            strokeOpacity="0.55"
          />
          <path
            d="M243 18 L243 130 M293 18 L293 130 M194 55 L342 55 M194 93 L342 93"
            stroke={accentHex}
            strokeWidth="0.65"
            strokeDasharray="3 4"
            strokeOpacity="0.4"
          />
          {/* Anillo de lente y palas de diafragma */}
          <circle cx="268" cy="74" r="34" fill="none" stroke={accentHex} strokeWidth="1.3" strokeOpacity="0.85" />
          <circle cx="268" cy="74" r="22" fill="none" stroke="#F4F5FA" strokeWidth="0.9" strokeOpacity="0.55" />
          <motion.polygon
            points="268,54 285,64 285,84 268,94 251,84 251,64"
            fill={accentHex}
            fillOpacity="0.14"
            stroke="#FBBF24"
            strokeWidth="1.15"
            initial={prefersReduced ? false : { opacity: 0.3, scale: 0.92 }}
            whileInView={{ opacity: 0.95, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          {/* Triángulo de Exposición (f / s / ISO) */}
          <motion.path
            d="M268 42 L298 98 L238 98 Z"
            fill="none"
            stroke="#F4F5FA"
            strokeWidth="1.2"
            strokeOpacity="0.8"
            strokeLinejoin="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={drawTransition}
          />
          <circle cx="268" cy="42" r="2.6" fill="#FBBF24" />
          <circle cx="298" cy="98" r="2.6" fill={accentHex} />
          <circle cx="238" cy="98" r="2.6" fill="#38BDF8" />
          {/* Esquinas del visor AF */}
          <path
            d="M204 34 L204 26 L214 26 M332 34 L332 26 L322 26 M204 114 L204 122 L214 122 M332 114 L332 122 L322 122"
            fill="none"
            stroke="#F4F5FA"
            strokeWidth="1.4"
            strokeOpacity="0.85"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
