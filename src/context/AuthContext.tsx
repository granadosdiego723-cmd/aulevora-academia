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

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [rbacSession, setRbacSession] = useState<RbacSessionInfo | null>(null);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const requestSeqRef = useRef(0);
  const authActionInFlightRef = useRef(false);
  const resolvedSessionUidRef = useRef<string | null>(null);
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
        resolvedSessionUidRef.current = null;
        setRbacSession(null);
        setSessionError(null);
        setSessionLoading(false);
        return null;
      }

      if (resolvedSessionUidRef.current !== targetUser.uid) {
        // Clear the previous account's permissions immediately; never render its portal
        // while the newly authenticated account is waiting for server-side RBAC validation.
        resolvedSessionUidRef.current = targetUser.uid;
        resolvedSessionCacheRef.current = null;
        setRbacSession(null);
        setSessionError(null);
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
            console.error('[AuthContext] Background profile metadata sync failed.', syncErr);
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
        if (res.errorCode.includes('unauthorized-domain')) {
          setAuthError(
            'Este dominio aún no está autorizado en Firebase Authentication. El administrador debe añadirlo en Firebase Console → Authentication → Settings → Authorized domains.'
          );
        } else if (res.errorCode.includes('network-request-failed')) {
          setAuthError('Error de red al completar el inicio de sesión con Google.');
        } else {
          setAuthError('No fue posible completar el inicio de sesión con Google. Intenta nuevamente.');
        }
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
      if (authActionInFlightRef.current) return null;
      authActionInFlightRef.current = true;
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
        let message =
          'No fue posible iniciar sesión con Google. Verifica tu conexión y que las ventanas emergentes estén permitidas.';
        if (code.includes('popup-closed-by-user') || code.includes('cancelled-popup-request')) {
          message = 'Cerraste la ventana de inicio de sesión antes de completar el acceso.';
        } else if (code.includes('unauthorized-domain')) {
          message =
            'Este dominio aún no está autorizado en Firebase Authentication. El administrador debe añadirlo en Firebase Console → Authentication → Settings → Authorized domains.';
        } else if (code.includes('network-request-failed')) {
          message =
            'Error de red al conectar con Google Authentication. Revisa tu conexión e intenta nuevamente.';
        }
        setAuthError(message);
        return null;
      } finally {
        authActionInFlightRef.current = false;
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
    if (authActionInFlightRef.current) return;
    authActionInFlightRef.current = true;
    setAuthBusy(true);
    setAuthError(null);
    setSessionError(null);
    requestSeqRef.current += 1;
    inFlightSessionRef.current = null;
    resolvedSessionCacheRef.current = null;
    try {
      await signOutUser();
      setUser(null);
      setRbacSession(null);
      setSessionError(null);
    } catch {
      setAuthError('No se pudo cerrar sesión correctamente. Intenta de nuevo.');
    } finally {
      authActionInFlightRef.current = false;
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
