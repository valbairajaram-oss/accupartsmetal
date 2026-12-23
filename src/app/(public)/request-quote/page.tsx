import React from 'react';
import { ShieldCheck, ThumbsUp, RefreshCw } from 'lucide-react';
import { getPublicShellData } from '@/lib/publicData';
import ContactFormClient from '@/components/public/ContactFormClient';
import WhatsAppButton from '@/components/public/WhatsAppButton';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Request Quote | Accuparts Metal Industries',
  description:
    'Request a custom quotation for precision brass components from Accuparts Metal Industries.',
};

export default async function RequestQuotePage({
  searchParams,
}: {
  searchParams: { product?: string };
}) {
  const { setting } = await getPublicShellData();

  const highlights = [
    {
      icon: ShieldCheck,
      title: 'Our Quality',
      desc: 'ISO compliant inspection and certified brass material grades on every order.',
    },
    {
      icon: ThumbsUp,
      title: 'Customer Satisfaction',
      desc: 'Custom OEM manufacturing tailored to your drawings, tolerances, and schedules.',
    },
    {
      icon: RefreshCw,
      title: 'Continuous Improvement',
      desc: 'Upgrading CNC turning & metrology processes for faster turnaround and precision.',
    },
  ];

  return (
    <div className="bg-slate-50 py-14 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
            Request a Quote
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
            Your Inquiries Are Important — Let’s Discuss
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.title}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex items-start gap-4"
                >
                  <div className="p-3 rounded-xl bg-emerald-50 text-brand-brass shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-bold text-slate-900 text-base">{h.title}</h2>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              );
            })}

            <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-3">
              <h2 className="font-bold text-base">Prefer Instant Chat?</h2>
              <p className="text-xs text-slate-300">
                Share your product drawing or requirement directly on WhatsApp.
              </p>
              <WhatsAppButton
                whatsappNumber={setting.whatsapp}
                className="w-full py-3 rounded-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-1">
              Send Us Message
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              Share size, quantity, material, or custom drawing details for a fast quote.
            </p>
            <ContactFormClient defaultProduct={searchParams.product || ''} />
          </div>
        </div>
      </div>
    </div>
  );
}
