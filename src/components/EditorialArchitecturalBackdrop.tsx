import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import type { PageRoute } from '../types/academy';
import { AULEVORA_EASE } from '../lib/motionSystem';

export type EditorialBackdropVariant = 'home' | 'catalog' | 'program' | 'study' | 'portal';

export function resolveEditorialBackdropVariant(route: PageRoute): EditorialBackdropVariant {
  if (route === 'inicio') return 'home';
  if (route === 'catalogo' || route === 'escuelas' || route === 'talleres' || route === 'freelab') {
    return 'catalog';
  }
  if (route === 'curso') return 'program';
  if (route === 'coleccion') return 'study';
  if (route === 'campus' || route === 'admin' || route === 'faculty' || route === 'control') {
    return 'portal';
  }
  return 'catalog';
}

interface EditorialArchitecturalBackdropProps {
  variant: EditorialBackdropVariant;
}

/**
 * Premium Dark Editorial + Architectural Backdrop for AULEVORA.
 * Replaces grids and blurred glowing blobs with sculpted dark charcoal/graphite planes,
 * asymmetric geometric architecture, razor-thin electric-blue & crimson accents,
 * controlled lateral rim lighting, and real scroll-linked parallax depth.
 */
export function EditorialArchitecturalBackdrop({ variant }: EditorialArchitecturalBackdropProps) {
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const isHome = variant === 'home';
  const isCatalog = variant === 'catalog';
  const isProgram = variant === 'program';
  const isStudy = variant === 'study';
  const isPortal = variant === 'portal';

  // Subtle slow-drifting ambient particles (no spiderweb grid lines; paused when hidden or reduced-motion)
  useEffect(() => {
    if (prefersReduced || isStudy || isPortal) return;
    const canvas = particleCanvasRef.current;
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

    const mobile = width < 768;
    const count = isHome ? (mobile ? 26 : 58) : isCatalog ? (mobile ? 18 : 36) : mobile ? 12 : 24;
    const palette = ['#60A5FA', '#93C5FD', '#F4F5FA', '#38BDF8', '#EF4444'];

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.75 + Math.random() * 1.65,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.08 - Math.random() * 0.22,
      baseAlpha: 0.18 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.014,
      color: i % 9 === 0 ? '#EF4444' : palette[i % 4],
    }));

    const render = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const alpha = p.baseAlpha * (0.6 + 0.4 * Math.sin(p.phase));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    window.addEventListener('resize', resize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReduced, isHome, isCatalog, isProgram, isStudy, isPortal]);

  const { scrollYProgress } = useScroll();
  const planeSlowY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const planeFastY = useTransform(scrollYProgress, [0, 1], [0, -145]);
  const arcRotate = useTransform(scrollYProgress, [0, 1], [0, 6]);

  const animateScroll = !prefersReduced && isDesktop;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05070E]"
    >
      {/* 1. Sculpted charcoal-to-graphite architectural base surface */}
      <div
        className="absolute inset-0"
        style={{
          background: isStudy
            ? 'linear-gradient(180deg, #070A12 0%, #05070E 100%)'
            : isPortal
            ? 'linear-gradient(180deg, #080B14 0%, #05070E 100%)'
            : 'linear-gradient(165deg, #080C17 0%, #05070E 52%, #070911 100%)',
        }}
      />

      {/* 2. Controlled directional lateral rim lighting (sculpted studio edge, NOT blobs) */}
      {(isHome || isCatalog || isProgram) && (
        <>
          <div
            className="absolute inset-y-0 left-0 w-[2px]"
            style={{
              background: isHome
                ? 'linear-gradient(180deg, transparent 5%, rgba(59,130,246,0.55) 28%, rgba(239,68,68,0.35) 68%, transparent 95%)'
                : 'linear-gradient(180deg, transparent 10%, rgba(59,130,246,0.32) 45%, transparent 90%)',
            }}
          />
          <div
            className="absolute top-0 inset-x-0 h-[1px]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.45) 35%, rgba(239,68,68,0.3) 72%, transparent 100%)',
            }}
          />
        </>
      )}

      {/* 3. Large-scale asymmetric dark architectural planes & sweeping precision arcs */}
      {(isHome || isCatalog || isProgram) && (
        <svg
          viewBox="0 0 1440 960"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="au-plane-a" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#11182C" stopOpacity={isHome ? '0.62' : '0.38'} />
              <stop offset="100%" stopColor="#070A13" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="au-plane-b" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0E1526" stopOpacity={isHome ? '0.52' : '0.28'} />
              <stop offset="100%" stopColor="#05070E" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="au-edge-blue" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
              <stop offset="45%" stopColor="#60A5FA" stopOpacity={isHome ? '0.42' : '0.24'} />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="au-edge-red" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0" />
              <stop offset="52%" stopColor="#EF4444" stopOpacity={isHome ? '0.34' : '0.18'} />
              <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Back asymmetric architectural monolith plane (slow scroll parallax) */}
          <motion.g style={animateScroll ? { y: planeSlowY } : undefined}>
            <polygon
              points="760,-60 1500,-60 1500,620 980,460"
              fill="url(#au-plane-a)"
            />
            <motion.line
              x1="760"
              y1="-60"
              x2="980"
              y2="460"
              stroke="url(#au-edge-blue)"
              strokeWidth="1.25"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.15, ease: AULEVORA_EASE }}
            />
            <motion.line
              x1="980"
              y1="460"
              x2="1500"
              y2="620"
              stroke="url(#au-edge-red)"
              strokeWidth="1"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.3, delay: 0.15, ease: AULEVORA_EASE }}
            />
          </motion.g>

          {/* Lower-left stepped editorial wedge (faster scroll parallax) */}
          {isHome && (
            <motion.g
              className="hidden md:block"
              style={animateScroll ? { y: planeFastY } : undefined}
            >
              <polygon
                points="-80,540 520,760 340,1040 -80,1040"
                fill="url(#au-plane-b)"
              />
              <motion.line
                x1="-80"
                y1="540"
                x2="520"
                y2="760"
                stroke="url(#au-edge-red)"
                strokeWidth="1.15"
                initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.2, ease: AULEVORA_EASE }}
              />
            </motion.g>
          )}

          {/* Single large-scale precision architectural arc */}
          {(isHome || isCatalog) && (
            <motion.g
              className="hidden md:block"
              style={
                animateScroll
                  ? { rotate: arcRotate, transformOrigin: '1120px 260px' }
                  : undefined
              }
            >
              <motion.path
                d="M 420 -80 A 680 680 0 0 0 1520 740"
                fill="none"
                stroke="url(#au-edge-blue)"
                strokeWidth="1.1"
                initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: AULEVORA_EASE }}
              />
              {isHome && (
                <motion.path
                  d="M 610 -60 A 520 520 0 0 0 1480 560"
                  fill="none"
                  stroke="url(#au-edge-red)"
                  strokeWidth="0.85"
                  strokeDasharray="6 10"
                  initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.7 }}
                  transition={{ duration: 1.7, delay: 0.2, ease: AULEVORA_EASE }}
                />
              )}
            </motion.g>
          )}
        </svg>
      )}

      {/* 4. Subtle floating ambient particles behind architectural layers */}
      {!prefersReduced && !isStudy && !isPortal && (
        <canvas
          ref={particleCanvasRef}
          className="absolute inset-0 w-full h-full opacity-85"
        />
      )}

      {/* 5. Subtle vertical architectural seam for calm reading & portal pages */}
      {(isStudy || isPortal) && (
        <div
          className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1360px] border-x border-white/[0.025]"
        />
      )}

      {/* 5. Fine editorial matte paper grain (zero image files, desktop only) */}
      <div
        className="absolute inset-0 opacity-[0.018] mix-blend-overlay hidden sm:block"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
