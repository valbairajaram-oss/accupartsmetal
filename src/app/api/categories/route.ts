import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { handleApiError } from '@/lib/apiError';
import { getServerSession } from '@/lib/auth';

const categorySchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional().nullable(),
  imageUrl: z.string().optional().nullable(),
  seoTitle: z.string().optional().nullable(),
  seoDescription: z.string().optional().nullable(),
  sortOrder: z.coerce.number().default(0),
  isActive: z.boolean().default(true),
});

export async function GET(req: NextRequest) {
  try {
    const includeInactive = req.nextUrl.searchParams.get('all') === 'true';
    const categories = await prisma.category.findMany({
      where: includeInactive ? undefined : { isActive: true },
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
      include: {
        _count: { select: { products: { where: { isActive: true } } } },
      },
    });
    return NextResponse.json(categories);
  } catch (error) {
    return handleApiError(error, 'CATEGORIES_GET');
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const body = await req.json();
    const data = categorySchema.parse(body);
    const created = await prisma.category.create({ data });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error, 'CATEGORIES_POST');
  }
}
