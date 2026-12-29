import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { NEXUS_EASE } from './MotionPrimitives';

/* ============================================================================
 * 1. AMBIENT NEURAL BACKDROP (lightweight canvas constellation + drifting glow)
 *    Automatically reduces particles on mobile and pauses on reduced-motion.
 * ========================================================================== */
interface AmbientNeuralBackdropProps {
  subtle?: boolean;
}

export function AmbientNeuralBackdrop({ subtle = false }: AmbientNeuralBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const count = subtle ? (isMobile ? 8 : 16) : isMobile ? 14 : 32;
    const maxDist = isMobile ? 110 : 155;
    const colors = ['#00E5FF', '#7653D6', '#C83DFF', '#F4F5FA'];

    const nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      r: 1 + Math.random() * 1.35,
      color: colors[i % colors.length],
    }));

    const draw = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;

        // Subtle neural link lines
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (subtle ? 0.08 : 0.14);
            ctx.strokeStyle = `rgba(118, 83, 214, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = n.color;
        ctx.globalAlpha = subtle ? 0.26 : 0.45;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReduced, subtle]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Drifting ambient neon aurora halos */}
      <div
        className="absolute -top-48 left-[-12%] w-[560px] h-[560px] rounded-full blur-[150px] animate-nexus-drift"
        style={{
          opacity: subtle ? 0.07 : 0.13,
          background:
            'radial-gradient(circle, rgba(118,83,214,0.75) 0%, rgba(0,229,255,0.28) 50%, transparent 74%)',
        }}
      />
      <div
        className="absolute bottom-[-220px] right-[-10%] w-[520px] h-[520px] rounded-full blur-[150px] animate-nexus-drift"
        style={{
          opacity: subtle ? 0.06 : 0.11,
          animationDelay: '-6s',
          background:
            'radial-gradient(circle, rgba(200,61,255,0.62) 0%, rgba(118,83,214,0.22) 55%, transparent 75%)',
        }}
      />
      {!prefersReduced && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
        />
      )}
    </div>
  );
}

/* ============================================================================
 * 2. ACCESSIBLE FINE-POINTER LUMINOUS CURSOR HALO
 *    Only mounts on desktop fine pointers; preserves native cursor & a11y.
 * ========================================================================== */
export function CinematicCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 360, damping: 32, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 360, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced) {
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('button, a, [role="button"], input, select, textarea, article.cursor-pointer')
      );
      setHoveringInteractive(isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, rawX, rawY, visible]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[60] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{ x, y }}
      animate={{
        width: hoveringInteractive ? 44 : 26,
        height: hoveringInteractive ? 44 : 26,
        borderColor: hoveringInteractive
          ? 'rgba(0, 229, 255, 0.72)'
          : 'rgba(168, 85, 247, 0.36)',
        backgroundColor: hoveringInteractive
          ? 'rgba(0, 229, 255, 0.08)'
          : 'rgba(118, 83, 214, 0.03)',
        boxShadow: hoveringInteractive
          ? '0 0 24px rgba(0, 229, 255, 0.35)'
          : '0 0 12px rgba(168, 85, 247, 0.16)',
      }}
      transition={{ duration: 0.2, ease: NEXUS_EASE }}
      initial={false}
    >
      <div className="w-full h-full rounded-full border border-inherit" />
    </motion.div>
  );
}

/* ============================================================================
 * 3. KINETIC TYPOGRAPHY: MASKED WORD-BY-WORD REVEAL
 * ========================================================================== */
interface KineticWordRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  highlightWords?: string[];
  highlightClassName?: string;
}

export function KineticWordReveal({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  highlightWords = [],
  highlightClassName = 'nexus-text-gradient',
}: KineticWordRevealProps) {
  const prefersReduced = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  // Observe the UNCLIPPED outer heading element (never the translated child span)
  const inView = useInView(headingRef, { once: true, amount: 0.05 });
  const shouldReveal = as === 'h1' ? true : inView;
  const words = text.split(' ');
  const normalizedHighlights = highlightWords.map((w) => w.toLowerCase());

  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => {
          const clean = word.toLowerCase().replace(/[.,;:!?¿¡]/g, '');
          const isHighlighted = normalizedHighlights.includes(clean);
          return (
            <span key={`${word}-${idx}`} className={isHighlighted ? highlightClassName : undefined}>
              {word}
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag ref={headingRef} className={className} aria-label={text}>
      {words.map((word, idx) => {
        const clean = word.toLowerCase().replace(/[.,;:!?¿¡]/g, '');
        const isHighlighted = normalizedHighlights.includes(clean);
        return (
          <span
            key={`${word}-${idx}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em]"
          >
            <motion.span
              className={`inline-block ${isHighlighted ? highlightClassName : ''}`}
              initial={{ y: '105%', opacity: 0 }}
              animate={shouldReveal ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
              transition={{
                duration: 0.6,
                delay: delay + idx * 0.04,
                ease: NEXUS_EASE,
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

/* ============================================================================
 * 4. KINETIC HERO TRIPTYCH — INDEPENDENT CHOREOGRAPHY FOR
 *    "Aprende." / "Desarrolla." / "Transforma."
 * ========================================================================== */
export function KineticHeroTriptych() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 20%', 'end start'],
  });
  const shiftRight = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 28]);
  const shiftLeft = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -22]);

  if (prefersReduced) {
    return (
      <h1
        ref={containerRef}
        className="font-display font-bold tracking-tight nexus-neon-heading leading-[1.02]"
        style={{ fontSize: 'clamp(2.9rem, 5.9vw, 5.3rem)' }}
      >
        <span className="block">Aprende.</span>
        <span className="block">Desarrolla.</span>
        <span className="block nexus-text-gradient">Transforma.</span>
      </h1>
    );
  }

  return (
    <h1
      ref={containerRef}
      className="font-display font-bold tracking-tight leading-[1.02] select-none"
      style={{ fontSize: 'clamp(2.9rem, 5.9vw, 5.3rem)' }}
      aria-label="Aprende. Desarrolla. Transforma."
    >
      {/* Word 1: Glides smoothly from left through clip mask */}
      <span className="block overflow-hidden pb-1">
        <motion.span
          style={{ x: shiftLeft }}
          initial={{ x: -52, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.72, delay: 0.06, ease: NEXUS_EASE }}
          className="inline-block nexus-neon-heading"
        >
          Aprende.
        </motion.span>
      </span>

      {/* Word 2: Rises vertically from baseline mask with depth */}
      <span className="block overflow-hidden pb-1">
        <motion.span
          initial={{ y: '105%', opacity: 0, scale: 0.96 }}
          animate={{ y: '0%', opacity: 1, scale: 1 }}
          transition={{ duration: 0.78, delay: 0.22, ease: NEXUS_EASE }}
          className="inline-block nexus-neon-heading"
        >
          Desarrolla.
        </motion.span>
      </span>

      {/* Word 3: Sweeps in with luminous neon gradient & gentle horizontal scroll parallax */}
      <span className="block overflow-hidden pb-2">
        <motion.span
          style={{ x: shiftRight }}
          initial={{ y: '110%', x: 24, opacity: 0 }}
          animate={{ y: '0%', x: 0, opacity: 1 }}
          transition={{ duration: 0.86, delay: 0.38, ease: NEXUS_EASE }}
          className="inline-block nexus-text-gradient"
        >
          Transforma.
        </motion.span>
      </span>
    </h1>
  );
}

