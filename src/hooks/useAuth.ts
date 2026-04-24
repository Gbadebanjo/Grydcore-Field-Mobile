import { useCallback } from 'react';
import { router } from 'expo-router';
import { useAuthStore } from '@/store/auth';
import { authApi } from '@/services/api/auth';
import { secureStorage } from '@/services/storage';
import type { AuthCredentials } from '@/types';

export function useAuth() {
  const { session, user, isLoading, setSession, setLoading } = useAuthStore();

  const login = useCallback(
    async (credentials: AuthCredentials) => {
      const session = await authApi.login(credentials);
      await secureStorage.saveSession(session);
      setSession(session);
      router.replace('/(app)');
    },
    [setSession]
  );

  const logout = useCallback(async () => {
    await secureStorage.clearSession();
    setSession(null);
    router.replace('/(auth)/login');
  }, [setSession]);

  const restoreSession = useCallback(async () => {
    setLoading(true);
    try {
      const stored = await secureStorage.loadSession();
      if (stored && stored.expiresAt > Date.now()) {
        setSession(stored);
      } else if (stored) {
        // Token expired — attempt silent refresh
        try {
          const refreshed = await authApi.refresh(stored.refreshToken);
          await secureStorage.saveSession(refreshed);
          setSession(refreshed);
        } catch {
          await secureStorage.clearSession();
        }
      }
    } finally {
      setLoading(false);
    }
  }, [setSession, setLoading]);

  return {
    session,
    user,
    isLoading,
    isAuthenticated: !!session,
    login,
    logout,
    restoreSession,
  };
}
