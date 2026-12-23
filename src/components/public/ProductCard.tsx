'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, PhoneCall } from 'lucide-react';
import WhatsAppButton from './WhatsAppButton';
import InquiryModal from './InquiryModal';

export interface ProductCardData {
  id: number;
  name: string;
  slug: string;
  shortDescription: string;
  images: string[];
  category?: { name: string; slug: string };
}

export default function ProductCard({
  product,
  whatsappNumber = '919725470062',
}: {
  product: ProductCardData;
  whatsappNumber?: string;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const mainImage =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images[0]
      : '/assets/img/category/thumb_IMAGE 2.webp';

  return (
    <>
      <div className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300">
        <Link
          href={`/specification/${product.slug}`}
          className="relative aspect-[4/3] bg-slate-100 overflow-hidden block"
        >
          <img
            src={mainImage}
            alt={product.name}
            width={600}
            height={450}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.category && (
            <span className="absolute top-3 left-3 rounded-full bg-slate-900/90 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-white">
              {product.category.name}
            </span>
          )}
        </Link>

        <div className="flex flex-col flex-1 p-5">
          <Link href={`/specification/${product.slug}`}>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-brass transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="mt-2 text-sm text-slate-600 line-clamp-2 flex-1">
            {product.shortDescription}
          </p>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2">
            <div className="grid grid-cols-2 gap-2">
              <WhatsAppButton
                whatsappNumber={whatsappNumber}
                productName={product.name}
                productSlug={product.slug}
                compact
              />
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 hover:bg-brand-brass text-white text-xs font-semibold px-3 py-2 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Contact</span>
              </button>
            </div>
            <Link
              href={`/specification/${product.slug}`}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-brand-brass py-1.5 transition-colors"
            >
              <span>View Specifications</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <InquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productId={product.id}
        productName={product.name}
      />
    </>
  );
}
