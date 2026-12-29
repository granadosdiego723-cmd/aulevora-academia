import { motion, useReducedMotion } from 'motion/react';
import type { PageRoute } from '../types/academy';

export type AtmosphericVariant = 'home' | 'catalog' | 'program' | 'study' | 'portal';

export function resolveAtmosphericVariant(route: PageRoute): AtmosphericVariant {
  if (route === 'inicio') return 'home';
  if (route === 'catalogo' || route === 'escuelas' || route === 'talleres' || route === 'freelab') {
    return 'catalog';
  }
  if (route === 'curso') return 'program';
  if (route === 'coleccion') return 'study';
  if (
    route === 'campus' ||
    route === 'admin' ||
    route === 'faculty' ||
    route === 'control'
  ) {
    return 'portal';
  }
  return 'catalog';
}

interface AtmosphericBackdropProps {
  variant: AtmosphericVariant;
}

/**
 * Multi-layered atmospheric dark backdrop for AULEVORA:
 * - Deep charcoal-graphite base
 * - Wide deep-blue radial ambient gradients
 * - Subtle low-intensity crimson/red secondary glow
 * - Organic flowing light curves (omitted in study/portal views for maximum legibility)
 * - Ultra-fine lightweight inline grain texture (zero external image files, zero grids)
 */
export function AtmosphericBackdrop({ variant }: AtmosphericBackdropProps) {
  const prefersReduced = useReducedMotion();

  const isHome = variant === 'home';
  const isCatalog = variant === 'catalog';
  const isProgram = variant === 'program';
  const isStudy = variant === 'study';
  const isPortal = variant === 'portal';

  const baseColor = isStudy ? '#070A14' : isPortal ? '#070A13' : '#060913';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ backgroundColor: baseColor }}
    >
      {/* Capa ambiental: gradientes radiales amplios en azul profundo */}
      <motion.div
        className="absolute inset-0"
        animate={
          prefersReduced || isStudy || isPortal
            ? undefined
            : { opacity: [0.85, 1, 0.85] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: isHome
            ? 'radial-gradient(ellipse 72% 48% at 78% 12%, rgba(29, 78, 216, 0.24) 0%, rgba(15, 23, 42, 0.08) 55%, transparent 80%), radial-gradient(ellipse 60% 44% at 14% 72%, rgba(30, 64, 175, 0.16) 0%, transparent 74%)'
            : isCatalog
            ? 'radial-gradient(ellipse 65% 38% at 84% 8%, rgba(29, 78, 216, 0.17) 0%, transparent 72%), radial-gradient(ellipse 50% 34% at 12% 88%, rgba(30, 58, 138, 0.11) 0%, transparent 74%)'
            : isProgram
            ? 'radial-gradient(ellipse 60% 32% at 80% 6%, rgba(37, 99, 235, 0.11) 0%, transparent 72%)'
            : isPortal
            ? 'radial-gradient(ellipse 56% 26% at 85% 0%, rgba(37, 99, 235, 0.09) 0%, transparent 70%)'
            : 'radial-gradient(ellipse 50% 24% at 50% 0%, rgba(30, 64, 175, 0.06) 0%, transparent 70%)',
        }}
      />

      {/* Capa secundaria: resplandor rojizo sutil de baja intensidad */}
      {(isHome || isCatalog || isProgram) && (
        <div
          className="absolute inset-0 hidden sm:block"
          style={{
            background: isHome
              ? 'radial-gradient(ellipse 46% 36% at 10% 18%, rgba(220, 38, 38, 0.11) 0%, transparent 72%), radial-gradient(ellipse 38% 30% at 88% 82%, rgba(185, 28, 28, 0.09) 0%, transparent 74%)'
              : isCatalog
              ? 'radial-gradient(ellipse 38% 28% at 14% 16%, rgba(220, 38, 38, 0.07) 0%, transparent 72%)'
              : 'radial-gradient(ellipse 34% 24% at 16% 12%, rgba(220, 38, 38, 0.05) 0%, transparent 70%)',
          }}
        />
      )}

      {/* Capa atmosférica: formas orgánicas y curvas de luz fluidas (solo en Inicio y Catálogo) */}
      {(isHome || isCatalog) && (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-55 hidden md:block"
        >
          <defs>
            <linearGradient id="au-light-ribbon-blue" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
              <stop offset="48%" stopColor="#60A5FA" stopOpacity={isHome ? '0.22' : '0.12'} />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="au-light-ribbon-red" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0" />
              <stop offset="52%" stopColor="#F87171" stopOpacity={isHome ? '0.14' : '0.07'} />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>

          <motion.path
            d="M-120 260 C 260 110, 680 390, 1560 140"
            fill="none"
            stroke="url(#au-light-ribbon-blue)"
            strokeWidth="1.5"
            animate={
              prefersReduced
                ? undefined
                : { d: ['M-120 260 C 260 110, 680 390, 1560 140', 'M-120 235 C 290 145, 650 350, 1560 175', 'M-120 260 C 260 110, 680 390, 1560 140'] }
            }
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          />
          {isHome && (
            <motion.path
              d="M-80 680 C 380 540, 880 790, 1540 520"
              fill="none"
              stroke="url(#au-light-ribbon-red)"
              strokeWidth="1.25"
              animate={
                prefersReduced
                  ? undefined
                  : { d: ['M-80 680 C 380 540, 880 790, 1540 520', 'M-80 650 C 420 580, 840 740, 1540 560', 'M-80 680 C 380 540, 880 790, 1540 520'] }
              }
              transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </svg>
      )}

      {/* Capa de textura: grano fino casi imperceptible (CSS inline ligero, sin imágenes externas) */}
      <div
        className="absolute inset-0 opacity-[0.022] mix-blend-overlay hidden sm:block"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
