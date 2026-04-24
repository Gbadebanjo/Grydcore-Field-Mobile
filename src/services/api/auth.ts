import { USE_MOCK, BASE_URL, MOCK_DELAY } from './config';
import { MOCK_SESSION } from './mock/data';
import type { AuthCredentials, AuthSession } from '@/types';

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function mockLogin(credentials: AuthCredentials): Promise<AuthSession> {
  await delay(MOCK_DELAY);
  if (credentials.email === '' || credentials.password === '') {
    throw new Error('Email and password are required.');
  }
  // Simulate wrong password
  if (credentials.password === 'wrong') {
    throw new Error('Invalid email or password.');
  }
  // Simulate TOTP required
  if (!credentials.totp && credentials.email.includes('+2fa')) {
    const err = new Error('TOTP_REQUIRED');
    err.name = 'TOTP_REQUIRED';
    throw err;
  }
  return MOCK_SESSION;
}

async function realLogin(credentials: AuthCredentials): Promise<AuthSession> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message ?? 'Login failed.');
  }
  return res.json();
}

async function mockRefresh(refreshToken: string): Promise<AuthSession> {
  await delay(MOCK_DELAY / 2);
  return { ...MOCK_SESSION, accessToken: 'mock_refreshed_token_' + Date.now() };
}

async function realRefresh(refreshToken: string): Promise<AuthSession> {
  const res = await fetch(`${BASE_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  if (!res.ok) throw new Error('Session refresh failed.');
  return res.json();
}

export const authApi = {
  login: USE_MOCK ? mockLogin : realLogin,
  refresh: USE_MOCK ? mockRefresh : realRefresh,
};
