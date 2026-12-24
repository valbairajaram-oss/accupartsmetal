import React from 'react';
import Link from 'next/link';
import { ArrowRight, Award, CheckCircle2, Factory, ShieldCheck, Globe2, FileDown } from 'lucide-react';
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

  const counters = [
    { icon: '/assets/img/12.svg', value: '200 +', label: 'Products Manufacture' },
    { icon: '/assets/img/13.svg', value: '15 +', label: 'Global Reach' },
    { icon: '/assets/img/14.svg', value: '10 +', label: 'Advanced Machinery' },
    { icon: '/assets/img/15.svg', value: '100 %', label: 'Quality Assured' },
  ];

  const strengths = [
    {
      icon: '/assets/img/icons/service-icon-1.svg',
      title: 'Quality You Can Trust',
      desc: 'At Accuparts Metal Industries, quality is at the core of everything we do. Our rigorous quality control processes ensure that every brass component meets international standards.',
      href: '/quality',
    },
    {
      icon: '/assets/img/icons/service-icon-2.svg',
      title: 'Industries We Serve',
      desc: 'Serving Automotive, Electrical Switchgear, Plumbing, Pneumatic, Hydraulic, and Electronics sectors with precision-engineered brass solutions.',
      href: '/industries-we-serve',
    },
    {
      icon: '/assets/img/icons/service-icon-3.svg',
      title: 'State-of-the-Art Infrastructure',
      desc: 'Equipped with advanced CNC turning centers, multi-spindle automats, and precision metrology labs for consistent high-volume output.',
      href: '/our-process',
    },
  ];

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/assets/img/slider/1. Brass Precision components.webp"
            alt="Precision Brass Components"
            width={1200}
            height={675}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/60" />

        <div className="relative max-w-7xl mx-auto px-4 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-4 py-1.5 text-xs font-semibold text-emerald-300">
              <Award className="w-4 h-4" />
              <span>ISO Compliant Manufacturer • Jamnagar, Gujarat</span>
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              Precision-Crafted{' '}
              <span className="text-brand-brass-light">Brass Components</span> for Global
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
              <a
                href="/pdf/ACCUPARTS%20METAL%20INDUSTRIES-CATALOGUE_compressed.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="ACCUPARTS METAL INDUSTRIES-CATALOGUE.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-emerald-400/50 text-white font-semibold px-5 py-3.5 transition-all"
              >
                <FileDown className="w-4 h-4 text-emerald-400" />
                <span>Get Catalogue</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroSlider />
          </div>
        </div>
      </section>

      {/* Key Highlights (Sequential h2 after h1) */}
      <section className="bg-slate-50 border-b border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="p-3 rounded-xl bg-emerald-50 text-brand-brass">
              <Factory className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">CNC & Automat Precision</h2>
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
              <h2 className="text-base font-bold text-slate-900">100% Quality Tested</h2>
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
              <h2 className="text-base font-bold text-slate-900">Custom Export Solutions</h2>
              <p className="text-sm text-slate-600 mt-1">
                Manufactured to custom drawings, samples, and international standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Welcome To Accuparts Metal Industries (18+ Years Experience) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
            <img
              src="/assets/img/home/about3-1.jpg"
              alt="Welcome To Accuparts Metal Industries"
              width={800}
              height={600}
              loading="lazy"
              className="w-full h-96 object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-slate-900/95 text-white px-5 py-3.5 rounded-xl border border-emerald-500/40 shadow-lg">
              <div className="text-2xl font-bold text-emerald-400">18 +</div>
              <div className="text-xs text-slate-200 font-medium">
                Years Experience in Brass Manufacturing
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
              Welcome To {setting.companyName}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Precision in Every Detail
            </h2>
            <p className="text-slate-600 leading-relaxed">
              {setting.companyName}, located in Jamnagar, Gujarat, is a rising leader in
              precision brass component manufacturing. We specialize in delivering
              top-quality brass components designed to meet exact engineering
              specifications for global industries.
            </p>
            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <CheckCircle2 className="w-5 h-5 text-brand-brass shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Tailored Brass Components
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Tailored brass components to meet your exact specifications, CAD drawings, and samples.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <CheckCircle2 className="w-5 h-5 text-brand-brass shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Strict Quality Control
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Delivering top-tier quality with strict quality control standards across every batch.
                  </p>
                </div>
              </div>
            </div>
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

      {/* 3. Counter / Stats Section (200+ Products Manufacture, 15+ Global Reach, etc.) */}
      <section className="py-14 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {counters.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center text-center bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-sm"
            >
              <div className="w-14 h-14 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-4 p-2.5">
                <img
                  src={item.icon}
                  alt={item.label}
                  width={40}
                  height={40}
                  loading="lazy"
                  className="w-9 h-9 object-contain"
                />
              </div>
              <div className="text-3xl font-bold text-emerald-400">{item.value}</div>
              <h2 className="text-sm font-semibold text-slate-200 mt-1">{item.label}</h2>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Our Strengths Section */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
              Our Strengths
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
              Precision. Versatility. Excellence
            </h2>
            <p className="text-slate-600 mt-2">
              Empowering Industries with Quality-Driven Brass Solutions and Innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {strengths.map((s) => (
              <div
                key={s.title}
                className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md hover:border-emerald-500/40 transition-all flex flex-col"
              >
                <div className="w-14 h-14 rounded-xl bg-emerald-50 flex items-center justify-center mb-5 p-3">
                  <img
                    src={s.icon}
                    alt={s.title}
                    width={40}
                    height={40}
                    loading="lazy"
                    className="w-9 h-9 object-contain"
                  />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">
                  {s.desc}
                </p>
                <Link
                  href={s.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-brass hover:text-brand-brass-dark mt-5"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Products (Dynamic Grid) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
                Redefining Quality • Our Products
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
                High Performance Brass Products For Various Industries
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-brass hover:text-brand-brass-dark shrink-0"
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

      {/* Industries CTA Section */}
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
