import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { handleApiError } from '@/lib/apiError';
import { getServerSession } from '@/lib/auth';

const settingsSchema = z.object({
  companyName: z.string().min(1),
  tagline: z.string().min(1),
  logoUrl: z.string().min(1),
  faviconUrl: z.string().min(1),
  phone: z.string().min(1),
  secondaryPhone: z.string().optional().nullable(),
  whatsapp: z.string().min(1),
  email: z.string().email(),
  address: z.string().min(1),
  state: z.string().min(1),
  gstin: z.string().optional().nullable(),
  mapUrl: z.string().optional().nullable(),
  businessHours: z.string().min(1),
  socialLinks: z.any().optional().nullable(),
  seoTitle: z.string().min(1),
  seoDescription: z.string().min(1),
  seoKeywords: z.string().optional().nullable(),
  smtpConfig: z.any().optional().nullable(),
});

export async function GET() {
  try {
    const setting = await prisma.siteSetting.findFirst();
    if (!setting) {
      return NextResponse.json({ error: 'Settings not initialized' }, { status: 404 });
    }
    const session = getServerSession();
    if (!session) {
      const { smtpConfig: _smtp, ...publicSettings } = setting;
      return NextResponse.json(publicSettings);
    }
    return NextResponse.json(setting);
  } catch (error) {
    return handleApiError(error, 'SETTINGS_GET');
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const data = settingsSchema.parse(body);

    const existing = await prisma.siteSetting.findFirst();
    const updated = existing
      ? await prisma.siteSetting.update({ where: { id: existing.id }, data })
      : await prisma.siteSetting.create({ data });

    return NextResponse.json(updated);
  } catch (error) {
    return handleApiError(error, 'SETTINGS_PUT');
  }
}
