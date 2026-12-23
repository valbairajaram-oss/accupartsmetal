import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { handleApiError } from '@/lib/apiError';
import { getServerSession } from '@/lib/auth';
import { sendSiteEmail } from '@/lib/email';

const inquirySchema = z.object({
  productId: z.coerce.number().optional().nullable(),
  productName: z.string().optional().nullable(),
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(6, 'Phone number is required'),
  company: z.string().optional().nullable(),
  message: z.string().min(3, 'Message is required'),
});

export async function GET() {
  try {
    const session = getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const inquiries = await prisma.inquiry.findMany({
      orderBy: { createdAt: 'desc' },
      include: { product: { select: { id: true, name: true, slug: true } } },
    });
    return NextResponse.json(inquiries);
  } catch (error) {
    return handleApiError(error, 'INQUIRIES_GET');
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = inquirySchema.parse(body);

    const created = await prisma.inquiry.create({ data });

    await sendSiteEmail({
      subject: `New Inquiry${data.productName ? ` - ${data.productName}` : ''} from ${data.name}`,
      html: `
        <h2>New Website Inquiry</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Company:</strong> ${data.company || '-'}</p>
        <p><strong>Product:</strong> ${data.productName || 'General Inquiry'}</p>
        <p><strong>Message:</strong><br/>${data.message}</p>
      `,
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error, 'INQUIRIES_POST');
  }
}
