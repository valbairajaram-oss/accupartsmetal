'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  Settings,
  MessageSquare,
  FileText,
  Users,
  BookOpen,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import toast from 'react-hot-toast';

const navItems = [
  { href: '/accadmin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/accadmin/products', label: 'Products & Categories', icon: Package },
  { href: '/accadmin/blogs', label: 'Blogs', icon: BookOpen },
  { href: '/accadmin/inquiries', label: 'Inquiries', icon: MessageSquare },
  { href: '/accadmin/billing', label: 'GST Billing & PDF Bill', icon: FileText },
  { href: '/accadmin/billing/parties', label: 'Parties / Customers', icon: Users },
  { href: '/accadmin/settings', label: 'Site Settings', icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/accadmin/login') {
    return <>{children}</>;
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    toast.success('Logged out');
    router.push('/accadmin/login');
  }

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Sidebar */}
      <aside className="no-print w-64 bg-slate-950 text-slate-300 flex flex-col shrink-0">
        <div className="p-5 border-b border-slate-800">
          <span className="text-base font-bold text-white block">
            Accuparts Admin
          </span>
          <span className="text-[11px] text-emerald-400">CMS & Billing ERP</span>
        </div>

        <nav className="flex-1 p-3 space-y-1 text-sm">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium transition-colors ${
                  active
                    ? 'bg-brand-brass text-white'
                    : 'hover:bg-slate-900 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800 space-y-1 text-sm">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3.5 py-2 rounded-xl hover:bg-slate-900 text-slate-300"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Live Site</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl hover:bg-red-950/60 text-red-400"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">{children}</main>
    </div>
  );
}
