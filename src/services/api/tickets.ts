import { USE_MOCK, BASE_URL, MOCK_DELAY } from './config';
import { MOCK_TICKETS } from './mock/data';
import type { Ticket, LogWorkPayload, CompleteTicketPayload } from '@/types';

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// In-memory store for mock mutations
let mockTickets = [...MOCK_TICKETS];

async function mockGetTickets(): Promise<Ticket[]> {
  await delay(MOCK_DELAY);
  return mockTickets.filter((t) => t.status !== 'closed');
}

async function realGetTickets(): Promise<Ticket[]> {
  const res = await fetch(`${BASE_URL}/tickets/assigned`, {
    headers: { Authorization: `Bearer __TOKEN__` },
  });
  if (!res.ok) throw new Error('Failed to fetch tickets.');
  return res.json();
}

async function mockGetTicket(id: string): Promise<Ticket> {
  await delay(MOCK_DELAY / 2);
  const ticket = mockTickets.find((t) => t.id === id);
  if (!ticket) throw new Error(`Ticket ${id} not found.`);
  return ticket;
}

async function realGetTicket(id: string): Promise<Ticket> {
  const res = await fetch(`${BASE_URL}/tickets/${id}`, {
    headers: { Authorization: `Bearer __TOKEN__` },
  });
  if (!res.ok) throw new Error('Failed to fetch ticket.');
  return res.json();
}

async function mockLogWork(payload: LogWorkPayload): Promise<Ticket> {
  await delay(MOCK_DELAY);
  const idx = mockTickets.findIndex((t) => t.id === payload.ticketId);
  if (idx === -1) throw new Error('Ticket not found.');
  const entry = {
    id: `act_${Date.now()}`,
    type: 'note' as const,
    content: payload.note,
    createdAt: new Date().toISOString(),
    author: 'Marcus Adeyemi',
  };
  mockTickets[idx] = {
    ...mockTickets[idx],
    status: 'in_progress',
    activity: [...mockTickets[idx].activity, entry],
    pendingSync: false,
  };
  return mockTickets[idx];
}

async function realLogWork(payload: LogWorkPayload): Promise<Ticket> {
  const res = await fetch(`${BASE_URL}/tickets/${payload.ticketId}/log`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer __TOKEN__`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to log work.');
  return res.json();
}

async function mockCompleteTicket(payload: CompleteTicketPayload): Promise<Ticket> {
  await delay(MOCK_DELAY);
  const idx = mockTickets.findIndex((t) => t.id === payload.ticketId);
  if (idx === -1) throw new Error('Ticket not found.');
  const entry = {
    id: `act_${Date.now()}`,
    type: 'completion' as const,
    content: payload.resolutionNote,
    createdAt: new Date().toISOString(),
    author: 'Marcus Adeyemi',
  };
  mockTickets[idx] = {
    ...mockTickets[idx],
    status: 'resolved',
    activity: [...mockTickets[idx].activity, entry],
    pendingSync: false,
  };
  return mockTickets[idx];
}

async function realCompleteTicket(payload: CompleteTicketPayload): Promise<Ticket> {
  const res = await fetch(`${BASE_URL}/tickets/${payload.ticketId}/complete`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer __TOKEN__`,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to complete ticket.');
  return res.json();
}

export const ticketsApi = {
  getTickets: USE_MOCK ? mockGetTickets : realGetTickets,
  getTicket: USE_MOCK ? mockGetTicket : realGetTicket,
  logWork: USE_MOCK ? mockLogWork : realLogWork,
  completeTicket: USE_MOCK ? mockCompleteTicket : realCompleteTicket,
};
