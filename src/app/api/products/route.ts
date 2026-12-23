import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { handleApiError } from '@/lib/apiError';
import { getServerSession } from '@/lib/auth';

const productSchema = z.object({
  categoryId: z.coerce.number(),
  name: z.string().min(1),
  slug: z.string().min(1),
  shortDescription: z.string().min(1),
  fullDescription: z.string().min(1),
  images: z.array(z.string()).default([]),
  specifications: z
    .array(z.object({ label: z.string(), value: z.string() }))
    .default([]),
  applications: z.array(z.string()).default([]),
  hsnCode: z.string().optional().nullable(),
  defaultUnit: z
    .enum(['PCS', 'KG', 'GRAM', 'GROSS', 'SET', 'MTR', 'BOX'])
    .default('PCS'),
  defaultRate: z.coerce.number().default(0),
  gstRate: z.coerce.number().default(18),
  seoTitle: z.string().optional().nullable(),
  seoDescription: z.string().optional().nullable(),
  seoKeywords: z.string().optional().nullable(),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  sortOrder: z.coerce.number().default(0),
});

export async function GET(req: NextRequest) {
  try {
    const categorySlug = req.nextUrl.searchParams.get('category');
    const search = req.nextUrl.searchParams.get('search')?.trim();
    const featured = req.nextUrl.searchParams.get('featured') === 'true';
    const includeInactive = req.nextUrl.searchParams.get('all') === 'true';

    const products = await prisma.product.findMany({
      where: {
        ...(includeInactive ? {} : { isActive: true }),
        ...(featured ? { isFeatured: true } : {}),
        ...(categorySlug ? { category: { slug: categorySlug } } : {}),
        ...(search
          ? {
              OR: [
                { name: { contains: search } },
                { shortDescription: { contains: search } },
              ],
            }
          : {}),
      },
      include: { category: { select: { id: true, name: true, slug: true } } },
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
    });

    return NextResponse.json(products);
  } catch (error) {
    return handleApiError(error, 'PRODUCTS_GET');
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const body = await req.json();
    const data = productSchema.parse(body);
    const created = await prisma.product.create({
      data,
      include: { category: true },
    });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error, 'PRODUCTS_POST');
  }
}
