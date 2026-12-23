import prisma from './prisma';

export async function generateNextInvoiceNo(): Promise<string> {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const fyStart = month >= 4 ? year : year - 1;
  const fyEnd = (fyStart + 1).toString().slice(-2);
  const prefix = `AMI/${fyStart}-${fyEnd}/`;

  const lastInvoice = await prisma.invoice.findFirst({
    where: { invoiceNo: { startsWith: prefix } },
    orderBy: { id: 'desc' },
    select: { invoiceNo: true },
  });

  if (!lastInvoice) {
    return `${prefix}0001`;
  }

  const lastSeqStr = lastInvoice.invoiceNo.split('/').pop() || '0';
  const nextSeq = (parseInt(lastSeqStr, 10) || 0) + 1;
  return `${prefix}${nextSeq.toString().padStart(4, '0')}`;
}
