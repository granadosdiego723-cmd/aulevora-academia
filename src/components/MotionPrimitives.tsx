import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { DisciplineVisualArtwork } from './DisciplineVisualArtwork';
import { AULEVORA_EASE, PAGE_ROUTE_VARIANTS } from '../lib/motionSystem';

export const NEXUS_EASE = AULEVORA_EASE;

export const EDITORIAL_IMAGES = {
  campusAtrium: '/src/assets/images/editorial_nexus_campus_1798328147724.jpg',
  freeLabStudio: '/src/assets/images/editorial_nexus_freelab_1798328149848.jpg',
  workshopsAuditorium: '/src/assets/images/editorial_nexus_workshops_1798328150467.jpg',
} as const;

interface NexusLoaderProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function NexusLoader({ label, size = 'md' }: NexusLoaderProps) {
  const dim = size === 'sm' ? 20 : size === 'lg' ? 44 : 28;
  return (
    <div className="inline-flex items-center gap-3" role="status" aria-live="polite">
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="22"
          cy="22"
          r="19"
          stroke="rgba(244,245,250,0.12)"
          strokeWidth="1.5"
        />
        <g className="animate-nexus-orbit origin-center" style={{ transformOrigin: '22px 22px' }}>
          <path
            d="M22 3 A19 19 0 0 1 41 22"
            stroke="#00E5FF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
        <g
          className="animate-nexus-orbit-reverse origin-center"
          style={{ transformOrigin: '22px 22px' }}
        >
          <path
            d="M22 34 A12 12 0 0 1 10 22"
            stroke="#C83DFF"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </g>
        <polygon
          points="22,15 28,22 22,29 16,22"
          fill="#7653D6"
          fillOpacity="0.45"
          stroke="#F4F5FA"
          strokeOpacity="0.7"
          strokeWidth="1"
        />
      </svg>
      {label && <span className="text-sm text-[#9BA3BE]">{label}</span>}
    </div>
  );
}

export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left pointer-events-none"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #7653D6 0%, #00E5FF 65%, #C83DFF 100%)',
      }}
    />
  );
}

interface PageTransitionProps {
  routeKey: string;
  children: ReactNode;
}

export function PageTransition({ routeKey, children }: PageTransitionProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div key={routeKey}>{children}</div>;
  }

  return (
    <motion.div
      key={routeKey}
      variants={PAGE_ROUTE_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();
  const [fallbackVisible, setFallbackVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const fallbackTimer = window.setTimeout(() => setFallbackVisible(true), 1600);
    return () => window.clearTimeout(fallbackTimer);
  }, [prefersReduced]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === 'left'
      ? { opacity: 0, x: -24, y: 0 }
      : direction === 'right'
      ? { opacity: 0, x: 24, y: 0 }
      : { opacity: 0, y: 24, x: 0 };

  return (
    <motion.div
      initial={initialOffset}
      animate={fallbackVisible ? { opacity: 1, x: 0, y: 0 } : undefined}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.01, margin: '0px 0px 220px 0px' }}
      transition={{ duration: 0.34, delay: Math.min(delay, 0.16), ease: NEXUS_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskedEditorialHeadingProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3';
}

/**
 * Editorial masked reveal: headline slides cleanly upward out of a tight overflow clip.
 */
export function MaskedEditorialHeading({
  children,
  className = '',
  delay = 0,
  as = 'h2',
}: MaskedEditorialHeadingProps) {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(as === 'h1');
  const Tag = as;

  useEffect(() => {
    if (prefersReduced || as === 'h1') {
      setRevealed(true);
      return;
    }
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }
    const fallbackTimer =
      typeof window === 'undefined'
        ? null
        : window.setTimeout(() => setRevealed(true), 1600);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 160px 0px' }
    );
    observer.observe(el);
    return () => {
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [prefersReduced, as]);

  if (prefersReduced) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <div ref={wrapperRef} className="overflow-hidden">
      <motion.div
        initial={{ y: 28, opacity: 0 }}
        animate={revealed ? { y: 0, opacity: 1 } : { y: 28, opacity: 0 }}
        transition={{ duration: 0.58, delay, ease: NEXUS_EASE }}
      >
        <Tag className={className}>{children}</Tag>
      </motion.div>
    </div>
  );
}

interface ScrollScaleMediaProps {
  children: ReactNode;
  className?: string;
}

function ScrollScaleMediaActive({ children, className = '' }: ScrollScaleMediaProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.45], [0.65, 1]);

  return (
    <div ref={ref} className={`relative ${className}`.trim()}>
      <motion.div style={{ scale, opacity, willChange: 'transform, opacity' }}>
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked scale reveal for visual frames and artwork (desktop only; static on reduced motion).
 */
export function ScrollScaleMedia({ children, className = '' }: ScrollScaleMediaProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return <ScrollScaleMediaActive className={className}>{children}</ScrollScaleMediaActive>;
}

interface ScrollParallaxLayerProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

function ScrollParallaxLayerActive({
  children,
  offset = 28,
  className = '',
}: ScrollParallaxLayerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative ${className}`.trim()}>
      <motion.div style={{ y, willChange: 'transform' }}>{children}</motion.div>
    </div>
  );
}

/**
 * Scroll-linked vertical parallax layer.
 * Uses GPU-friendly translateY and automatically disables on mobile (< 768px) and prefers-reduced-motion.
 */
export function ScrollParallaxLayer({
  children,
  offset = 28,
  className = '',
}: ScrollParallaxLayerProps) {
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  if (prefersReduced || !isDesktop) {
    return <div className={className}>{children}</div>;
  }

  return (
    <ScrollParallaxLayerActive offset={offset} className={className}>
      {children}
    </ScrollParallaxLayerActive>
  );
}

interface AnimatedDividerLineProps {
  className?: string;
  accentHex?: string;
}

/**
 * Progressive hairline divider that draws horizontally on scroll.
 */
export function AnimatedDividerLine({
  className = '',
  accentHex = '#3B82F6',
}: AnimatedDividerLineProps) {
  const prefersReduced = useReducedMotion();
  const [fallbackVisible, setFallbackVisible] = useState(false);
  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const fallbackTimer = window.setTimeout(() => setFallbackVisible(true), 1600);
    return () => window.clearTimeout(fallbackTimer);
  }, [prefersReduced]);

  const style = {
    background: `linear-gradient(90deg, transparent 0%, ${accentHex}66 25%, #EF444466 75%, transparent 100%)`,
  };

  if (prefersReduced) {
    return <div aria-hidden="true" className={`h-px w-full ${className}`} style={style} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.25 }}
      animate={fallbackVisible ? { scaleX: 1, opacity: 1 } : undefined}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.1, margin: '0px 0px 160px 0px' }}
      transition={{ duration: 0.65, ease: NEXUS_EASE }}
      className={`h-px w-full origin-center ${className}`}
      style={style}
    />
  );
}

