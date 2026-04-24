import { USE_MOCK, BASE_URL, MOCK_DELAY } from './config';
import { MOCK_NOTIFICATIONS } from './mock/data';
import type { Notification } from '@/types';

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

let mockNotifications = [...MOCK_NOTIFICATIONS];

async function mockGetNotifications(): Promise<Notification[]> {
  await delay(MOCK_DELAY / 2);
  return mockNotifications;
}

async function realGetNotifications(): Promise<Notification[]> {
  const res = await fetch(`${BASE_URL}/notifications`, {
    headers: { Authorization: `Bearer __TOKEN__` },
  });
  if (!res.ok) throw new Error('Failed to fetch notifications.');
  return res.json();
}

async function mockMarkRead(id: string): Promise<void> {
  await delay(300);
  mockNotifications = mockNotifications.map((n) =>
    n.id === id ? { ...n, read: true } : n
  );
}

async function realMarkRead(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/notifications/${id}/read`, {
    method: 'POST',
    headers: { Authorization: `Bearer __TOKEN__` },
  });
  if (!res.ok) throw new Error('Failed to mark notification as read.');
}

async function mockDismiss(id: string): Promise<void> {
  await delay(200);
  mockNotifications = mockNotifications.filter((n) => n.id !== id);
}

async function realDismiss(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/notifications/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer __TOKEN__` },
  });
  if (!res.ok) throw new Error('Failed to dismiss notification.');
}

export const notificationsApi = {
  getNotifications: USE_MOCK ? mockGetNotifications : realGetNotifications,
  markRead: USE_MOCK ? mockMarkRead : realMarkRead,
  dismiss: USE_MOCK ? mockDismiss : realDismiss,
};
