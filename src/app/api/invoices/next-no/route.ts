import { NextResponse } from 'next/server';
import { generateNextInvoiceNo } from '@/lib/invoiceNo';
import { handleApiError } from '@/lib/apiError';
import { getServerSession } from '@/lib/auth';

export async function GET() {
  try {
    const session = getServerSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const nextNo = await generateNextInvoiceNo();
    return NextResponse.json({ nextNo });
  } catch (error) {
    return handleApiError(error, 'INVOICE_NEXT_NO');
  }
}
