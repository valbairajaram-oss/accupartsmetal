import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, Target, Eye } from 'lucide-react';
import { getPublicShellData } from '@/lib/publicData';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'About Us | Accuparts Metal Industries',
  description:
    'Learn about Accuparts Metal Industries — Who We Are, Mission, Vision, and Excellence in Brass Manufacturing in Jamnagar, Gujarat, India.',
};

export default async function AboutUsPage() {
  const { setting } = await getPublicShellData();

  const pillars = [
    {
      title: 'Expertise in Precision',
      desc: 'Over 18+ years of specialized experience in CNC and multi-spindle brass component turning.',
    },
    {
      title: 'Customized Solutions',
      desc: 'Tailored manufacturing strictly as per customer 2D/3D drawings, samples, and thread specs.',
    },
    {
      title: 'Stringent Quality Control',
      desc: 'Multi-stage dimensional, thread gauge, and RoHS plating checks on every batch.',
    },
    {
      title: 'State-of-the-Art Technology',
      desc: 'Advanced CNC turning centers, sliding head machines, and precision inspection gauges.',
    },
    {
      title: 'Global Reach',
      desc: 'Exporting precision brass components across 15+ countries with export-grade packaging.',
    },
    {
      title: 'On-Time Delivery',
      desc: 'Streamlined production planning ensuring reliable and punctual delivery schedules.',
    },
  ];

  return (
    <div className="bg-white">
      {/* Who We Are */}
      <section className="py-14 max-w-7xl mx-auto px-4 space-y-12">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
            Who We Are
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
            Precision and Innovation in Brass Manufacturing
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
            width={800}
            height={600}
            className="w-full h-96 object-cover rounded-2xl shadow-lg border border-slate-200"
          />
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">
              Engineering Excellence & Global Quality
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
      </section>

      {/* Mission & Vision */}
      <section className="py-14 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">Our Mission</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              To manufacture zero-defect, high-precision brass components using
              advanced machining technology and sustainable practices while delivering
              exceptional value and timely service to every global customer.
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Eye className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">Our Vision</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              To be recognized globally as a premier precision brass component partner
              known for engineering accuracy, continuous innovation, and uncompromising
              quality standards.
            </p>
          </div>
        </div>
      </section>

      {/* Excellence in Brass Manufacturing (6 Pillars) */}
      <section className="py-14 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
              Excellence in Brass Manufacturing
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mt-1">
              Delivering Precision and Reliability in Every Brass Component
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((p) => (
              <div key={p.title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
