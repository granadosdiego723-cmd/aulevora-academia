import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import aulevoraLogo from '../assets/aulevora-logo.jpg';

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

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`inline-flex items-center justify-center shrink-0 overflow-hidden bg-[#060919] border border-[#3B82F6]/40 shadow-[0_0_18px_-6px_rgba(59,130,246,0.55)] nexus-logo-glow ${SIZE_CLASSES[size]}`}
      >
        <img
          src={aulevoraLogo}
          alt="Logotipo oficial de AULEVORA — Academia Digital"
          className="w-full h-full object-contain"
        />
      </span>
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
    </span>
  );
}

interface AulevoraHeroMarkProps {
  className?: string;
}

/**
 * Redesigned architectural hero presentation of the official AULEVORA mark.
 * - Preserves the original logo artwork 100 % intact (zero distortion or cropping).
 * - Replaces generic frames/spinning rings with restrained directional blue/red lighting,
 *   precision corner brackets, calm staggered wordmark entrance, and subtle click feedback.
 * - Respects prefers-reduced-motion automatically.
 */
export function AulevoraHeroMark({ className = '' }: AulevoraHeroMarkProps) {
  const reducedMotion = useReducedMotion();
  const [pulseCount, setPulseCount] = useState(0);

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.45, ease: HERO_EASE }}
      className={`relative rounded-3xl bg-gradient-to-b from-[#0E1528] to-[#080C18] border border-[#243049] p-5 sm:p-7 overflow-hidden shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)] ${className}`}
    >
      {/* Restrained directional architectural light beam (top hairline) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#3B82F6]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(37,99,235,0.65) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-56 h-56 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(220,38,38,0.55) 0%, transparent 70%)',
        }}
      />

      {/* Interactive architectural stage for official emblem */}
      <motion.button
        type="button"
        onClick={() => setPulseCount((prev) => prev + 1)}
        whileHover={reducedMotion ? undefined : { y: -2 }}
        whileTap={reducedMotion ? undefined : { scale: 0.99 }}
        transition={{ duration: 0.2, ease: HERO_EASE }}
        aria-label="Insignia oficial AULEVORA — Academia Digital"
        className="group relative w-full rounded-2xl bg-[#050814] border border-[#243049] hover:border-[#3B82F6]/55 p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
      >
        {/* Precision architectural corner registration marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-[#3B82F6]/50 transition-colors duration-300 group-hover:border-[#60A5FA]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-[#EF4444]/45 transition-colors duration-300 group-hover:border-[#F87171]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-[#EF4444]/45 transition-colors duration-300 group-hover:border-[#F87171]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-[#3B82F6]/50 transition-colors duration-300 group-hover:border-[#60A5FA]"
        />

        {/* Restrained click light sweep (only when user clicks & motion is allowed) */}
        {!reducedMotion && pulseCount > 0 && (
          <motion.span
            key={pulseCount}
            aria-hidden="true"
            initial={{ opacity: 0.45, scale: 0.92 }}
            animate={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.55, ease: HERO_EASE }}
            className="pointer-events-none absolute inset-4 rounded-xl border border-[#60A5FA]/50"
          />
        )}

        {/* Official Untouched Logo Image */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.08, ease: HERO_EASE }}
          className="relative z-10 w-full max-w-[232px] sm:max-w-[260px] aspect-square flex items-center justify-center p-2"
        >
          <img
            src={aulevoraLogo}
            alt="Logotipo oficial de AULEVORA — Academia Digital"
            className="w-full h-full object-contain drop-shadow-[0_12px_28px_rgba(37,99,235,0.22)] transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </motion.div>

        {/* Integrated Wordmark & Slogan */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.42, delay: reducedMotion ? 0 : 0.18, ease: HERO_EASE }}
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
