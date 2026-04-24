import { create } from 'zustand';
import type { SyncStatus } from '@/types';

interface PendingAction {
  id: string;
  type: 'log_work' | 'mark_complete' | 'update_status';
  payload: Record<string, unknown>;
  createdAt: string;
}

interface AppState {
  syncStatus: SyncStatus;
  isOffline: boolean;
  pendingActions: PendingAction[];
  setSyncStatus: (status: SyncStatus) => void;
  setOffline: (offline: boolean) => void;
  addPendingAction: (action: PendingAction) => void;
  removePendingAction: (id: string) => void;
  clearPendingActions: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  syncStatus: 'synced',
  isOffline: false,
  pendingActions: [],
  setSyncStatus: (syncStatus) => set({ syncStatus }),
  setOffline: (isOffline) =>
    set({ isOffline, syncStatus: isOffline ? 'offline' : 'synced' }),
  addPendingAction: (action) =>
    set((state) => ({ pendingActions: [...state.pendingActions, action] })),
  removePendingAction: (id) =>
    set((state) => ({
      pendingActions: state.pendingActions.filter((a) => a.id !== id),
    })),
  clearPendingActions: () => set({ pendingActions: [] }),
}));
