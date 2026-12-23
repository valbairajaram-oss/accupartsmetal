'use client';

import React, { useState } from 'react';
import { PhoneCall, CheckCircle2 } from 'lucide-react';
import WhatsAppButton from '@/components/public/WhatsAppButton';
import InquiryModal from '@/components/public/InquiryModal';

interface SpecItem {
  label: string;
  value: string;
}

export default function ProductDetailClient({
  product,
  whatsappNumber,
}: {
  product: {
    id: number;
    name: string;
    slug: string;
    shortDescription: string;
    fullDescription: string;
    images: string[];
    specifications: SpecItem[];
    applications: string[];
    hsnCode?: string | null;
    category: { name: string; slug: string };
  };
  whatsappNumber: string;
}) {
  const [activeImage, setActiveImage] = useState(
    product.images[0] || '/assets/img/category/thumb_IMAGE 2.webp'
  );
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Image Gallery */}
        <div className="lg:col-span-5 space-y-4">
          <div className="aspect-square rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === img
                      ? 'border-brand-brass shadow-md'
                      : 'border-slate-200 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info & CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="inline-block rounded-full bg-emerald-100 text-brand-brass-dark text-xs font-bold px-3 py-1">
              {product.category.name}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3">
              {product.name}
            </h1>
            <p className="mt-3 text-slate-600 leading-relaxed">
              {product.fullDescription}
            </p>
          </div>

          {/* Primary Action Buttons: WhatsApp + Contact */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <WhatsAppButton
              whatsappNumber={whatsappNumber}
              productName={product.name}
              productSlug={product.slug}
              className="px-6 py-3 rounded-xl"
            />
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-brand-brass text-white font-semibold px-6 py-3 text-sm transition-colors shadow-sm"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Contact / Request Quote</span>
            </button>
          </div>

          {/* Technical Specifications Table */}
          {product.specifications.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="bg-slate-900 px-5 py-3 text-white font-bold text-sm">
                Technical Specifications
              </div>
              <table className="w-full text-sm">
                <tbody>
                  {product.specifications.map((spec, idx) => (
                    <tr
                      key={idx}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}
                    >
                      <td className="px-5 py-3 font-semibold text-slate-700 w-1/3 border-b border-slate-100">
                        {spec.label}
                      </td>
                      <td className="px-5 py-3 text-slate-600 border-b border-slate-100">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                  {product.hsnCode && (
                    <tr className="bg-slate-50">
                      <td className="px-5 py-3 font-semibold text-slate-700">HSN Code</td>
                      <td className="px-5 py-3 text-slate-600">{product.hsnCode}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Applications */}
          {product.applications.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h3 className="font-bold text-slate-900 text-sm mb-3">
                Key Applications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.applications.map((app, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-brand-brass shrink-0" />
                    <span>{app}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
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
