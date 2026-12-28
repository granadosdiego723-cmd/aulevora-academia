import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  GraduationCap,
  KeyRound,
  Loader2,
  LogIn,
  LogOut,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { LegalDocSlug, PageRoute, PortalRoute } from '../types/academy';
import { EDITORIAL_IMAGES, EditorialImageFrame, NexusLoader } from '../components/MotionPrimitives';
import { KineticWordReveal } from '../components/CinematicPrimitives';
import { AulevoraLogo } from '../components/AulevoraLogo';

interface AccessPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenLegalDoc: (slug?: LegalDocSlug) => void;
}

const PORTAL_META: Record<
  PortalRoute,
  { title: string; subtitle: string }
> = {
  control: {
    title: 'AULEVORA CONTROL',
    subtitle: 'Gobierno exclusivo de plataforma, roles y auditoría',
  },
  admin: {
    title: 'AULEVORA ADMIN',
    subtitle: 'Ventas, verificación de pagos, enlaces y asignación de cursos',
  },
  faculty: {
    title: 'AULEVORA FACULTY',
    subtitle: 'Portal docente para cursos asignados',
  },
  campus: {
    title: 'AULEVORA CAMPUS',
    subtitle: 'Campus personal 100 % asíncrono con tus programas autorizados',
  },
};

