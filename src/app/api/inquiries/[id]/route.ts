import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { handleApiError } from '@/lib/apiError';
import { getServerSession } from '@/lib/auth';

const updateStatusSchema = z.object({
  status: z.enum(['NEW', 'CONTACTED', 'CLOSED']),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = getServerSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const id = Number(params.id);
    const body = await req.json();
    const { status } = updateStatusSchema.parse(body);
    const updated = await prisma.inquiry.update({ where: { id }, data: { status } });
    return NextResponse.json(updated);
  } catch (error) {
    return handleApiError(error, 'INQUIRY_PATCH');
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = getServerSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await prisma.inquiry.delete({ where: { id: Number(params.id) } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return handleApiError(error, 'INQUIRY_DELETE');
  }
}
