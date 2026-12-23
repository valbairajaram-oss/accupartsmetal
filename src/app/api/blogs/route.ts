import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { handleApiError } from '@/lib/apiError';
import { getServerSession } from '@/lib/auth';

const blogSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  excerpt: z.string().min(1),
  content: z.string().min(1),
  imageUrl: z.string().optional().nullable(),
  author: z.string().default('Accuparts Metal Industries'),
  seoTitle: z.string().optional().nullable(),
  seoDescription: z.string().optional().nullable(),
  isPublished: z.boolean().default(true),
});

export async function GET(req: NextRequest) {
  try {
    const includeAll = req.nextUrl.searchParams.get('all') === 'true';
    const blogs = await prisma.blog.findMany({
      where: includeAll ? undefined : { isPublished: true },
      orderBy: { publishedAt: 'desc' },
    });
    return NextResponse.json(blogs);
  } catch (error) {
    return handleApiError(error, 'BLOGS_GET');
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const body = await req.json();
    const data = blogSchema.parse(body);
    const created = await prisma.blog.create({ data });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error, 'BLOGS_POST');
  }
}
