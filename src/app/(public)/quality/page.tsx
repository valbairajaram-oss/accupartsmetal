import React from 'react';
import { ShieldCheck, Gauge } from 'lucide-react';

export const metadata = {
  title: 'Quality Assurance | Accuparts Metal Industries',
  description:
    'Committed to Quality — Rigorous Material Testings, Precision Manufacturing, Final Product Inspection, and Metrology Instruments at Accuparts Metal Industries.',
};

export default function QualityPage() {
  const pillars = [
    {
      title: 'Rigorous Material Testings',
      desc: 'Certified free-cutting brass rods verified through spectrometer chemical analysis before machining begins.',
    },
    {
      title: 'Precision Manufacturing',
      desc: 'In-process statistical quality control across CNC turning centers and multi-spindle automats.',
    },
    {
      title: 'Final Product Inspection',
      desc: '100% dimensional, thread gauge, and RoHS electroplating inspection prior to export packaging.',
    },
  ];

  const instruments = [
    { name: 'Vernier Caliper', desc: 'Accurate outer, inner, and depth dimensional verification.' },
    { name: 'Digital Vernier Caliper', desc: 'High-resolution digital measurement up to 0.01 mm.' },
    { name: 'Micro Meter', desc: 'Precision shaft, diameter, and wall-thickness inspection.' },
    { name: 'Thread Gauge', desc: 'Go / No-Go Ring & Plug gauges for ISO, BSP, NPT & UNC threads.' },
    { name: 'Precision Pin & Bore Gauge', desc: 'Tight-tolerance hole and concentricity verification.' },
  ];

  return (
    <div className="bg-white">
      <section className="py-14 max-w-7xl mx-auto px-4">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
            Committed to Quality
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
            Zero-Defect Precision Standards
          </h1>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Quality is built into every stage of production at Accuparts Metal Industries,
            ensuring consistent dimensional accuracy and reliable performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item) => (
            <div key={item.title} className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
              <ShieldCheck className="w-8 h-8 text-brand-brass mb-3" />
              <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
              Quality Lab & Metrology
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Testing & Measuring Instruments
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {instruments.map((inst) => (
              <div key={inst.name} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-start gap-3">
                <Gauge className="w-6 h-6 text-brand-brass shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{inst.name}</h3>
                  <p className="text-xs text-slate-600 mt-1">{inst.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