/* ============================================================================
 * 5. SCROLL-REACTIVE OPACITY EDITORIAL STATEMENT (Apple-style illumination)
 * ========================================================================== */
interface ScrollOpacityTextProps {
  text: string;
  className?: string;
}

function ScrollOpacityTextActive({ text, className = '' }: ScrollOpacityTextProps) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 88%', 'center 48%'],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.42, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [16, 0]);

  return (
    <motion.p ref={ref} style={{ opacity, y }} className={`relative ${className}`.trim()}>
      {text}
    </motion.p>
  );
}

export function ScrollOpacityText({ text, className = '' }: ScrollOpacityTextProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  return <ScrollOpacityTextActive text={text} className={className} />;
}

/* ============================================================================
 * 6. SCROLL-DRIVEN HORIZONTAL KINETIC TYPOGRAPHIC RIBBON
 * ========================================================================== */
interface ScrollKineticMarqueeProps {
  items: string[];
}

export function ScrollKineticMarquee({ items }: ScrollKineticMarqueeProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);

  const repeated = [...items, ...items];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative w-full overflow-hidden border-y border-[rgba(244,245,250,0.08)] bg-[#0B0F1E]/75 py-4 select-none"
    >
      <motion.div
        style={{ x: prefersReduced ? 0 : x }}
        className="flex items-center gap-10 whitespace-nowrap px-6"
      >
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-10 font-mono-tabular text-xs sm:text-sm tracking-[0.18em] uppercase text-[#9BA3BE]"
          >
            <span className={idx % 3 === 0 ? 'nexus-neon-cyan' : 'text-[#D6DCF2]'}>
              {label}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#7653D6]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ============================================================================
 * 7. SPOTLIGHT TILT CARD (Subtle 3D tilt + mouse-tracking neon spotlight)
 * ========================================================================== */
interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  accentHex?: string;
}

export function SpotlightTiltCard({
  children,
  className = '',
  onClick,
  accentHex,
}: SpotlightTiltCardProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);

    if (!prefersReduced && window.matchMedia('(pointer: fine)').matches) {
      const rx = ((y / rect.height) - 0.5) * -5.5;
      const ry = ((x / rect.width) - 0.5) * 5.5;
      setTilt({ rx, ry });
    }
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform:
          prefersReduced || (tilt.rx === 0 && tilt.ry === 0)
            ? undefined
            : `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-3px)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 110ms ease-out',
        ...(accentHex ? { ['--card-accent' as string]: accentHex } : {}),
      }}
      className={`nexus-spotlight-card will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

/* ============================================================================
 * 8. MAGNETIC CTA BUTTON WRAPPER (preserves exact button semantics & onClick)
 * ========================================================================== */
interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.16,
}: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.3 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.3 });

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !window.matchMedia('(pointer: fine)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(Math.max(-6, Math.min(6, dx)));
    rawY.set(Math.max(-6, Math.min(6, dy)));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================================
 * 9. ANIMATED EDITORIAL SECTION DIVIDER BEAM
 * ========================================================================== */
export function EditorialSectionDivider() {
  const prefersReduced = useReducedMotion();

  return (
    <div aria-hidden="true" className="max-w-[1320px] mx-auto px-5 sm:px-8">
      <motion.div
        initial={prefersReduced ? false : { scaleX: 0, opacity: 0.2 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.85, ease: NEXUS_EASE }}
        className="h-px w-full origin-left"
        style={{
          background:
            'linear-gradient(90deg, rgba(118,83,214,0.55) 0%, rgba(0,229,255,0.45) 45%, rgba(200,61,255,0.28) 78%, transparent 100%)',
        }}
      />
    </div>
  );
}
