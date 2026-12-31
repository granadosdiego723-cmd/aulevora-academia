import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  auth,
  completeGoogleRedirectSignIn,
  signInWithGoogle,
  signOutUser,
  switchGoogleAccount as firebaseSwitchGoogleAccount,
  syncUserProfile,
} from '../services/firebase';
import { fetchRbacSession } from '../services/rbacService';
import type { RbacSessionInfo, UserRole } from '../types/academy';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  authBusy: boolean;
  authError: string | null;
  rbacSession: RbacSessionInfo | null;
  role: UserRole | null;
  sessionLoading: boolean;
  sessionError: string | null;
  signIn: () => Promise<User | null>;
  signInAndResolveSession: () => Promise<{ user: User; session: RbacSessionInfo } | null>;
  switchGoogleAccount: () => Promise<{ user: User; session: RbacSessionInfo } | null>;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<RbacSessionInfo | null>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function friendlyFirebaseAuthMessage(rawCode: string): string {
  const code = rawCode.toLowerCase();

  if (code.includes('auth/email-already-in-use')) {
    return 'Este correo ya está asociado con una cuenta. Inicia sesión con el método que utilizaste al registrarte.';
  }
  if (code.includes('auth/wrong-password')) {
    return 'La contraseña no es correcta. Revísala e inténtalo nuevamente.';
  }
  if (code.includes('auth/invalid-credential')) {
    return 'No pudimos validar tus datos de acceso. Comprueba la cuenta e inténtalo otra vez.';
  }
  if (code.includes('auth/weak-password')) {
    return 'La contraseña es demasiado sencilla. Utiliza al menos 6 caracteres y vuelve a intentarlo.';
  }
  if (code.includes('auth/network-request-failed')) {
    return 'No se pudo conectar con el servicio de acceso. Revisa tu conexión a internet e inténtalo nuevamente.';
  }
  if (code.includes('auth/unauthorized-domain')) {
    return 'Este dominio aún no está autorizado para iniciar sesión. El administrador debe añadirlo en Firebase Authentication.';
  }
  if (code.includes('auth/popup-closed-by-user') || code.includes('auth/cancelled-popup-request')) {
    return 'Cerraste la ventana de inicio de sesión antes de completar el acceso.';
  }
  if (code.includes('auth/popup-blocked') || code.includes('auth/operation-not-supported-in-this-environment')) {
    return 'El navegador bloqueó la ventana de acceso. Permite las ventanas emergentes o inténtalo desde otro navegador.';
  }
  if (code.includes('auth/too-many-requests')) {
    return 'Se realizaron demasiados intentos. Espera unos minutos antes de volver a intentarlo.';
  }
  if (code.includes('auth/user-disabled')) {
    return 'Esta cuenta está deshabilitada. Contacta al equipo de soporte de Aulevora.';
  }
  if (code.includes('auth/user-not-found')) {
    return 'No encontramos una cuenta asociada con esos datos.';
  }

  return 'No fue posible iniciar sesión en este momento. Verifica tus datos y tu conexión e inténtalo nuevamente.';
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [rbacSession, setRbacSession] = useState<RbacSessionInfo | null>(null);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const requestSeqRef = useRef(0);
  const inFlightSessionRef = useRef<{
    uid: string;
    promise: Promise<RbacSessionInfo | null>;
  } | null>(null);
  const resolvedSessionCacheRef = useRef<{
    uid: string;
    session: RbacSessionInfo;
    resolvedAt: number;
  } | null>(null);

  const resolveAuthoritativeSession = useCallback(
    async (
      targetUser: User | null,
      options?: { bypassDedup?: boolean; reloadUser?: boolean; forceRefreshToken?: boolean }
    ): Promise<RbacSessionInfo | null> => {
      if (!targetUser) {
        requestSeqRef.current += 1;
        inFlightSessionRef.current = null;
        resolvedSessionCacheRef.current = null;
        setRbacSession(null);
        setSessionError(null);
        setSessionLoading(false);
        return null;
      }

      const cached = resolvedSessionCacheRef.current;
      const SESSION_CACHE_TTL_MS = 5 * 60 * 1000;
      if (
        !options?.bypassDedup &&
        cached &&
        cached.uid === targetUser.uid &&
        Date.now() - cached.resolvedAt < SESSION_CACHE_TTL_MS
      ) {
        setRbacSession(cached.session);
        setSessionLoading(false);
        return cached.session;
      }

      if (
        !options?.bypassDedup &&
        inFlightSessionRef.current &&
        inFlightSessionRef.current.uid === targetUser.uid
      ) {
        return inFlightSessionRef.current.promise;
      }

      const seq = ++requestSeqRef.current;
      setSessionLoading(true);
      setSessionError(null);

      const promise = (async () => {
        try {
          if (options?.reloadUser) {
            await targetUser.reload().catch(() => {});
          }
          // Authoritative server verification FIRST (only force token refresh when explicitly requested)
          const session = await fetchRbacSession(Boolean(options?.forceRefreshToken));
          resolvedSessionCacheRef.current = {
            uid: targetUser.uid,
            session,
            resolvedAt: Date.now(),
          };
          if (seq === requestSeqRef.current) {
            setRbacSession(session);
          }
          // Non-blocking profile metadata alignment (deduplicated per session & skips write if unchanged)
          void syncUserProfile(targetUser).catch((syncErr) => {
            console.warn('Background profile metadata sync warning:', syncErr);
          });
          return session;
        } catch (err) {
          const msg =
            err instanceof Error
              ? err.message
              : 'No fue posible verificar tus permisos con el servidor.';
          if (seq === requestSeqRef.current) {
            setRbacSession(null);
            setSessionError(msg);
          }
          return null;
        } finally {
          if (inFlightSessionRef.current?.uid === targetUser.uid) {
            inFlightSessionRef.current = null;
          }
          if (seq === requestSeqRef.current) {
            setSessionLoading(false);
          }
        }
      })();

      inFlightSessionRef.current = { uid: targetUser.uid, promise };
      return promise;
    },
    []
  );

  useEffect(() => {
    void completeGoogleRedirectSignIn().then((res) => {
      if (res.errorCode) {
        setAuthError(friendlyFirebaseAuthMessage(res.errorCode));
      }
    });
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      void resolveAuthoritativeSession(nextUser);
    });
    return unsubscribe;
  }, [resolveAuthoritativeSession]);

  const executeGoogleSignIn = useCallback(
    async (forceSelectAccount: boolean) => {
      setAuthBusy(true);
      setAuthError(null);
      setSessionError(null);
      try {
        if (forceSelectAccount) {
          resolvedSessionCacheRef.current = null;
        }
        const signedInUser = forceSelectAccount
          ? await firebaseSwitchGoogleAccount()
          : await signInWithGoogle();
        if (!signedInUser) {
          // Redirect flow initiated (mobile/popup-blocked fallback)
          return null;
        }
        const session = await resolveAuthoritativeSession(signedInUser, {
          bypassDedup: forceSelectAccount,
          reloadUser: false,
          forceRefreshToken: forceSelectAccount,
        });
        if (!session) {
          return null;
        }
        return { user: signedInUser, session };
      } catch (err) {
        const code =
          typeof err === 'object' && err !== null && 'code' in err
            ? String((err as { code?: unknown }).code)
            : err instanceof Error
            ? err.message
            : '';
        setAuthError(friendlyFirebaseAuthMessage(code));
        return null;
      } finally {
        setAuthBusy(false);
      }
    },
    [resolveAuthoritativeSession]
  );

  const signInAndResolveSession = useCallback(
    () => executeGoogleSignIn(false),
    [executeGoogleSignIn]
  );

  const switchGoogleAccount = useCallback(
    () => executeGoogleSignIn(true),
    [executeGoogleSignIn]
  );

  const signIn = useCallback(async (): Promise<User | null> => {
    const result = await signInAndResolveSession();
    return result ? result.user : null;
  }, [signInAndResolveSession]);

  const signOut = useCallback(async () => {
    setAuthBusy(true);
    setAuthError(null);
    setSessionError(null);
    requestSeqRef.current += 1;
    inFlightSessionRef.current = null;
    resolvedSessionCacheRef.current = null;
    try {
      await signOutUser();
      setRbacSession(null);
    } catch {
      setAuthError('No se pudo cerrar sesión correctamente. Intenta de nuevo.');
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const refreshSession = useCallback(async () => {
    resolvedSessionCacheRef.current = null;
    return resolveAuthoritativeSession(auth.currentUser, {
      bypassDedup: true,
      reloadUser: true,
      forceRefreshToken: true,
    });
  }, [resolveAuthoritativeSession]);

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        authBusy,
        authError,
        rbacSession,
        role: rbacSession?.role ?? null,
        sessionLoading,
        sessionError,
        signIn,
        signInAndResolveSession,
        switchGoogleAccount,
        signOut,
        refreshSession,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}

export function useOptionalAuth(): AuthContextValue | null {
  return useContext(AuthContext);
}
