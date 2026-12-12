import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const choices = ['yes', 'time'] as const;

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (typeof body !== 'object' || body === null || !('choice' in body) || !('partnerName' in body)) {
    return NextResponse.json({ error: 'A partnerName and choice are required.' }, { status: 400 });
  }

  const { choice, partnerName } = body;
  if (
    typeof choice !== 'string' ||
    !choices.includes(choice as (typeof choices)[number]) ||
    typeof partnerName !== 'string' ||
    partnerName.trim().length === 0 ||
    partnerName.length > 100
  ) {
    return NextResponse.json({ error: 'The proposal response is invalid.' }, { status: 400 });
  }

  try {
    const savedResponse = await prisma.proposalResponse.create({
      data: { partnerName: partnerName.trim(), choice },
      select: { id: true, partnerName: true, choice: true, createdAt: true },
    });
    return NextResponse.json(savedResponse, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Could not save the proposal response.' }, { status: 500 });
  }
}