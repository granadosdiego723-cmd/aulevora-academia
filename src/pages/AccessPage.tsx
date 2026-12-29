import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  GraduationCap,
  KeyRound,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { LegalDocSlug, PageRoute, PortalRoute } from '../types/academy';
import { EDITORIAL_IMAGES, EditorialImageFrame, NexusLoader } from '../components/MotionPrimitives';
import { KineticWordReveal } from '../components/CinematicPrimitives';
import { AulevoraLogo } from '../components/AulevoraLogo';
import { consumePendingPurchase, peekPendingPurchase } from '../config/aulevoraConfig';
import { getCourseById } from '../data/academyData';

interface AccessPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenLegalDoc: (slug?: LegalDocSlug) => void;
  onResumePendingPurchase?: (courseId: string) => void;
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

export function AccessPage({
  onNavigate,
  onOpenLegalDoc,
  onResumePendingPurchase,
}: AccessPageProps) {
  const {
    user,
    authReady,
    authBusy,
    authError,
    rbacSession,
    sessionLoading,
    sessionError,
    signInAndResolveSession,
    switchGoogleAccount,
    signOut,
    refreshSession,
    clearAuthError,
  } = useAuth();

  const redirectedRef = useRef(false);
  const pendingCourseId = peekPendingPurchase();
  const pendingCourse = pendingCourseId ? getCourseById(pendingCourseId) : null;

  // Automatic post-login redirect: returns to pending purchase if present, else authorized portal
  useEffect(() => {
    if (!authReady || sessionLoading || !rbacSession) return;
    if (rbacSession.status !== 'active') return;
    if (redirectedRef.current) return;
    redirectedRef.current = true;
    const savedCourse = consumePendingPurchase();
    if (savedCourse && onResumePendingPurchase) {
      onResumePendingPurchase(savedCourse);
      return;
    }
    onNavigate(rbacSession.defaultPortal);
  }, [authReady, sessionLoading, rbacSession, onNavigate, onResumePendingPurchase]);

  const handleUnifiedSignIn = async (forceSwitch = false) => {
    clearAuthError();
    redirectedRef.current = false;
    const result = forceSwitch
      ? await switchGoogleAccount()
      : await signInAndResolveSession();
    if (result && result.session.status === 'active') {
      redirectedRef.current = true;
      const savedCourse = consumePendingPurchase();
      if (savedCourse && onResumePendingPurchase) {
        onResumePendingPurchase(savedCourse);
        return;
      }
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
            'radial-gradient(ellipse, rgba(37,99,235,0.65) 0%, rgba(239,68,68,0.26) 55%, transparent 78%)',
        }}
      />

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left editorial identity & portal overview */}
          <section className="lg:col-span-6 space-y-6">
            <AulevoraLogo size="md" showText showSlogan />
            <p className="font-mono-tabular text-xs text-[#60A5FA]">
              Acceso unificado · Modalidad 100 % Asíncrona
            </p>
            <KineticWordReveal
              as="h1"
              text="Inicia sesión en AULEVORA — Academia Digital"
              highlightWords={['AULEVORA']}
              className="font-display font-bold tracking-tight nexus-neon-heading leading-[1.06] text-[clamp(2.25rem,4.2vw,3.6rem)]"
            />
            <p className="text-sm sm:text-base text-[#C4CAD4] leading-relaxed max-w-xl">
              Inicia sesión una sola vez con tu cuenta de Google. El servidor valida tu identidad y tu rol asignado de forma automática, redirigiéndote directamente al portal autorizado para tu perfil.
            </p>

            <div className="group rounded-2xl overflow-hidden hairline-border">
              <EditorialImageFrame
                src={EDITORIAL_IMAGES.campusAtrium}
                alt="Acceso digital institucional de AULEVORA — Academia Digital"
                title="AULEVORA — Academia Digital"
                accentHex="#3B82F6"
                className="h-44 sm:h-52 w-full"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="nexus-surface rounded-xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#60A5FA]">
                  <GraduationCap className="w-4 h-4" />
                  <span className="font-mono-tabular text-xs">STUDENT</span>
                </div>
                <p className="font-display text-sm font-semibold text-[#F4F5FA]">
                  AULEVORA CAMPUS
                </p>
                <p className="text-xs text-[#C4CAD4] leading-relaxed">
                  Tus programas autorizados, materiales 100 % asíncronos, tu progreso real y el seguimiento de tus compras.
                </p>
              </div>

              <div className="nexus-surface rounded-xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#F87171]">
                  <Users className="w-4 h-4" />
                  <span className="font-mono-tabular text-xs">INSTRUCTOR</span>
                </div>
                <p className="font-display text-sm font-semibold text-[#F4F5FA]">
                  AULEVORA FACULTY
                </p>
                <p className="text-xs text-[#C4CAD4] leading-relaxed">
                  Portal independiente reservado para docentes autorizados con acceso exclusivo a los programas que tienen asignados.
                </p>
              </div>
            </div>

            <div className="nexus-surface rounded-xl p-5 flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
              <p className="text-xs text-[#C4CAD4] leading-relaxed">
                Las cuentas nuevas ingresan automáticamente como estudiantes. La asignación de roles docentes y la gestión administrativa se verifican en el servidor y en las reglas de seguridad de la base de datos.
              </p>
            </div>
          </section>

          {/* Right elevated authentication console */}
          <section className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="nexus-surface rounded-2xl p-7 sm:p-10 space-y-6">
              <div className="space-y-1.5 pb-5 border-b border-[rgba(244,245,250,0.09)]">
                <div className="inline-flex items-center gap-2 font-mono-tabular text-xs text-[#60A5FA]">
                  <KeyRound className="w-3.5 h-3.5" />
                  Autenticación institucional
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                  Ingresar a AULEVORA
                </h2>
                {pendingCourse && (
                  <div className="p-3.5 rounded-xl bg-[#2563EB]/15 border border-[#3B82F6]/45 text-xs text-[#F5F7FA]">
                    Inicia sesión con Google para continuar la compra de{' '}
                    <strong>
                      {pendingCourse.code} — {pendingCourse.title} ($250 MXN)
                    </strong>
                    .
                  </div>
                )}
              </div>

              {!authReady || sessionLoading ? (
                <div className="py-10 flex items-center justify-center">
                  <NexusLoader label="Verificando identidad y permisos en el servidor..." />
                </div>
              ) : user && rbacSession ? (
                <div className="space-y-6">
                  <div className="p-5 rounded-xl bg-[#090B14] hairline-border space-y-2">
                    <p className="font-mono-tabular text-xs text-[#60A5FA]">
                      Sesión verificada en servidor · Rol {rbacSession.role}
                    </p>
                    <p className="font-display text-base font-semibold text-[#F4F5FA]">
                      {rbacSession.displayName}
                    </p>
                    <p className="text-xs text-[#C4CAD4]">{rbacSession.email}</p>
                    <p className="font-mono-tabular text-[11px] text-[#AEB8C6] break-all">
                      UID: {rbacSession.uid}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-mono-tabular text-[#C4CAD4]">
                      Portales autorizados para tu cuenta
                    </p>
                    {rbacSession.allowedPortals.map((portal) => (
                      <button
                        key={portal}
                        type="button"
                        onClick={() => onNavigate(portal)}
                        className="w-full flex items-center justify-between gap-4 p-4 rounded-xl bg-[#090B14] hover:bg-[#171E38] hairline-border hover:border-[#3B82F6]/50 text-left transition-all cursor-pointer group"
                      >
                        <div>
                          <p className="font-display text-sm font-semibold text-[#F4F5FA] group-hover:text-[#60A5FA] transition-colors">
                            {PORTAL_META[portal].title}
                          </p>
                          <p className="text-xs text-[#C4CAD4]">
                            {PORTAL_META[portal].subtitle}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#60A5FA] shrink-0 transition-transform group-hover:translate-x-1" />
                      </button>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[rgba(244,245,250,0.09)] flex flex-wrap items-center justify-between gap-3">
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
                      className="text-xs text-[#60A5FA] hover:underline cursor-pointer"
                    >
                      Renovar token y revalidar rol
                    </button>
                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => void handleUnifiedSignIn(true)}
                        disabled={authBusy}
                        className="inline-flex items-center gap-1.5 text-xs text-[#93C5FD] hover:text-white transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Cambiar cuenta de Google
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          redirectedRef.current = false;
                          void signOut();
                        }}
                        disabled={authBusy}
                        className="inline-flex items-center gap-1.5 text-xs text-[#9BA3BE] hover:text-[#F4F5FA] transition-colors cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Cerrar sesión
                      </button>
                    </div>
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
                    onClick={() => void handleUnifiedSignIn(false)}
                    disabled={authBusy}
                    className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl au-google-btn disabled:opacity-60 text-sm sm:text-base font-semibold shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    {authBusy ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#4285F4"
                          d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
                        />
                        <path
                          fill="#34A853"
                          d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24Z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09Z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96Z"
                        />
                      </svg>
                    )}
                    {authBusy ? 'Conectando con Google...' : 'CONTINUAR CON GOOGLE'}
                  </button>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => void handleUnifiedSignIn(true)}
                      disabled={authBusy}
                      className="inline-flex items-center gap-1.5 text-xs text-[#93C5FD] hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Cambiar cuenta de Google
                    </button>
                  </div>

                  {authError && (
                    <p role="alert" className="text-xs text-[#F87171]">
                      {authError}
                    </p>
                  )}

                  <div className="p-4 rounded-xl bg-[#0E1422] hairline-border space-y-2 text-xs text-[#C4CAD4] leading-relaxed">
                    <p>
                      <span className="text-[#FFFFFF] font-medium">Acceso exclusivo con cuenta Google:</span>{' '}
                      AULEVORA no solicita contraseñas ni formularios de registro locales. Si olvidaste la contraseña de tu cuenta Google, puedes recuperarla en{' '}
                      <a
                        href="https://accounts.google.com/signin/recovery"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#60A5FA] hover:underline"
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
                        className="text-[#60A5FA] hover:underline cursor-pointer"
                      >
                        Aviso de Privacidad Simplificado
                      </button>
                      , el{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegalDoc('aviso-privacidad-integral')}
                        className="text-[#60A5FA] hover:underline cursor-pointer"
                      >
                        Aviso de Privacidad Integral
                      </button>{' '}
                      y los{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegalDoc('terminos-condiciones')}
                        className="text-[#60A5FA] hover:underline cursor-pointer"
                      >
                        Términos y Condiciones
                      </button>
                      .
                    </p>
                    <p className="text-[11px] text-[#AEB8C6]">
                      Protección a menores: si tienes menos de 18 años, el registro y cualquier contratación educativa requieren participación y autorización de madre, padre o tutor legal.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[rgba(244,245,250,0.09)] flex items-center justify-between text-xs text-[#C4CAD4]">
                    <span>¿Aún no eliges programa?</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('catalogo')}
                      className="text-[#60A5FA] hover:underline cursor-pointer"
                    >
                      Explorar los 8 programas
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
