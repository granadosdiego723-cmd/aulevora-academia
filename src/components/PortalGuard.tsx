import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, Lock, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { verifyPortalAccess } from '../services/rbacService';
import type { PageRoute, PortalRoute, UserRole } from '../types/academy';
import { NexusLoader } from './MotionPrimitives';

interface PortalGuardProps {
  portal: PortalRoute;
  portalTitle: string;
  allowedRoles: UserRole[];
  onNavigate: (route: PageRoute) => void;
  children: ReactNode;
}

const PORTAL_LABELS: Record<PortalRoute, string> = {
  control: 'NEXUS CONTROL',
  admin: 'NEXUS ADMIN',
  faculty: 'NEXUS FACULTY',
  campus: 'NEXUS CAMPUS',
};

const ROLE_LABELS: Record<UserRole, string> = {
  SUPER_ADMIN: 'Propietario exclusivo (SUPER_ADMIN)',
  INSTRUCTOR: 'Docente autorizado (INSTRUCTOR)',
  STUDENT: 'Estudiante (STUDENT)',
};

export function PortalGuard({
  portal,
  portalTitle,
  allowedRoles,
  onNavigate,
  children,
}: PortalGuardProps) {
  const { user, authReady, rbacSession, role, sessionLoading, sessionError, refreshSession } =
    useAuth();

  const [serverVerified, setServerVerified] = useState<'idle' | 'checking' | 'granted' | 'denied'>(
    'idle'
  );
  const [denyReason, setDenyReason] = useState<string | null>(null);
  const [suggestedPortal, setSuggestedPortal] = useState<PortalRoute>('campus');

  const allowedRolesKey = allowedRoles.join(',');

  useEffect(() => {
    let active = true;
    const allowedSet = new Set(allowedRolesKey.split(',').filter(Boolean));
    if (!authReady || sessionLoading) {
      return;
    }
    if (!user || !rbacSession) {
      setServerVerified('idle');
      return;
    }

    // Never show the student or faculty portal directly to SUPER_ADMIN; redirect to NEXUS CONTROL (Portal Preview is available inside NEXUS CONTROL)
    if (
      rbacSession.role === 'SUPER_ADMIN' &&
      rbacSession.status === 'active' &&
      !allowedSet.has('SUPER_ADMIN')
    ) {
      onNavigate(rbacSession.defaultPortal);
      return;
    }

    setServerVerified('checking');
    setDenyReason(null);

    verifyPortalAccess(portal, true)
      .then((result) => {
        if (!active) return;
        if (result.authorized && allowedSet.has(result.role)) {
          setServerVerified('granted');
        } else {
          if (result.role === 'SUPER_ADMIN' && result.redirectPortal) {
            onNavigate(result.redirectPortal);
            return;
          }
          setServerVerified('denied');
          setSuggestedPortal(result.redirectPortal || rbacSession.defaultPortal);
          setDenyReason(
            result.error ||
              `Tu rol actual (${result.role}) no tiene autorización para acceder a ${portalTitle}.`
          );
        }
      })
      .catch((err) => {
        if (!active) return;
        setServerVerified('denied');
        setSuggestedPortal(rbacSession.defaultPortal);
        setDenyReason(
          err instanceof Error
            ? err.message
            : 'El servidor rechazó la verificación de acceso para este portal.'
        );
      });

    return () => {
      active = false;
    };
  }, [authReady, sessionLoading, user, rbacSession, portal, portalTitle, allowedRolesKey, onNavigate]);

  if (!authReady || sessionLoading || serverVerified === 'checking') {
    return (
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-24">
        <div className="max-w-lg mx-auto nexus-surface rounded-2xl p-8 space-y-5">
          <NexusLoader label="Verificando credenciales y permisos en el servidor..." />
          <p className="text-sm text-[#9BA3BE]">
            Validando autorización para {portalTitle}.
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-24">
        <div className="max-w-lg mx-auto bg-[#101426] hairline-border rounded-xl p-8 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#00E5FF]">
            <Lock className="w-4 h-4" />
            Acceso protegido · Autenticación requerida
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#F4F5FA]">
            Inicia sesión para ingresar a {portalTitle}
          </h1>
          <p className="text-sm text-[#9BA3BE] leading-relaxed">
            Este portal requiere una sesión autenticada y verificada por el servidor. Al iniciar sesión con Google, el sistema identificará tu rol y te redirigirá automáticamente a tu espacio autorizado.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('acceso')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] transition-colors cursor-pointer"
            >
              Ir al acceso unificado
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="inline-flex items-center px-5 py-3 rounded-lg bg-[#090B14] hover:bg-[#171E38] text-sm text-[#9BA3BE] hover:text-[#F4F5FA] hairline-border transition-colors cursor-pointer"
            >
              Volver al inicio
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!rbacSession) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-24">
        <div className="max-w-lg mx-auto bg-[#101426] hairline-border rounded-xl p-8 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#FF8A8A]">
            <ShieldAlert className="w-4 h-4" />
            Error de verificación de sesión
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#F4F5FA]">
            No se pudo confirmar tu rol en el servidor
          </h1>
          <p className="text-sm text-[#9BA3BE] leading-relaxed">
            {sessionError ||
              'El servidor no pudo validar tu token de sesión en este momento. Reintenta la verificación.'}
          </p>
          <button
            type="button"
            onClick={() => void refreshSession()}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] transition-colors cursor-pointer"
          >
            Reintentar verificación
          </button>
        </div>
      </div>
    );
  }

  if (rbacSession.status === 'suspended') {
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-24">
        <div className="max-w-lg mx-auto bg-[#101426] hairline-border rounded-xl p-8 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#FF8A8A]">
            <ShieldAlert className="w-4 h-4" />
            Cuenta suspendida
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#F4F5FA]">
            Tu acceso a los portales está suspendido
          </h1>
          <p className="text-sm text-[#9BA3BE] leading-relaxed">
            Tu cuenta se encuentra actualmente suspendida por administración. Si consideras que se trata de un error, comunícate a través de la sección de Contacto institucional.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contacto')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#090B14] hover:bg-[#171E38] text-sm text-[#F4F5FA] hairline-border transition-colors cursor-pointer"
          >
            Ir a Contacto
          </button>
        </div>
      </div>
    );
  }

  if (!role || !allowedRoles.includes(role) || serverVerified !== 'granted') {
    const targetPortal = suggestedPortal || rbacSession.defaultPortal;
    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-24">
        <div className="max-w-xl mx-auto bg-[#101426] hairline-border rounded-xl p-8 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#FF8A8A]">
            <ShieldAlert className="w-4 h-4" />
            Acceso restringido · Verificación RBAC
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-2xl font-semibold text-[#F4F5FA]">
              No tienes autorización para ingresar a {portalTitle}
            </h1>
            <p className="text-sm text-[#9BA3BE] leading-relaxed">
              {denyReason ||
                'Este espacio está restringido por las políticas de control de acceso de NEXUS ACADEMY.'}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-[#090B14] hairline-border space-y-1.5 text-xs">
            <p className="text-[#9BA3BE]">
              Cuenta verificada:{' '}
              <span className="text-[#F4F5FA]">{rbacSession.email}</span>
            </p>
            <p className="text-[#9BA3BE]">
              Rol asignado:{' '}
              <span className="font-mono-tabular text-[#00E5FF]">
                {ROLE_LABELS[rbacSession.role]}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate(targetPortal)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] transition-colors cursor-pointer"
            >
              Ir a mi portal ({PORTAL_LABELS[targetPortal]})
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="inline-flex items-center px-5 py-3 rounded-lg bg-[#090B14] hover:bg-[#171E38] text-sm text-[#9BA3BE] hover:text-[#F4F5FA] hairline-border transition-colors cursor-pointer"
            >
              Volver al sitio público
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
