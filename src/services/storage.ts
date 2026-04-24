import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AuthSession } from '@/types';

const SESSION_KEY = 'gryd_session';
const TICKETS_CACHE_KEY = 'gryd_tickets_cache';

export const secureStorage = {
  saveSession: (session: AuthSession) =>
    SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session)),

  loadSession: async (): Promise<AuthSession | null> => {
    const raw = await SecureStore.getItemAsync(SESSION_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthSession;
    } catch {
      return null;
    }
  },

  clearSession: () => SecureStore.deleteItemAsync(SESSION_KEY),
};

export const cache = {
  saveTickets: (tickets: unknown) =>
    AsyncStorage.setItem(TICKETS_CACHE_KEY, JSON.stringify(tickets)),

  loadTickets: async <T>(): Promise<T | null> => {
    const raw = await AsyncStorage.getItem(TICKETS_CACHE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  },

  clearTickets: () => AsyncStorage.removeItem(TICKETS_CACHE_KEY),
};
