import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE,
  createAdminToken,
  verifyPassword,
} from '@/lib/adminAuth';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const password = String(body.password || '');

  if (!verifyPassword(password)) {
    return NextResponse.json({ error: 'סיסמה שגויה' }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, createAdminToken(), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 14,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}
