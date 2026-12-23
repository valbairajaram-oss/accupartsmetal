import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import prisma from '@/lib/prisma';
import { getPublicShellData } from '@/lib/publicData';
import ProductDetailClient from '@/components/public/ProductDetailClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await prisma.product.findFirst({
    where: { slug: params.slug, isActive: true },
  });
  if (!product) {
    return { title: 'Product Not Found | Accuparts Metal Industries' };
  }
  return {
    title: product.seoTitle || `${product.name} | Accuparts Metal Industries`,
    description: product.seoDescription || product.shortDescription,
    keywords: product.seoKeywords || undefined,
  };
}

export default async function SpecificationDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [{ setting }, product] = await Promise.all([
    getPublicShellData(),
    prisma.product.findFirst({
      where: { slug: params.slug, isActive: true },
      include: { category: { select: { name: true, slug: true } } },
    }),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="text-xs text-slate-500 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-brand-brass">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-brand-brass">Products</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">{product.name}</span>
        </nav>

        <ProductDetailClient
          product={{
            id: product.id,
            name: product.name,
            slug: product.slug,
            shortDescription: product.shortDescription,
            fullDescription: product.fullDescription,
            images: Array.isArray(product.images) ? (product.images as string[]) : [],
            specifications: Array.isArray(product.specifications)
              ? (product.specifications as { label: string; value: string }[])
              : [],
            applications: Array.isArray(product.applications)
              ? (product.applications as string[])
              : [],
            hsnCode: product.hsnCode,
            category: product.category,
          }}
          whatsappNumber={setting.whatsapp}
        />
      </div>
    </div>
  );
}
