import React from 'react';
import Link from 'next/link';
import { ArrowRight, Award, CheckCircle2, Factory, ShieldCheck, Globe2 } from 'lucide-react';
import prisma from '@/lib/prisma';
import { getPublicShellData } from '@/lib/publicData';
import ProductCard, { ProductCardData } from '@/components/public/ProductCard';
import WhatsAppButton from '@/components/public/WhatsAppButton';
import HeroSlider from '@/components/public/HeroSlider';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { setting } = await getPublicShellData();

  let products: ProductCardData[] = [];
  try {
    const dbProducts = await prisma.product.findMany({
      where: { isActive: true },
      include: { category: { select: { name: true, slug: true } } },
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
      take: 8,
    });
    products = dbProducts.map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      shortDescription: p.shortDescription,
      images: Array.isArray(p.images) ? (p.images as string[]) : [],
      category: p.category,
    }));
  } catch {
    products = [];
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="/assets/img/slider/1. Brass Precision components.webp"
            alt="Precision Brass Components"
            width={1200}
            height={675}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/50" />

        <div className="relative max-w-7xl mx-auto px-4 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-4 py-1.5 text-xs font-semibold text-emerald-300">
              <Award className="w-4 h-4" />
              <span>ISO Compliant Manufacturer • Jamnagar, Gujarat</span>
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              Precision-Crafted{' '}
              <span className="text-brand-brass">Brass Components</span> for Global
              Industries
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {setting.companyName} specializes in high-precision CNC & automats turned
              brass connectors, nuts, inserts, fasteners, and electrical components
              built to DIN, BS, and ASTM standards.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-brass hover:bg-brand-brass-dark text-white font-semibold px-6 py-3.5 shadow-lg transition-all"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <WhatsAppButton
                whatsappNumber={setting.whatsapp}
                className="rounded-xl px-6 py-3.5"
              />
              <Link
                href="/request-quote"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-600 hover:border-emerald-400 text-white font-semibold px-6 py-3.5 transition-colors"
              >
                <span>Request Quote</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroSlider />
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="bg-slate-50 border-b border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="p-3 rounded-xl bg-emerald-50 text-brand-brass">
              <Factory className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">CNC & Automat Precision</h3>
              <p className="text-sm text-slate-600 mt-1">
                Tight +/- 0.02 mm tolerances with high-speed multi-spindle machining.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="p-3 rounded-xl bg-emerald-50 text-brand-brass">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">100% Quality Tested</h3>
              <p className="text-sm text-slate-600 mt-1">
                Strict material grade verification and RoHS compliant plating finishes.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="p-3 rounded-xl bg-emerald-50 text-brand-brass">
              <Globe2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Custom Export Solutions</h3>
              <p className="text-sm text-slate-600 mt-1">
                Manufactured to custom drawings, samples, and international standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Products Grid */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
                Our Product Range
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
                Precision Brass Components
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-brass hover:text-brand-brass-dark"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={setting.whatsapp}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 lg:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200">
            <img
              src="/assets/img/home/about3-1.jpg"
              alt="About Accuparts Metal Industries"
              width={800}
              height={600}
              loading="lazy"
              className="w-full h-96 object-cover"
            />
          </div>
          <div className="space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
              About Accuparts Metal Industries
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Engineering Excellence from Jamnagar, India
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Located in the brass hub of Jamnagar, Gujarat, {setting.companyName}{' '}
              delivers precision turned brass components, electrical parts, fasteners,
              inserts, and custom OEM assemblies to automotive, electrical, plumbing,
              and industrial sectors worldwide.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-brass shrink-0" />
                <span>Free Cutting Brass IS 319, CZ121, DZR & Lead-Free Grades</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-brass shrink-0" />
                <span>Natural, Nickel, Tin, Chrome & Silver Electroplating</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-brass shrink-0" />
                <span>On-time Bulk & Custom Batch Delivery Worldwide</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-brand-brass text-white font-semibold px-6 py-3 transition-colors"
              >
                <span>Read More About Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Industries We Serve
            </span>
            <h2 className="text-3xl font-bold">
              Trusted Across Automotive, Electrical & Plumbing Sectors
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              From precision brass inserts for injection molding to heavy-duty
              compressor fittings and switchgear terminals, our components power
              critical applications globally.
            </p>
            <Link
              href="/industries-we-serve"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
            >
              <span>Explore Industries</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-700">
            <img
              src="/images/industries.webp"
              alt="Industries We Serve"
              width={800}
              height={500}
              loading="lazy"
              className="w-full h-72 object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
