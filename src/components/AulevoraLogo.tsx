import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import aulevoraLogo from '../assets/aulevora-logo.jpg';
import { AULEVORA_EASE, AULEVORA_SPRING } from '../lib/motionSystem';

interface AulevoraLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  showSlogan?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-10 h-10 p-1 rounded-xl',
  md: 'w-12 h-12 p-1 rounded-xl',
  lg: 'w-20 h-20 sm:w-24 sm:h-24 p-1.5 rounded-2xl',
};

// Prevents replaying the full cinematic entrance on every re-render or quick tab switch
let hasPlayedHeroLogoEntrance = false;

/**
 * Official compact AULEVORA — Academia Digital logo component (Navbar, Footer, Access).
 * Uses exact original asset without altering proportions, colors, or graphic elements.
 */
export function AulevoraLogo({
  size = 'sm',
  showText = true,
  showSlogan = false,
  className = '',
}: AulevoraLogoProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.span
      whileHover={reducedMotion ? undefined : { scale: 1.02 }}
      transition={AULEVORA_SPRING}
      className={`inline-flex items-center gap-3 ${className}`}
    >
      <motion.span
        whileHover={
          reducedMotion
            ? undefined
            : {
                scale: 1.05,
                boxShadow: '0 0 24px -4px rgba(59,130,246,0.75)',
              }
        }
        transition={AULEVORA_SPRING}
        className={`inline-flex items-center justify-center shrink-0 overflow-hidden bg-[#05070E] border border-[#3B82F6]/45 shadow-[0_0_16px_-6px_rgba(59,130,246,0.5)] ${SIZE_CLASSES[size]}`}
      >
        <img
          src={aulevoraLogo}
          alt="Logotipo oficial de AULEVORA — Academia Digital"
          className="w-full h-full object-contain"
        />
      </motion.span>
      {showText && (
        <span className="flex flex-col leading-none text-left">
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#FFFFFF]">
            AULEVORA
          </span>
          <span className="font-mono-tabular text-[10px] tracking-[0.2em] text-[#60A5FA] font-semibold mt-0.5 uppercase">
            ACADEMIA DIGITAL
          </span>
          {showSlogan && (
            <span className="hidden xl:block font-mono-tabular text-[9px] tracking-[0.18em] text-[#C4CAD4] mt-1">
              APRENDE · CREA · TRANSFORMA
            </span>
          )}
        </span>
      )}
    </motion.span>
  );
}

interface AulevoraHeroMarkProps {
  className?: string;
}

/**
 * Signature Cinematic Hero Mark for the official AULEVORA emblem:
 * 1. Preserves the exact original logo artwork untouched (zero deformation/cropping).
 * 2. Entrance: rises smoothly from a slightly lower offset with masked reveal, subtle tilt alignment,
 *    and a brief electric-blue illumination sweep, then settles cleanly.
 * 3. Ambient life: slow vertical levitation + breathing directional edge glow.
 * 4. Interactive: tactile spring scale + luminous glow lift on hover/tap (mobile-friendly).
 * 5. Strictly respects prefers-reduced-motion.
 */
