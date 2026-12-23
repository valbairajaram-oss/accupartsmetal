import crypto from 'crypto';
import { cookies } from 'next/headers';

const AUTH_SECRET = process.env.AUTH_SECRET || 'accupartsmetal-jwt-secret-key-2026-jamnagar';
export const SESSION_COOKIE_NAME = 'accuparts_admin_session';

export interface SessionPayload {
  userId: number;
  email: string;
  name: string;
  role: string;
  exp: number;
}

function base64UrlEncode(str: string): string {
  return Buffer.from(str).toString('base64url');
}

function base64UrlDecode(str: string): string {
  return Buffer.from(str, 'base64url').toString('utf8');
}

export function signSessionToken(payload: Omit<SessionPayload, 'exp'>, expiresInHours = 24 * 7): string {
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Date.now() + expiresInHours * 60 * 60 * 1000,
  };
  const data = base64UrlEncode(JSON.stringify(fullPayload));
  const signature = crypto.createHmac('sha256', AUTH_SECRET).update(data).digest('base64url');
  return `${data}.${signature}`;
}

export function verifySessionToken(token: string | undefined | null): SessionPayload | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [data, signature] = parts;
  const expectedSig = crypto.createHmac('sha256', AUTH_SECRET).update(data).digest('base64url');
  if (signature !== expectedSig) return null;

  try {
    const parsed = JSON.parse(base64UrlDecode(data)) as SessionPayload;
    if (parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getServerSession(): SessionPayload | null {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
