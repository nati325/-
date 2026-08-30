import crypto from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE = 'idan_admin_session';

function getPassword() {
  return process.env.ADMIN_PASSWORD || 'idan2026';
}

function getSecret() {
  return process.env.ADMIN_SECRET || 'idan-solutions-admin-secret';
}

export function createAdminToken() {
  return crypto
    .createHmac('sha256', getSecret())
    .update(getPassword())
    .digest('hex');
}

export function verifyPassword(password: string) {
  return password === getPassword();
}

export function isValidToken(token: string | undefined | null) {
  if (!token) return false;
  try {
    return crypto.timingSafeEqual(
      Buffer.from(token),
      Buffer.from(createAdminToken())
    );
  } catch {
    return false;
  }
}

export function isAdminAuthenticated() {
  const jar = cookies();
  return isValidToken(jar.get(ADMIN_COOKIE)?.value);
}

export function requireAdmin() {
  if (!isAdminAuthenticated()) {
    throw new Error('UNAUTHORIZED');
  }
}
