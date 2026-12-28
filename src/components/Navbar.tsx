import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import type { PageRoute, PortalRoute } from '../types/academy';
import { useAuth } from '../context/AuthContext';
import { NEXUS_EASE } from './MotionPrimitives';
import { AulevoraLogo } from './AulevoraLogo';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const PRIMARY_LINKS: Array<{ route: PageRoute; label: string }> = [
  { route: 'inicio', label: 'Inicio' },
  { route: 'catalogo', label: 'Programas Académicos' },
  { route: 'escuelas', label: 'Áreas' },
  { route: 'inscripciones', label: 'Inscripciones' },
  { route: 'contacto', label: 'Contacto' },
];

const PORTAL_CTA: Record<PortalRoute, { route: PortalRoute; label: string }> = {
  control: { route: 'control', label: 'AULEVORA CONTROL' },
  admin: { route: 'admin', label: 'AULEVORA ADMIN' },
  faculty: { route: 'faculty', label: 'AULEVORA FACULTY' },
  campus: { route: 'campus', label: 'MI CAMPUS' },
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
      : { route: 'acceso' as PageRoute, label: 'Iniciar sesión' };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-[0_4px_20px_-14px_rgba(15,23,42,0.12)]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Official AULEVORA Logo */}
        <button
          type="button"
          onClick={() => handleNav('inicio')}
          className="group inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer text-left"
          aria-label="AULEVORA — Academia Digital — Ir al inicio"
        >
          <AulevoraLogo size="sm" showText showSlogan />
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#475569]"
        >
          {PRIMARY_LINKS.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === 'catalogo' &&
                (currentRoute === 'curso' || currentRoute === 'coleccion'));
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#7653D6] font-semibold'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="aulevora-nav-indicator"
                    aria-hidden="true"
                    transition={{ duration: 0.22, ease: NEXUS_EASE }}
                    className="absolute left-0 right-0 -bottom-[22px] h-[2.5px] rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, #7653D6 0%, #00B8D9 65%, #C83DFF 100%)',
                    }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav(primaryAction.route)}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-xl nexus-btn-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            {primaryAction.label}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: NEXUS_EASE }}
            className="md:hidden bg-white border-b border-slate-200 px-5 py-5 shadow-lg"
          >
            <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
              {[
                { route: 'inicio' as PageRoute, label: 'Inicio' },
                { route: 'catalogo' as PageRoute, label: 'Programas Académicos (8)' },
                { route: 'escuelas' as PageRoute, label: 'Áreas de Formación' },
                { route: 'inscripciones' as PageRoute, label: 'Inscripciones ($250 MXN)' },
                { route: 'contacto' as PageRoute, label: 'Contacto' },
              ].map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className={`w-full text-left px-3.5 py-3 rounded-xl text-base font-medium transition-colors min-h-[44px] ${
                      isActive
                        ? 'bg-[#7653D6]/10 text-[#7653D6] font-semibold'
                        : 'text-[#0F172A] hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="my-2 border-t border-slate-200 pt-3 space-y-1.5">
                {user && rbacSession ? (
                  <>
                    {rbacSession.allowedPortals.map((portal) => (
                      <button
                        key={portal}
                        type="button"
                        onClick={() => handleNav(portal)}
                        className="w-full text-left px-3.5 py-3 rounded-xl text-base font-semibold text-[#7653D6] bg-[#7653D6]/8 hover:bg-[#7653D6]/15 min-h-[44px]"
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
                      className="w-full text-left px-3.5 py-3 rounded-xl text-sm text-[#475569] hover:text-[#0F172A] min-h-[44px]"
                    >
                      Cerrar sesión
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleNav('acceso')}
                    className="w-full text-center px-4 py-3 rounded-xl text-base font-semibold nexus-btn-primary min-h-[44px]"
                  >
                    Iniciar sesión con Google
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
