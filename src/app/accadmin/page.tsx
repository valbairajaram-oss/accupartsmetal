import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const [productCount, categoryCount, inquiryCount, invoiceCount] =
    await Promise.all([
      prisma.product.count(),
      prisma.category.count(),
      prisma.inquiry.count(),
      prisma.invoice.count(),
    ]);

  const cards = [
    { label: 'Total Products', value: productCount, href: '/accadmin/products' },
    { label: 'Categories', value: categoryCount, href: '/accadmin/products' },
    { label: 'Website Inquiries', value: inquiryCount, href: '/accadmin/inquiries' },
    { label: 'GST Invoices (Bills)', value: invoiceCount, href: '/accadmin/billing' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">
          Manage Accuparts Metal Industries website, dynamic products & GST billing.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:border-brand-brass transition-colors"
          >
            <div className="text-xs font-semibold text-slate-500 uppercase">
              {c.label}
            </div>
            <div className="text-3xl font-bold text-slate-900 mt-2">{c.value}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
