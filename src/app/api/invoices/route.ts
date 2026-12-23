import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { handleApiError } from '@/lib/apiError';
import { getServerSession } from '@/lib/auth';
import { calculateGST, getItemMultiplier } from '@/lib/gst';
import { amountInWords } from '@/lib/amountInWords';
import { generateNextInvoiceNo } from '@/lib/invoiceNo';

const invoiceItemSchema = z.object({
  productId: z.coerce.number().optional().nullable(),
  itemName: z.string().min(1),
  hsnCode: z.string().optional().nullable(),
  qty: z.coerce.number().positive(),
  weightKg: z.coerce.number().default(0),
  unit: z.enum(['PCS', 'KG', 'GRAM', 'GROSS', 'SET', 'MTR', 'BOX']).default('PCS'),
  rate: z.coerce.number().nonnegative(),
  gstRate: z.coerce.number().default(18),
});

const invoiceSchema = z.object({
  invoiceNo: z.string().optional(),
  invoiceDate: z.string().optional(),
  partyId: z.coerce.number(),
  notes: z.string().optional().nullable(),
  items: z.array(invoiceItemSchema).min(1),
});

export async function GET() {
  try {
    const session = getServerSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const invoices = await prisma.invoice.findMany({
      orderBy: { id: 'desc' },
      include: {
        party: true,
        items: true,
      },
    });
    return NextResponse.json(invoices);
  } catch (error) {
    return handleApiError(error, 'INVOICES_GET');
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = getServerSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const data = invoiceSchema.parse(body);

    const [setting, party] = await Promise.all([
      prisma.siteSetting.findFirst(),
      prisma.party.findUnique({ where: { id: data.partyId } }),
    ]);

    if (!party) {
      return NextResponse.json({ error: 'Party not found' }, { status: 404 });
    }

    const sellerState = setting?.state || 'Gujarat';
    const customerState = party.state || 'Gujarat';

    let subtotal = 0;
    let totalCgst = 0;
    let totalSgst = 0;
    let totalIgst = 0;
    let gstType: 'SAME_STATE' | 'DIFF_STATE' = 'SAME_STATE';

    const computedItems = data.items.map((item) => {
      const multiplier = getItemMultiplier(item.qty, item.weightKg, item.unit);
      const taxable = parseFloat((multiplier * item.rate).toFixed(2));
      const gst = calculateGST(taxable, item.gstRate, sellerState, customerState);
      gstType = gst.gstType;

      subtotal += taxable;
      totalCgst += gst.cgstAmt;
      totalSgst += gst.sgstAmt;
      totalIgst += gst.igstAmt;

      const lineTotal = parseFloat(
        (taxable + gst.cgstAmt + gst.sgstAmt + gst.igstAmt).toFixed(2)
      );

      return {
        productId: item.productId || null,
        itemName: item.itemName,
        hsnCode: item.hsnCode || '74199990',
        qty: item.qty,
        weightKg: item.weightKg,
        unit: item.unit,
        rate: item.rate,
        gstRate: item.gstRate,
        totalAmt: lineTotal,
      };
    });

    const rawTotal = subtotal + totalCgst + totalSgst + totalIgst;
    const grandTotal = Math.round(rawTotal);
    const roundOff = parseFloat((grandTotal - rawTotal).toFixed(2));
    const invoiceNo = data.invoiceNo?.trim() || (await generateNextInvoiceNo());

    const created = await prisma.invoice.create({
      data: {
        invoiceNo,
        invoiceDate: data.invoiceDate ? new Date(data.invoiceDate) : new Date(),
        partyId: party.id,
        gstType,
        subtotal: parseFloat(subtotal.toFixed(2)),
        cgstAmt: parseFloat(totalCgst.toFixed(2)),
        sgstAmt: parseFloat(totalSgst.toFixed(2)),
        igstAmt: parseFloat(totalIgst.toFixed(2)),
        roundOff,
        grandTotal,
        amountInWords: amountInWords(grandTotal),
        notes: data.notes || null,
        items: { create: computedItems },
      },
      include: { party: true, items: true },
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return handleApiError(error, 'INVOICES_POST');
  }
}
