import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ticketsApi } from '@/services/api/tickets';
import type { LogWorkPayload, CompleteTicketPayload } from '@/types';

export const ticketKeys = {
  all: ['tickets'] as const,
  detail: (id: string) => ['tickets', id] as const,
};

export function useTickets() {
  return useQuery({
    queryKey: ticketKeys.all,
    queryFn: ticketsApi.getTickets,
    staleTime: 2 * 60 * 1000, // 2 min
  });
}

export function useTicket(id: string) {
  return useQuery({
    queryKey: ticketKeys.detail(id),
    queryFn: () => ticketsApi.getTicket(id),
    staleTime: 60 * 1000,
  });
}

export function useLogWork() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: LogWorkPayload) => ticketsApi.logWork(payload),
    onSuccess: (updated) => {
      qc.setQueryData(ticketKeys.detail(updated.id), updated);
      qc.invalidateQueries({ queryKey: ticketKeys.all });
    },
  });
}

export function useCompleteTicket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CompleteTicketPayload) => ticketsApi.completeTicket(payload),
    onSuccess: (updated) => {
      qc.setQueryData(ticketKeys.detail(updated.id), updated);
      qc.invalidateQueries({ queryKey: ticketKeys.all });
    },
  });
}
