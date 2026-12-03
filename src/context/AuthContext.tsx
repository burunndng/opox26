import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  getFirebaseRuntime,
  isFirebaseConfigured,
  signInWithGoogle as fbSignInWithGoogle,
  signOutUser as fbSignOutUser,
  validateFirestoreConnection,
} from '../firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  isOnline: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: false,
  error: null,
  signInWithGoogle: async () => {},
  signOut: async () => {},
  isOnline: true,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [error, setError] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    if (!isFirebaseConfigured) {
      setLoading(false);
      return () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
      };
    }

    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    (async () => {
      validateFirestoreConnection().catch(console.warn);
      const rt = await getFirebaseRuntime();
      if (!rt || cancelled) {
        if (!cancelled) setLoading(false);
        return;
      }
      const { onAuthStateChanged } = await import('firebase/auth');
      if (cancelled) return;
      unsubscribe = onAuthStateChanged(
        rt.auth,
        (currentUser) => {
          setUser(currentUser);
          setLoading(false);
        },
        (err) => {
          console.error('Auth state error:', err);
          setError(err.message);
          setLoading(false);
        }
      );
    })();

    return () => {
      cancelled = true;
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      unsubscribe?.();
    };
  }, []);

  const signInWithGoogle = async () => {
    setError(null);
    try {
      await fbSignInWithGoogle();
    } catch (err: any) {
      setError(err.message || 'Error al iniciar sesión con Google.');
      throw err;
    }
  };

  const signOut = async () => {
    setError(null);
    try {
      await fbSignOutUser();
    } catch (err: any) {
      setError(err.message || 'Error al cerrar sesión.');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        signInWithGoogle,
        signOut,
        isOnline,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