interface EditorialImageFrameProps {
  src: string;
  alt: string;
  title: string;
  accentHex?: string;
  className?: string;
  priority?: boolean;
  scrimVariant?: 'bottom' | 'left' | 'subtle';
}

export function EditorialImageFrame({
  src,
  alt,
  title,
  accentHex = '#00E5FF',
  className = '',
  priority = false,
  scrimVariant = 'bottom',
}: EditorialImageFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative overflow-hidden bg-[#101426] flex items-end p-6 ${className}`}
        style={{
          backgroundImage: `radial-gradient(circle at 78% 22%, ${accentHex}38, transparent 62%), linear-gradient(135deg, #0D1122 0%, #161C34 100%)`,
        }}
      >
        <div className="space-y-1">
          <p className="text-xs font-mono-tabular text-[#9BA3BE]">AULEVORA</p>
          <p className="font-display text-base font-semibold text-[#F4F5FA]">{title}</p>
        </div>
      </div>
    );
  }

  const scrimClass =
    scrimVariant === 'left'
      ? 'bg-gradient-to-r from-[#090B14]/92 via-[#090B14]/65 to-[#090B14]/25'
      : scrimVariant === 'subtle'
      ? 'bg-gradient-to-t from-[#090B14]/65 via-[#090B14]/15 to-transparent'
      : 'bg-gradient-to-t from-[#090B14]/88 via-[#090B14]/35 to-transparent';

  return (
    <div className={`relative overflow-hidden bg-[#101426] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${scrimClass}`} />
    </div>
  );
}

function hashCourseCode(code: string): number {
  let h = 0;
  for (let i = 0; i < code.length; i++) {
    h = (h * 31 + code.charCodeAt(i)) % 997;
  }
  return h;
}

interface CourseVisualBannerProps {
  imageUrl: string;
  imageAlt: string;
  accentHex: string;
  courseCode: string;
  schoolShortName: string;
  level: string;
  title: string;
  className?: string;
}

/**
 * Differentiated panoramic editorial composition for every course card.
 * Uses the school's real visual artwork plus deterministic optical framing and
 * subtle geometric motif variation derived solely from existing course metadata.
 */
export function CourseVisualBanner({
  imageUrl,
  imageAlt,
  accentHex,
  courseCode,
  schoolShortName,
  level,
  title,
  className = 'h-40',
}: CourseVisualBannerProps) {
  const [failed, setFailed] = useState(false);
  const seed = hashCourseCode(courseCode);
  const focalX = 28 + (seed % 46);
  const focalY = 24 + ((seed * 7) % 44);

  return (
    <div className={`relative overflow-hidden bg-[#0D1122] ${className}`}>
      {!failed ? (
        <img
          src={imageUrl}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          style={{ objectPosition: `${focalX}% ${focalY}%` }}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] opacity-80 group-hover:opacity-95"
        />
      ) : (
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at ${focalX}% ${focalY}%, ${accentHex}40, transparent 65%), linear-gradient(145deg, #0D1122 0%, #171E38 100%)`,
          }}
        />
      )}

      {/* Chromatic ambient tint & calibrated contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${focalX}% 15%, ${accentHex}2A 0%, transparent 58%), linear-gradient(180deg, rgba(9,11,20,0.22) 0%, rgba(9,11,20,0.58) 58%, rgba(13,17,34,0.96) 100%)`,
        }}
      />

      {/* Discipline-specific animated SVG motif per program */}
      <DisciplineVisualArtwork
        courseCode={courseCode}
        accentHex={accentHex}
        variant="card"
        className="absolute inset-0 w-full h-full opacity-75 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Clean unboxed editorial metadata anchored over calibrated dark scrim */}
      <div className="absolute inset-x-0 bottom-0 px-5 pb-3.5 pt-8 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono-tabular text-[11px] font-medium tracking-wide" style={{ color: accentHex }}>
            {courseCode}
          </p>
          <p className="text-[11px] text-[#F4F5FA]/85 leading-tight line-clamp-1">{schoolShortName}</p>
        </div>
        <span className="font-mono-tabular text-[10px] text-[#F4F5FA]/75 whitespace-nowrap shrink-0">
          {level}
        </span>
      </div>
      {/* Animated luminous accent rail on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
        style={{
          background: `linear-gradient(90deg, ${accentHex} 0%, #22F3FF 60%, #C83DFF 100%)`,
          boxShadow: `0 0 12px ${accentHex}`,
        }}
      />
      <span className="sr-only">{title}</span>
    </div>
  );
}
