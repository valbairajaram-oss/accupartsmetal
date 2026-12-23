import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { getPublicShellData } from '@/lib/publicData';
import ContactFormClient from '@/components/public/ContactFormClient';
import WhatsAppButton from '@/components/public/WhatsAppButton';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Contact Us | Accuparts Metal Industries',
  description:
    'Contact Accuparts Metal Industries in Jamnagar, Gujarat for precision brass components, custom OEM quotes, and bulk export inquiries.',
};

export default async function ContactUsPage({
  searchParams,
}: {
  searchParams: { product?: string };
}) {
  const { setting } = await getPublicShellData();

  return (
    <div className="bg-slate-50 py-14 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
            Contact Us
          </h1>
        </div>

        {/* 3 Info Cards: Visit our office, Email Us, Call Us */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex items-start gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 text-brand-brass">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-base">Visit Our Office</h2>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{setting.address}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex items-start gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 text-brand-brass">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-base">Email Us</h2>
              <a href={`mailto:${setting.email}`} className="text-sm text-brand-brass font-medium mt-1 block">
                {setting.email}
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex items-start gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 text-brand-brass">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-base">Call Us</h2>
              <p className="text-sm text-slate-700 font-medium mt-1">{setting.phone}</p>
              {setting.secondaryPhone && (
                <p className="text-sm text-slate-700 font-medium">{setting.secondaryPhone}</p>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6 bg-slate-900 text-white rounded-2xl p-8">
            <h2 className="text-xl font-bold">{setting.companyName}</h2>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{setting.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <div>{setting.phone}</div>
                  {setting.secondaryPhone && <div>{setting.secondaryPhone}</div>}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>{setting.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>{setting.businessHours}</span>
              </div>
            </div>

            <div className="pt-4">
              <WhatsAppButton
                whatsappNumber={setting.whatsapp}
                className="w-full py-3 rounded-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">
              Send Us Message
            </h2>
            <p className="text-xs text-slate-500 mt-1 mb-5">
              Your inquiries are important—let’s discuss
            </p>
            <ContactFormClient defaultProduct={searchParams.product || ''} />
          </div>
        </div>
      </div>
    </div>
  );
}
