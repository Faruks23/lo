import { NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE,
  createAdminSessionToken,
  isAdminConfigured,
  verifyAdminCredentials,
} from '@/lib/admin-auth';

function isAdminEnabled() {
  return process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_ENABLE_LOCATION_TESTING === 'true';
}

export async function POST(request: Request) {
  if (!isAdminEnabled()) {
    return NextResponse.json({ error: 'Admin access is available only in local development.' }, { status: 404 });
  }
  if (!isAdminConfigured()) {
    return NextResponse.json({ error: 'Admin login is not configured.' }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (typeof body !== 'object' || body === null || !('email' in body) || !('password' in body)) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
  }

  const { email, password } = body;
  if (typeof email !== 'string' || typeof password !== 'string' || !verifyAdminCredentials(email, password)) {
    return NextResponse.json({ error: 'Email or password is incorrect.' }, { status: 401 });
  }

  const token = createAdminSessionToken(email);
  if (!token) {
    return NextResponse.json({ error: 'Admin session signing is not configured.' }, { status: 503 });
  }

  const response = NextResponse.json({ authenticated: true });
  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: ADMIN_SESSION_MAX_AGE,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(ADMIN_SESSION_COOKIE, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 0,
  });
  return response;
}