export function AulevoraHeroMark({ className = '' }: AulevoraHeroMarkProps) {
  const reducedMotion = useReducedMotion();
  const [shouldPlayFullEntrance] = useState(() => !hasPlayedHeroLogoEntrance);
  const [entranceSettled, setEntranceSettled] = useState(
    () => hasPlayedHeroLogoEntrance || Boolean(reducedMotion)
  );
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    hasPlayedHeroLogoEntrance = true;
    if (reducedMotion || !shouldPlayFullEntrance) {
      setEntranceSettled(true);
      return;
    }
    const timer = window.setTimeout(() => setEntranceSettled(true), 920);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, shouldPlayFullEntrance]);

  return (
    <motion.div
      initial={
        reducedMotion
          ? false
          : shouldPlayFullEntrance
          ? { opacity: 0, y: 28, scale: 0.94 }
          : { opacity: 0, y: 10 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: reducedMotion ? 0 : shouldPlayFullEntrance ? 0.72 : 0.34,
        ease: AULEVORA_EASE,
      }}
      className={`relative rounded-3xl bg-gradient-to-b from-[#0E1526] to-[#060913] border border-[#243049] p-5 sm:p-7 overflow-hidden shadow-[0_32px_72px_-32px_rgba(0,0,0,0.95)] ${className}`}
    >
      {/* Sculpted architectural studio top beam */}
      <motion.div
        aria-hidden="true"
        initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.15, ease: AULEVORA_EASE }}
        className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] origin-center bg-gradient-to-r from-transparent via-[#60A5FA] to-transparent"
      />

      {/* Brief luminous entrance sweep across the frame */}
      {!reducedMotion && shouldPlayFullEntrance && (
        <motion.div
          aria-hidden="true"
          initial={{ x: '-120%', opacity: 0 }}
          animate={{ x: '140%', opacity: [0, 0.55, 0] }}
          transition={{ duration: 1.05, delay: 0.35, ease: AULEVORA_EASE }}
          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#60A5FA]/25 to-transparent"
        />
      )}

      {/* Interactive architectural stage for official emblem */}
      <motion.button
        type="button"
        onClick={() => setPulseCount((prev) => prev + 1)}
        whileHover={reducedMotion ? undefined : { y: -3 }}
        whileTap={reducedMotion ? undefined : { scale: 0.985 }}
        transition={AULEVORA_SPRING}
        aria-label="Insignia oficial AULEVORA — Academia Digital"
        className="group relative w-full rounded-2xl bg-[#05070E] border border-[#1E2942] hover:border-[#3B82F6]/65 p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#60A5FA] overflow-hidden"
      >
        {/* Precision architectural corner registration marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 left-3.5 w-4 h-4 border-t-2 border-l-2 border-[#3B82F6]/60 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-[#60A5FA]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 right-3.5 w-4 h-4 border-t-2 border-r-2 border-[#EF4444]/55 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-[#F87171]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3.5 left-3.5 w-4 h-4 border-b-2 border-l-2 border-[#EF4444]/55 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-[#F87171]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3.5 right-3.5 w-4 h-4 border-b-2 border-r-2 border-[#3B82F6]/60 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-[#60A5FA]"
        />

        {/* Subtle breathing directional rim glow behind the emblem (NOT an unfocused giant blob) */}
        <motion.div
          aria-hidden="true"
          animate={
            reducedMotion
              ? undefined
              : {
                  opacity: [0.3, 0.62, 0.3],
                  scale: [0.95, 1.03, 0.95],
                }
          }
          transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute w-52 h-52 rounded-2xl border border-[#3B82F6]/20 shadow-[0_0_54px_-14px_rgba(59,130,246,0.55),inset_0_0_28px_-14px_rgba(239,68,68,0.28)]"
        />

        {/* Interactive click/tap pulse */}
        {!reducedMotion && pulseCount > 0 && (
          <motion.span
            key={pulseCount}
            aria-hidden="true"
            initial={{ opacity: 0.65, scale: 0.88 }}
            animate={{ opacity: 0, scale: 1.12 }}
            transition={{ duration: 0.6, ease: AULEVORA_EASE }}
            className="pointer-events-none absolute inset-4 rounded-xl border-2 border-[#60A5FA]/65"
          />
        )}

        {/* Official Untouched Logo Image: Entrance Reveal -> Continuous Subtle Levitation */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : shouldPlayFullEntrance
              ? {
                  opacity: 0,
                  y: 30,
                  scale: 0.9,
                  rotate: -2,
                  clipPath: 'inset(100% 0% 0% 0%)',
                }
              : { opacity: 0, scale: 0.97 }
          }
          animate={
            reducedMotion
              ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
              : entranceSettled
              ? {
                  opacity: 1,
                  y: [0, -7, 0],
                  scale: 1,
                  rotate: 0,
                  clipPath: 'inset(0% 0% 0% 0%)',
                }
              : {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  rotate: 0,
                  clipPath: 'inset(0% 0% 0% 0%)',
                }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : entranceSettled
              ? {
                  y: { duration: 5.6, repeat: Infinity, ease: 'easeInOut' },
                  default: { duration: 0.45, ease: AULEVORA_EASE },
                }
              : {
                  duration: shouldPlayFullEntrance ? 0.85 : 0.35,
                  delay: shouldPlayFullEntrance ? 0.08 : 0,
                  ease: AULEVORA_EASE,
                }
          }
          whileHover={reducedMotion ? undefined : { scale: 1.045 }}
          className="relative z-10 w-full max-w-[232px] sm:max-w-[260px] aspect-square flex items-center justify-center p-2"
        >
          <img
            src={aulevoraLogo}
            alt="Logotipo oficial de AULEVORA — Academia Digital"
            className="w-full h-full object-contain drop-shadow-[0_16px_34px_rgba(37,99,235,0.34)] transition-all duration-300 group-hover:drop-shadow-[0_18px_42px_rgba(96,165,250,0.52)]"
          />
        </motion.div>

        {/* Integrated Wordmark & Slogan */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.52,
            delay: reducedMotion ? 0 : shouldPlayFullEntrance ? 0.32 : 0.08,
            ease: AULEVORA_EASE,
          }}
          className="relative z-10 mt-4 pt-4 w-full border-t border-[#1D2842] space-y-1.5"
        >
          <p className="font-display text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#FFFFFF]">
            AULEVORA
          </p>
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.26em] text-[#60A5FA] font-semibold">
            ACADEMIA DIGITAL
          </p>
          <div className="flex items-center justify-center gap-2 pt-1.5">
            <span className="h-[1.5px] w-7 bg-gradient-to-r from-transparent to-[#3B82F6]" />
            <span className="text-xs font-medium tracking-[0.06em] text-[#C4CAD4]">
              Aprende. Crea. Transforma.
            </span>
            <span className="h-[1.5px] w-7 bg-gradient-to-l from-transparent to-[#EF4444]" />
          </div>
        </motion.div>
      </motion.button>
    </motion.div>
  );
}
