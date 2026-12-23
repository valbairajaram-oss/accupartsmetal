import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { handleApiError } from '@/lib/apiError';
import { getServerSession } from '@/lib/auth';

const partySchema = z.object({
  name: z.string().min(1),
  gstin: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  email: z.string().email().optional().or(z.literal('')).nullable(),
  address: z.string().optional().nullable(),
  state: z.string().default('Gujarat'),
  partyType: z.enum(['CUSTOMER', 'VENDOR', 'BOTH']).default('CUSTOMER'),
  openingBalance: z.coerce.number().default(0),
});

export async function GET() {
  try {
    const session = getServerSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const parties = await prisma.party.findMany({
      orderBy: { name: 'asc' },
      include: { _count: { select: { invoices: true } } },
    });
    return NextResponse.json(parties);
  } catch (error) {
    return handleApiError(error, 'PARTIES_GET');
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = getServerSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const body = await req.json();
    const data = partySchema.parse(body);
    const created = await prisma.party.create({ data });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error, 'PARTIES_POST');
  }
}
