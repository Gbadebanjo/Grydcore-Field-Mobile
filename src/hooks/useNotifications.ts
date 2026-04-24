import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationsApi } from '@/services/api/notifications';

const notifKeys = {
  all: ['notifications'] as const,
};

export function useNotifications() {
  return useQuery({
    queryKey: notifKeys.all,
    queryFn: notificationsApi.getNotifications,
    staleTime: 30 * 1000,
  });
}

export function useDismissNotification() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: notificationsApi.dismiss,
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: notifKeys.all });
      const prev = qc.getQueryData(notifKeys.all);
      qc.setQueryData(notifKeys.all, (old: any[]) => old?.filter((n) => n.id !== id));
      return { prev };
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.prev) qc.setQueryData(notifKeys.all, ctx.prev);
    },
  });
}

export function useMarkRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: notificationsApi.markRead,
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: notifKeys.all });
      const prev = qc.getQueryData(notifKeys.all);
      qc.setQueryData(notifKeys.all, (old: any[]) =>
        old?.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
      return { prev };
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.prev) qc.setQueryData(notifKeys.all, ctx.prev);
    },
  });
}
