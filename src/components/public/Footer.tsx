import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppButton';
import type { SiteSettingPublic, NavCategory } from './Header';

export default function Footer({
  setting,
  categories,
}: {
  setting: SiteSettingPublic;
  categories: NavCategory[];
}) {
  const cleanWa = setting.whatsapp.replace(/[^0-9]/g, '');

  return (
    <footer className="bg-slate-950 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <img
            src="/assets/img/Accuparts_Metal_Industries.png"
            alt={setting.companyName}
            width={180}
            height={56}
            loading="lazy"
            className="h-14 w-auto object-contain mb-4 bg-white rounded-lg p-1.5"
          />
          <p className="text-sm text-slate-400 leading-relaxed">
            {setting.tagline}. Delivering ISO-compliant precision brass components
            from Jamnagar, Gujarat to global industries.
          </p>
        </div>

        {/* Quick Links (Same Links) */}
        <div>
          <h2 className="text-white font-bold text-base mb-4">Quick Links</h2>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link></li>
            <li><Link href="/about-us" className="hover:text-emerald-400 transition-colors">About Us</Link></li>
            <li><Link href="/products" className="hover:text-emerald-400 transition-colors">Products</Link></li>
            <li><Link href="/our-process" className="hover:text-emerald-400 transition-colors">Our Process</Link></li>
            <li><Link href="/quality" className="hover:text-emerald-400 transition-colors">Quality Assurance</Link></li>
            <li><Link href="/industries-we-serve" className="hover:text-emerald-400 transition-colors">Industries We Serve</Link></li>
            <li><Link href="/blogs" className="hover:text-emerald-400 transition-colors">Blogs</Link></li>
            <li><Link href="/contact-us" className="hover:text-emerald-400 transition-colors">Contact Us</Link></li>
            <li>
              <a
                href="/pdf/ACCUPARTS%20METAL%20INDUSTRIES-CATALOGUE_compressed.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors"
              >
                Get Catalogue (PDF)
              </a>
            </li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h2 className="text-white font-bold text-base mb-4">Our Products</h2>
          <ul className="space-y-2.5 text-sm">
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/specification/${cat.slug}`}
                  className="hover:text-emerald-400 transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-white font-bold text-base mb-4">Contact Us</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
              <a
                href={setting.mapUrl || 'https://maps.app.goo.gl/GQhxWW1zuzqWp1gu6'}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors"
              >
                {setting.address}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <a href={`tel:${setting.phone.replace(/\s+/g, '')}`} className="hover:text-emerald-400 block">
                  {setting.phone}
                </a>
                {setting.secondaryPhone && (
                  <a href={`tel:${setting.secondaryPhone.replace(/\s+/g, '')}`} className="hover:text-emerald-400 block">
                    {setting.secondaryPhone}
                  </a>
                )}
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <a href={`mailto:${setting.email}`} className="hover:text-emerald-400">
                {setting.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {setting.companyName}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>
              Powered by{' '}
              <a
                href="https://www.navjivaninfotech.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline font-medium"
              >
                Navjivan Infotech
              </a>
            </span>
            <span className="text-slate-600">|</span>
            <Link href="/admin/login" className="hover:text-emerald-400 transition-colors">
              Admin Login
            </Link>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${cleanWa}?text=${encodeURIComponent('Hello Accuparts Metal Industries, I have an inquiry.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-xl hover:scale-105 transition-all"
      >
        <WhatsAppIcon className="w-8 h-8" />
      </a>
    </footer>
  );
}
