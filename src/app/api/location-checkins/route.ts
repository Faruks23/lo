import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hasAdminSession } from '@/lib/admin-auth';

export const runtime = 'nodejs';

function isLocationTestingEnabled() {
  return process.env.NODE_ENV === 'development' && process.env.NEXT_PUBLIC_ENABLE_LOCATION_TESTING === 'true';
}

function unavailable() {
  return NextResponse.json({ error: 'Location testing is available only in development.' }, { status: 404 });
}

export async function GET() {
  if (!isLocationTestingEnabled()) return unavailable();
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: 'Admin authentication required.' }, { status: 401 });
  }

  try {
    const checkIns = await prisma.locationCheckIn.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
      select: { id: true, latitude: true, longitude: true, ipAddress: true, createdAt: true },
    });
    return NextResponse.json(checkIns);
  } catch {
    return NextResponse.json({ error: 'Could not load check-ins. Check the MongoDB connection.' }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!isLocationTestingEnabled()) return unavailable();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (typeof body !== 'object' || body === null || !('consent' in body) || !('latitude' in body) || !('longitude' in body)) {
    return NextResponse.json({ error: 'Consent and coordinates are required.' }, { status: 400 });
  }

  const { consent, latitude, longitude } = body;
  if (
    consent !== true ||
    typeof latitude !== 'number' ||
    !Number.isFinite(latitude) ||
    latitude < -90 ||
    latitude > 90 ||
    typeof longitude !== 'number' ||
    !Number.isFinite(longitude) ||
    longitude < -180 ||
    longitude > 180
  ) {
    return NextResponse.json({ error: 'Consent or coordinates are invalid.' }, { status: 400 });
  }

  const forwardedIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const ipAddress = forwardedIp || request.headers.get('x-real-ip') || 'unknown';

  try {
    const checkIn = await prisma.locationCheckIn.create({
      data: { latitude, longitude, ipAddress: ipAddress.slice(0, 100) },
      select: { id: true, latitude: true, longitude: true, ipAddress: true, createdAt: true },
    });
    return NextResponse.json(checkIn, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Could not save the check-in. Check the MongoDB connection.' }, { status: 503 });
  }
}

export async function DELETE() {
  if (!isLocationTestingEnabled()) return unavailable();
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: 'Admin authentication required.' }, { status: 401 });
  }

  try {
    await prisma.locationCheckIn.deleteMany();
    return NextResponse.json({ deleted: true });
  } catch {
    return NextResponse.json({ error: 'Could not clear check-ins. Check the MongoDB connection.' }, { status: 503 });
  }
}