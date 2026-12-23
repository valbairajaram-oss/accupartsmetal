'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, Clock, Menu, X, ChevronDown } from 'lucide-react';

export interface SiteSettingPublic {
  companyName: string;
  tagline: string;
  logoUrl: string;
  phone: string;
  secondaryPhone?: string | null;
  whatsapp: string;
  email: string;
  address: string;
  businessHours: string;
  mapUrl?: string | null;
  socialLinks?: { facebook?: string; instagram?: string; linkedin?: string } | null;
}

export interface NavCategory {
  id: number;
  name: string;
  slug: string;
}

export default function Header({
  setting,
  categories,
}: {
  setting: SiteSettingPublic;
  categories: NavCategory[];
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      {/* Top Info Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${setting.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{setting.phone}</span>
            </a>
            <a
              href={`mailto:${setting.email}`}
              className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>{setting.email}</span>
            </a>
          </div>
          <div className="hidden md:flex items-center gap-1.5 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            <span>{setting.businessHours}</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img
            src={setting.logoUrl || '/assets/img/logo.png'}
            alt={setting.companyName}
            width={180}
            height={48}
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav — Exact Same Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700">
          <Link href="/" className="hover:text-brand-brass transition-colors">
            Home
          </Link>
          <Link href="/about-us" className="hover:text-brand-brass transition-colors">
            About Us
          </Link>
          <div className="relative group">
            <Link
              href="/products"
              className="inline-flex items-center gap-1 hover:text-brand-brass transition-colors py-2"
            >
              <span>Products</span>
              <ChevronDown className="w-4 h-4" />
            </Link>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute left-0 top-full w-72 rounded-xl bg-white shadow-xl border border-slate-200 py-2">
              <Link
                href="/products"
                className="block px-4 py-2 text-xs font-bold text-brand-brass hover:bg-slate-50 border-b border-slate-100"
              >
                All Brass Products
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/specification/${cat.slug}`}
                  className="block px-4 py-2 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-brand-brass transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/our-process" className="hover:text-brand-brass transition-colors">
            Our Process
          </Link>
          <Link href="/quality" className="hover:text-brand-brass transition-colors">
            Quality
          </Link>
          <Link href="/industries-we-serve" className="hover:text-brand-brass transition-colors">
            Industries
          </Link>
          <Link href="/blogs" className="hover:text-brand-brass transition-colors">
            Blogs
          </Link>
          <Link href="/contact-us" className="hover:text-brand-brass transition-colors">
            Contact Us
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/request-quote"
            className="rounded-xl bg-brand-brass hover:bg-brand-brass-dark text-white text-sm font-semibold px-5 py-2.5 shadow-sm transition-colors"
          >
            Request Quote
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 text-sm font-semibold">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block py-1.5">
            Home
          </Link>
          <Link href="/about-us" onClick={() => setMobileOpen(false)} className="block py-1.5">
            About Us
          </Link>
          <Link href="/products" onClick={() => setMobileOpen(false)} className="block py-1.5 text-brand-brass">
            All Products
          </Link>
          <div className="pl-3 space-y-1.5 border-l-2 border-emerald-200">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/specification/${cat.slug}`}
                onClick={() => setMobileOpen(false)}
                className="block py-1 text-xs font-medium text-slate-600"
              >
                {cat.name}
              </Link>
            ))}
          </div>
          <Link href="/our-process" onClick={() => setMobileOpen(false)} className="block py-1.5">
            Our Process
          </Link>
          <Link href="/quality" onClick={() => setMobileOpen(false)} className="block py-1.5">
            Quality
          </Link>
          <Link href="/industries-we-serve" onClick={() => setMobileOpen(false)} className="block py-1.5">
            Industries We Serve
          </Link>
          <Link href="/contact-us" onClick={() => setMobileOpen(false)} className="block py-1.5">
            Contact Us
          </Link>
          <Link
            href="/request-quote"
            onClick={() => setMobileOpen(false)}
            className="block text-center rounded-xl bg-brand-brass text-white py-2.5 mt-2"
          >
            Request Quote
          </Link>
        </div>
      )}
    </header>
  );
}
