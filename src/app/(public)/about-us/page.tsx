import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { getPublicShellData } from '@/lib/publicData';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'About Us | Accuparts Metal Industries',
  description:
    'Learn about Accuparts Metal Industries, a leading precision brass components manufacturer in Jamnagar, Gujarat, India.',
};

export default async function AboutUsPage() {
  const { setting } = await getPublicShellData();

  return (
    <div className="bg-white py-14">
      <div className="max-w-7xl mx-auto px-4 space-y-12">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
            About Us
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
            {setting.companyName}
          </h1>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Based in Jamnagar, Gujarat — the Brass City of India — {setting.companyName}{' '}
            is a trusted manufacturer and exporter of precision-crafted brass turned
            components, electrical parts, brass nuts, inserts, fasteners, and custom
            machined assemblies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <img
            src="/assets/img/home/about3-1.jpg"
            alt="Accuparts Metal Industries Manufacturing"
            className="w-full h-96 object-cover rounded-2xl shadow-lg border border-slate-200"
          />
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">
              Precision Engineering & Global Quality
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Equipped with modern CNC turning centers, multi-spindle automats, and
              strict quality inspection labs, we serve OEMs across automotive,
              electrical switchgear, plumbing, pneumatic, and electronics industries.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-brass shrink-0" />
                <span>Custom manufacturing as per DIN, BS, ASTM, and ISO standards</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-brass shrink-0" />
                <span>In-house threading, knurling, slotting, and plating support</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-brass shrink-0" />
                <span>Export-grade packaging and timely global dispatch</span>
              </li>
            </ul>
            <div className="pt-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-brass hover:bg-brand-brass-dark text-white font-semibold px-6 py-3 transition-colors"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
