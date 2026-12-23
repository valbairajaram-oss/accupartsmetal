import React from 'react';

export const metadata = {
  title: 'Industries We Serve | Accuparts Metal Industries',
  description: 'Precision brass components for Electrical, Automotive, Plumbing, Pneumatic, and Electronics industries.',
};

export default function IndustriesPage() {
  const industries = [
    { name: 'Electrical & Switchgear', desc: 'Terminals, neutral links, earth bars, cable gland components, and meter parts.' },
    { name: 'Automotive & EV', desc: 'Precision turned connectors, sensor housings, fuel fittings, and battery terminals.' },
    { name: 'Plumbing & Sanitary', desc: 'PPR/CPVC/UPVC brass inserts, pipe fittings, valves, and compression sleeves.' },
    { name: 'Pneumatic & Hydraulic', desc: 'High-pressure hose barbs, tube inserts, adapters, and manifold fittings.' },
    { name: 'Plastic & Injection Molding', desc: 'Ultrasonic, heat-set, and molded-in knurled brass threaded inserts.' },
    { name: 'Electronics & Telecom', desc: 'Hexagonal brass PCB standoffs, spacers, and RF connector bodies.' },
  ];

  return (
    <div className="bg-slate-50 py-14 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
              Global Sectors
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
              Industries We Serve
            </h1>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Our precision brass components are engineered to meet the demanding
              specifications of diverse industrial applications worldwide.
            </p>
          </div>
          <img
            src="/images/industries.webp"
            alt="Industries We Serve"
            className="w-full h-64 object-cover rounded-2xl shadow-md border border-slate-200"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => (
            <div key={ind.name} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">{ind.name}</h3>
              <p className="text-sm text-slate-600 mt-2">{ind.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
