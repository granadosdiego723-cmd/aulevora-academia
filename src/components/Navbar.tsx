import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, GraduationCap, Menu, X } from 'lucide-react';
import type { PageRoute, PortalRoute } from '../types/academy';
import { useAuth } from '../context/AuthContext';
import { NEXUS_EASE } from './MotionPrimitives';
import { AulevoraLogo } from './AulevoraLogo';
import { COURSES } from '../data/academyData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const PRIMARY_LINKS: Array<{ route: PageRoute; label: string }> = [
  { route: 'inicio', label: 'Inicio' },
  { route: 'catalogo', label: 'Programas' },
  { route: 'escuelas', label: 'Áreas' },
  { route: 'inscripciones', label: 'Comprar' },
  { route: 'verificar', label: 'Constancias' },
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
  const { user, rbacSession, switchGoogleAccount, signOut } = useAuth();

  const handleNav = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const primaryAction =
    user && rbacSession
      ? PORTAL_CTA[rbacSession.defaultPortal]
      : { route: 'acceso' as PageRoute, label: 'Continuar con Google' };

  return (
    <header className="sticky top-0 z-40 bg-[#060913]/92 backdrop-blur-xl border-b border-[#243049] shadow-[0_8px_32px_-18px_rgba(0,0,0,0.9)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] opacity-70"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, #2563EB 32%, #38BDF8 55%, #EF4444 80%, transparent 100%)',
        }}
      />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNav('inicio')}
          className="group inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer text-left"
          aria-label="AULEVORA — Academia Digital — Ir al inicio"
        >
          <AulevoraLogo size="sm" showText showSlogan />
        </button>

        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium text-[#C4CAD4]"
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
                    ? 'text-[#FFFFFF] font-semibold'
                    : 'text-[#C4CAD4] hover:text-[#60A5FA]'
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
                      background: 'linear-gradient(90deg, #3B82F6 0%, #EF4444 100%)',
                    }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {user &&
            (rbacSession?.role === 'SUPER_ADMIN' || rbacSession?.role === 'INSTRUCTOR') && (
              <button
                type="button"
                onClick={() => handleNav('docente')}
                className={`hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  currentRoute === 'docente'
                    ? 'bg-[#1D4ED8]/30 text-[#FFFFFF] border border-[#60A5FA]'
                    : 'nexus-btn-secondary text-[#93C5FD]'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5 text-[#60A5FA]" />
                Panel Docente
              </button>
            )}

          {user && rbacSession?.role === 'SUPER_ADMIN' && (
            <button
              type="button"
              onClick={() => handleNav('coleccion')}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                currentRoute === 'coleccion'
                  ? 'bg-[#1D4ED8]/30 text-[#FFFFFF] border border-[#60A5FA]'
                  : 'nexus-btn-secondary text-[#93C5FD]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#60A5FA]" />
              Probar cursos ({COURSES.length})
            </button>
          )}

          <button
            type="button"
            onClick={() => handleNav(primaryAction.route)}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl nexus-btn-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            {primaryAction.label}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#FFFFFF] hover:bg-[#141B2D] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: NEXUS_EASE }}
            className="lg:hidden bg-[#0E1422] border-b border-[#243049] px-5 py-5 shadow-2xl"
          >
            <nav aria-label="Navegación móvil" className="flex flex-col gap-1.5">
              {[
                { route: 'inicio' as PageRoute, label: 'Inicio' },
                { route: 'catalogo' as PageRoute, label: `Programas Académicos (${COURSES.length})` },
                { route: 'escuelas' as PageRoute, label: 'Áreas de Formación' },
                { route: 'inscripciones' as PageRoute, label: 'Comprar programa ($250 MXN)' },
                { route: 'verificar' as PageRoute, label: 'Verificar constancia' },
                { route: 'contacto' as PageRoute, label: 'Hablar por WhatsApp' },
              ].map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className={`w-full text-left px-3.5 py-3 rounded-xl text-base font-medium transition-colors min-h-[44px] ${
                      isActive
                        ? 'bg-[#1A2540] text-[#60A5FA] font-semibold'
                        : 'text-[#F5F7FA] hover:bg-[#141B2D]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="my-2 border-t border-[#243049] pt-3 space-y-2">
                {user && rbacSession ? (
                  <>
                    {(rbacSession.role === 'SUPER_ADMIN' || rbacSession.role === 'INSTRUCTOR') && (
                      <button
                        type="button"
                        onClick={() => handleNav('docente')}
                        className="w-full flex items-center gap-2 text-left px-3.5 py-3 rounded-xl text-base font-semibold text-[#FFFFFF] bg-[#1D4ED8]/25 border border-[#60A5FA]/45 min-h-[44px]"
                      >
                        <GraduationCap className="w-4 h-4 text-[#60A5FA]" />
                        Panel Docente (Clases en vivo y avisos)
                      </button>
                    )}
                    {rbacSession.role === 'SUPER_ADMIN' && (
                      <button
                        type="button"
                        onClick={() => handleNav('coleccion')}
                        className="w-full flex items-center gap-2 text-left px-3.5 py-3 rounded-xl text-base font-semibold text-[#FFFFFF] bg-[#DC2626]/20 border border-[#EF4444]/45 min-h-[44px]"
                      >
                        <BookOpen className="w-4 h-4 text-[#F87171]" />
                        Probar los {COURSES.length} cursos (Vista completa)
                      </button>
                    )}
                    {rbacSession.allowedPortals.map((portal) => (
                      <button
                        key={portal}
                        type="button"
                        onClick={() => handleNav(portal)}
                        className="w-full text-left px-3.5 py-3 rounded-xl text-base font-semibold text-[#FFFFFF] bg-[#2563EB]/20 border border-[#3B82F6]/40 min-h-[44px]"
                      >
                        {PORTAL_CTA[portal].label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        void switchGoogleAccount().then((res) => {
                          if (res?.session.status === 'active') {
                            onNavigate(res.session.defaultPortal);
                          }
                        });
                      }}
                      className="w-full text-left px-3.5 py-3 rounded-xl text-sm text-[#93C5FD] hover:text-[#FFFFFF] min-h-[44px]"
                    >
                      Cambiar cuenta de Google
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        void signOut().then(() => onNavigate('inicio'));
                      }}
                      className="w-full text-left px-3.5 py-3 rounded-xl text-sm text-[#C4CAD4] hover:text-[#FFFFFF] min-h-[44px]"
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
                    Continuar con Google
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
