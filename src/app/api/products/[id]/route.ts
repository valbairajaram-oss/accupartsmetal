import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { handleApiError } from '@/lib/apiError';
import { getServerSession } from '@/lib/auth';

const updateProductSchema = z.object({
  categoryId: z.coerce.number().optional(),
  name: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  shortDescription: z.string().optional(),
  fullDescription: z.string().optional(),
  images: z.array(z.string()).optional(),
  specifications: z
    .array(z.object({ label: z.string(), value: z.string() }))
    .optional(),
  applications: z.array(z.string()).optional(),
  hsnCode: z.string().optional().nullable(),
  defaultUnit: z
    .enum(['PCS', 'KG', 'GRAM', 'GROSS', 'SET', 'MTR', 'BOX'])
    .optional(),
  defaultRate: z.coerce.number().optional(),
  gstRate: z.coerce.number().optional(),
  seoTitle: z.string().optional().nullable(),
  seoDescription: z.string().optional().nullable(),
  seoKeywords: z.string().optional().nullable(),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
  sortOrder: z.coerce.number().optional(),
});

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const idOrSlug = params.id;
    const isNumeric = /^\d+$/.test(idOrSlug);
    const product = await prisma.product.findFirst({
      where: isNumeric ? { id: Number(idOrSlug) } : { slug: idOrSlug },
      include: { category: true },
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json(product);
  } catch (error) {
    return handleApiError(error, 'PRODUCT_GET');
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const id = Number(params.id);
    const body = await req.json();
    const data = updateProductSchema.parse(body);
    const updated = await prisma.product.update({
      where: { id },
      data,
      include: { category: true },
    });
    return NextResponse.json(updated);
  } catch (error) {
    return handleApiError(error, 'PRODUCT_PUT');
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const id = Number(params.id);
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return handleApiError(error, 'PRODUCT_DELETE');
  }
}