export function AccessPage({ onNavigate, onOpenLegalDoc }: AccessPageProps) {
  const {
    user,
    authReady,
    authBusy,
    authError,
    rbacSession,
    sessionLoading,
    sessionError,
    signInAndResolveSession,
    signOut,
    refreshSession,
    clearAuthError,
  } = useAuth();

  const redirectedRef = useRef(false);

  // Automatic post-login redirect based on backend-verified role
  useEffect(() => {
    if (!authReady || sessionLoading || !rbacSession) return;
    if (rbacSession.status !== 'active') return;
    if (redirectedRef.current) return;
    redirectedRef.current = true;
    onNavigate(rbacSession.defaultPortal);
  }, [authReady, sessionLoading, rbacSession, onNavigate]);

  const handleUnifiedSignIn = async () => {
    clearAuthError();
    redirectedRef.current = false;
    const result = await signInAndResolveSession();
    if (result && result.session.status === 'active') {
      redirectedRef.current = true;
      onNavigate(result.session.defaultPortal);
    }
  };

  return (
    <div className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[420px] opacity-22 blur-[140px]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(118,83,214,0.68) 0%, rgba(0,229,255,0.28) 55%, transparent 78%)',
        }}
      />

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left editorial identity & portal overview */}
          <section className="lg:col-span-6 space-y-6">
            <AulevoraLogo size="md" showText showSlogan />
            <p className="font-mono-tabular text-xs nexus-neon-cyan">
              Acceso unificado · Modalidad 100 % Asíncrona
            </p>
            <KineticWordReveal
              as="h1"
              text="Inicia sesión en AULEVORA — Academia Digital"
              highlightWords={['NEXUS']}
              className="font-display font-bold tracking-tight nexus-neon-heading leading-[1.06] text-[clamp(2.25rem,4.2vw,3.6rem)]"
            />
            <p className="text-sm sm:text-base text-[#9BA3BE] leading-relaxed max-w-xl">
              Inicia sesión una sola vez con tu cuenta de Google. El servidor valida tu identidad y tu rol asignado de forma automática, redirigiéndote directamente al portal autorizado para tu perfil.
            </p>

            <div className="group rounded-2xl overflow-hidden hairline-border">
              <EditorialImageFrame
                src={EDITORIAL_IMAGES.campusAtrium}
                alt="Acceso digital institucional de NEXUS ACADEMY"
                title="NEXUS ACADEMY"
                accentHex="#00E5FF"
                className="h-44 sm:h-52 w-full"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="nexus-surface rounded-xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#00E5FF]">
                  <GraduationCap className="w-4 h-4" />
                  <span className="font-mono-tabular text-xs">STUDENT</span>
                </div>
                <p className="font-display text-sm font-semibold text-[#F4F5FA]">
                  NEXUS CAMPUS
                </p>
                <p className="text-xs text-[#9BA3BE] leading-relaxed">
                  Tus cursos autorizados, materiales docentes de tus programas y el estado real de tus solicitudes.
                </p>
              </div>

              <div className="nexus-surface rounded-xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#C83DFF]">
                  <Users className="w-4 h-4" />
                  <span className="font-mono-tabular text-xs">INSTRUCTOR</span>
                </div>
                <p className="font-display text-sm font-semibold text-[#F4F5FA]">
                  NEXUS FACULTY
                </p>
                <p className="text-xs text-[#9BA3BE] leading-relaxed">
                  Portal independiente reservado para docentes autorizados con acceso exclusivo a los cursos que tienen asignados.
                </p>
              </div>
            </div>

            <div className="nexus-surface rounded-xl p-5 flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-[#7653D6] shrink-0 mt-0.5" />
              <p className="text-xs text-[#9BA3BE] leading-relaxed">
                Las cuentas nuevas ingresan automáticamente como estudiantes. La asignación de roles docentes y la gestión administrativa se verifican en el servidor y en las reglas de seguridad de la base de datos.
              </p>
            </div>
          </section>

          {/* Right elevated authentication console */}
          <section className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="nexus-surface rounded-2xl p-7 sm:p-10 space-y-6">
              <div className="space-y-1.5 pb-5 border-b border-[rgba(244,245,250,0.09)]">
                <div className="inline-flex items-center gap-2 font-mono-tabular text-xs text-[#00E5FF]">
                  <KeyRound className="w-3.5 h-3.5" />
                  Autenticación institucional
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#F4F5FA]">
                  Ingresar a NEXUS ACADEMY
                </h2>
              </div>

              {!authReady || sessionLoading ? (
                <div className="py-10 flex items-center justify-center">
                  <NexusLoader label="Verificando identidad y permisos en el servidor..." />
                </div>
              ) : user && rbacSession ? (
                <div className="space-y-6">
                  <div className="p-5 rounded-xl bg-[#090B14] hairline-border space-y-2">
                    <p className="font-mono-tabular text-xs text-[#00E5FF]">
                      Sesión verificada en servidor · Rol {rbacSession.role}
                    </p>
                    <p className="font-display text-base font-semibold text-[#F4F5FA]">
                      {rbacSession.displayName}
                    </p>
                    <p className="text-xs text-[#9BA3BE]">{rbacSession.email}</p>
                    <p className="font-mono-tabular text-[11px] text-[#9BA3BE]/75 break-all">
                      UID: {rbacSession.uid}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-mono-tabular text-[#9BA3BE]">
                      Portales autorizados para tu cuenta
                    </p>
                    {rbacSession.allowedPortals.map((portal) => (
                      <button
                        key={portal}
                        type="button"
                        onClick={() => onNavigate(portal)}
                        className="w-full flex items-center justify-between gap-4 p-4 rounded-xl bg-[#090B14] hover:bg-[#171E38] hairline-border hover:border-[#00E5FF]/35 text-left transition-all cursor-pointer group"
                      >
                        <div>
                          <p className="font-display text-sm font-semibold text-[#F4F5FA] group-hover:text-[#00E5FF] transition-colors">
                            {PORTAL_META[portal].title}
                          </p>
                          <p className="text-xs text-[#9BA3BE]">
                            {PORTAL_META[portal].subtitle}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#00E5FF] shrink-0 transition-transform group-hover:translate-x-1" />
                      </button>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[rgba(244,245,250,0.09)] flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        redirectedRef.current = false;
                        void refreshSession().then((updated) => {
                          if (updated && updated.status === 'active') {
                            redirectedRef.current = true;
                            onNavigate(updated.defaultPortal);
                          }
                        });
                      }}
                      disabled={authBusy}
                      className="text-xs text-[#00E5FF] hover:underline cursor-pointer"
                    >
                      Renovar token y revalidar rol
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        redirectedRef.current = false;
                        void signOut();
                      }}
                      disabled={authBusy}
                      className="inline-flex items-center gap-2 text-xs text-[#9BA3BE] hover:text-[#F4F5FA] transition-colors cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Cerrar sesión y cambiar de cuenta
                    </button>
                  </div>
                </div>
              ) : user && sessionError ? (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-[#090B14] hairline-border text-sm text-[#FF8A8A]">
                    {sessionError}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => void refreshSession()}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg nexus-btn-primary text-sm font-medium cursor-pointer"
                    >
                      Reintentar verificación
                    </button>
                    <button
                      type="button"
                      onClick={() => void signOut()}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-lg nexus-btn-secondary text-sm cursor-pointer"
                    >
                      Cerrar sesión
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <p className="text-sm text-[#9BA3BE] leading-relaxed">
                    Usa tu cuenta de Google para acceder a tu portal correspondiente. Si todavía no tienes cursos autorizados, puedes explorar el catálogo inicial y registrar una solicitud de admisión.
                  </p>

                  <button
                    type="button"
                    onClick={() => void handleUnifiedSignIn()}
                    disabled={authBusy}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl nexus-btn-primary disabled:opacity-60 text-sm font-medium cursor-pointer"
                  >
                    {authBusy ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <LogIn className="w-4 h-4" />
                    )}
                    {authBusy ? 'Iniciando sesión...' : 'Continuar con Google'}
                  </button>

                  {authError && (
                    <p role="alert" className="text-xs text-[#FF8A8A]">
                      {authError}
                    </p>
                  )}

                  <div className="p-4 rounded-xl bg-[#090B14] hairline-border space-y-2 text-xs text-[#9BA3BE] leading-relaxed">
                    <p>
                      <span className="text-[#F4F5FA] font-medium">Acceso exclusivo con cuenta Google:</span>{' '}
                      NEXUS ACADEMY no almacena contraseñas locales. Si olvidaste la contraseña de tu cuenta Google, puedes recuperarla directamente en{' '}
                      <a
                        href="https://accounts.google.com/signin/recovery"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#00E5FF] hover:underline"
                      >
                        Recuperación de cuenta de Google
                      </a>
                      .
                    </p>
                    <p>
                      Antes de iniciar sesión, ponemos a tu disposición el{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegalDoc('aviso-privacidad-simplificado')}
                        className="text-[#00E5FF] hover:underline cursor-pointer"
                      >
                        Aviso de Privacidad Simplificado
                      </button>
                      , el{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegalDoc('aviso-privacidad-integral')}
                        className="text-[#00E5FF] hover:underline cursor-pointer"
                      >
                        Aviso de Privacidad Integral
                      </button>{' '}
                      y los{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegalDoc('terminos-condiciones')}
                        className="text-[#00E5FF] hover:underline cursor-pointer"
                      >
                        Términos y Condiciones
                      </button>{' '}
                      (borradores sujetos a revisión jurídica).
                    </p>
                    <p className="text-[11px] text-[#9BA3BE]/85">
                      Protección a menores: si tienes menos de 18 años, el registro y cualquier solicitud educativa requieren participación y autorización de madre, padre o tutor legal.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[rgba(244,245,250,0.09)] flex items-center justify-between text-xs text-[#9BA3BE]">
                    <span>¿Aún no eliges programa?</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('catalogo')}
                      className="text-[#00E5FF] hover:underline cursor-pointer"
                    >
                      Explorar catálogo inicial
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
