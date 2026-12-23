import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { getPublicShellData } from '@/lib/publicData';
import ProductCard, { ProductCardData } from '@/components/public/ProductCard';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Products | Accuparts Metal Industries',
  description:
    'Explore our full range of precision brass turned connectors, brass nuts, electric brass components, brass inserts, fasteners, tube inserts, and stand offs.',
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string; search?: string };
}) {
  const { setting, categories } = await getPublicShellData();
  const activeCat = searchParams.category || '';
  const search = searchParams.search || '';

  const dbProducts = await prisma.product.findMany({
    where: {
      isActive: true,
      ...(activeCat ? { category: { slug: activeCat } } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search } },
              { shortDescription: { contains: search } },
            ],
          }
        : {}),
    },
    include: { category: { select: { name: true, slug: true } } },
    orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
  });

  const products: ProductCardData[] = dbProducts.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    shortDescription: p.shortDescription,
    images: Array.isArray(p.images) ? (p.images as string[]) : [],
    category: p.category,
  }));

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
            Product Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
            Brass Components & Precision Parts
          </h1>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <Link
            href="/products"
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              !activeCat
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-brand-brass'
            }`}
          >
            All Products
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                activeCat === cat.slug
                  ? 'bg-brand-brass text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-brand-brass'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
            No products found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={setting.whatsapp}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
