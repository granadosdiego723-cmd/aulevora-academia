import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import type { PageRoute, PortalRoute } from '../types/academy';
import { useAuth } from '../context/AuthContext';
import { NEXUS_EASE } from './MotionPrimitives';
import nexusLogoMark from '../assets/images/nexus-logo-mark.png';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const PRIMARY_LINKS: Array<{ route: PageRoute; label: string }> = [
  { route: 'coleccion', label: 'Aula (8 Programas)' },
  { route: 'academia', label: 'Academia' },
  { route: 'escuelas', label: 'Escuelas' },
  { route: 'catalogo', label: 'Catálogo' },
  { route: 'talleres', label: 'Workshops' },
  { route: 'inscripciones', label: 'Inscripciones' },
];

const PORTAL_CTA: Record<PortalRoute, { route: PortalRoute; label: string }> = {
  control: { route: 'control', label: 'NEXUS CONTROL' },
  admin: { route: 'admin', label: 'NEXUS ADMIN' },
  faculty: { route: 'faculty', label: 'NEXUS FACULTY' },
  campus: { route: 'campus', label: 'NEXUS CAMPUS' },
};

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, rbacSession, signOut } = useAuth();

  const handleNav = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const primaryAction =
    user && rbacSession
      ? PORTAL_CTA[rbacSession.defaultPortal]
      : { route: 'acceso' as PageRoute, label: 'Acceso' };

  return (
    <header className="sticky top-0 z-40 bg-[#090B14]/76 backdrop-blur-xl border-b border-[rgba(244,245,250,0.09)] shadow-[0_8px_32px_-18px_rgba(0,0,0,0.85)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-50"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(168,85,247,0.5) 25%, rgba(0,229,255,0.55) 55%, rgba(255,59,127,0.45) 80%, transparent 100%)',
        }}
      />
      {/* Strict 3-zone Top Bar Contract */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Corner Emblem Logo + Neon Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('inicio')}
          className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer text-left"
          aria-label="NEXUS ACADEMY — Ir al inicio"
        >
          <img
            src={nexusLogoMark}
            alt="Logo de NEXUS ACADEMY"
            width={42}
            height={42}
            className="w-10 h-10 sm:w-[42px] sm:h-[42px] rounded-full object-cover shrink-0 nexus-logo-glow"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-base sm:text-lg font-bold tracking-tight nexus-neon-brand">
              NEXUS ACADEMY
            </span>
            <span className="hidden xl:block font-mono-tabular text-[9px] tracking-[0.22em] text-[#B8C4E0]/80 mt-1">
              APRENDE · DESARROLLA · TRANSFORMA
            </span>
          </span>
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#9BA3BE]"
        >
          {PRIMARY_LINKS.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === 'catalogo' && currentRoute === 'curso');
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'nexus-neon-cyan font-semibold'
                    : 'text-[#B2BBD6] hover:text-[#22F3FF]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nexus-nav-indicator"
                    aria-hidden="true"
                    transition={{ duration: 0.25, ease: NEXUS_EASE }}
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px]"
                    style={{
                      background: 'linear-gradient(90deg, #A855F7 0%, #22F3FF 55%, #FF3B7F 100%)',
                      boxShadow: '0 0 10px rgba(0, 240, 255, 0.65)',
                    }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav(primaryAction.route)}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg nexus-btn-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            {primaryAction.label}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#F4F5FA] hover:bg-[#101426] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Dedicated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: NEXUS_EASE }}
            className="md:hidden bg-[#090B14] border-b border-[rgba(244,245,250,0.09)] px-5 py-6"
          >
            <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
              {[
                { route: 'inicio' as PageRoute, label: 'Inicio' },
                { route: 'coleccion' as PageRoute, label: 'Primera Colección (5 Cursos)' },
                { route: 'academia' as PageRoute, label: 'Academia' },
                { route: 'escuelas' as PageRoute, label: 'Escuelas' },
                { route: 'catalogo' as PageRoute, label: 'Catálogo Inicial' },
                { route: 'talleres' as PageRoute, label: 'NEXUS WORKSHOPS' },
                { route: 'freelab' as PageRoute, label: 'Free Lab' },
                { route: 'asistente' as PageRoute, label: 'NEXUS AI Assistant' },
                { route: 'inscripciones' as PageRoute, label: 'Inscripciones' },
                { route: 'contacto' as PageRoute, label: 'Contacto' },
              ].map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors min-h-[44px] ${
                      isActive
                        ? 'bg-[#101426] text-[#00E5FF]'
                        : 'text-[#F4F5FA] hover:bg-[#101426]/60'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="my-2 border-t border-[rgba(244,245,250,0.09)] pt-3 space-y-1">
                {user && rbacSession ? (
                  <>
                    {rbacSession.allowedPortals.map((portal) => (
                      <button
                        key={portal}
                        type="button"
                        onClick={() => handleNav(portal)}
                        className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors min-h-[44px] ${
                          currentRoute === portal
                            ? 'bg-[#101426] text-[#00E5FF]'
                            : 'text-[#00E5FF] hover:bg-[#101426]/60'
                        }`}
                      >
                        {PORTAL_CTA[portal].label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        void signOut().then(() => onNavigate('inicio'));
                      }}
                      className="w-full text-left px-3 py-3 rounded-lg text-sm text-[#9BA3BE] hover:text-[#F4F5FA] min-h-[44px]"
                    >
                      Cerrar sesión
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleNav('acceso')}
                    className="w-full text-left px-3 py-3 rounded-lg text-base font-medium nexus-btn-primary min-h-[44px]"
                  >
                    Acceso unificado
                  </button>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
