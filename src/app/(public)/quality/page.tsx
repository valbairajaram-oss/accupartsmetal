import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Quality Assurance | Accuparts Metal Industries',
  description: 'Strict quality control, RoHS compliance, and precision metrology at Accuparts Metal Industries.',
};

export default function QualityPage() {
  const checks = [
    'Spectrometer Raw Material Grade Verification',
    'Go / No-Go Thread Ring & Plug Gauge Testing',
    'Digital Micrometer & Profile Projector Inspection',
    'Plating Thickness & Salt Spray Corrosion Testing',
    'RoHS & REACH Compliant Surface Finishes',
    'Batch Traceability & Inspection Reports',
  ];

  return (
    <div className="bg-white py-14">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
            Quality Assurance
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
            Zero-Defect Precision Standards
          </h1>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Quality is built into every stage of production at Accuparts Metal Industries,
            ensuring consistent dimensional accuracy and reliable performance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {checks.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-slate-50 rounded-2xl border border-slate-200 p-5">
              <ShieldCheck className="w-6 h-6 text-brand-brass shrink-0 mt-0.5" />
              <span className="font-semibold text-slate-800 text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
