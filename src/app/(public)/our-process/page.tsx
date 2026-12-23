import React from 'react';

export const metadata = {
  title: 'Our Process | Accuparts Metal Industries',
  description: 'From raw material inspection to CNC machining, plating, and final dispatch at Accuparts Metal Industries.',
};

const steps = [
  { step: '01', title: 'Raw Material Verification', desc: 'Certified free-cutting brass rods (IS 319 / CZ121) tested for chemical composition.' },
  { step: '02', title: 'CNC & Automat Turning', desc: 'High-precision multi-spindle and CNC machining for tight dimensional tolerances.' },
  { step: '03', title: 'Secondary Operations', desc: 'Precision threading, diamond/straight knurling, drilling, and slotting.' },
  { step: '04', title: 'Surface Finishing & Plating', desc: 'Natural, Nickel, Tin, Chrome, or Silver electroplating as per RoHS norms.' },
  { step: '05', title: 'Quality Inspection', desc: '100% dimensional, thread gauge, and visual inspection before packing.' },
  { step: '06', title: 'Export Packaging & Dispatch', desc: 'Moisture-proof corrugated & palletized packaging for safe global delivery.' },
];

export default function OurProcessPage() {
  return (
    <div className="bg-slate-50 py-14 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
            Manufacturing Workflow
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
            Our Process
          </h1>
          <p className="mt-3 text-slate-600">
            Every component undergoes a disciplined 6-stage manufacturing and quality process.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.step} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <span className="inline-block text-2xl font-bold text-brand-brass mb-3">
                {s.step}
              </span>
              <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
