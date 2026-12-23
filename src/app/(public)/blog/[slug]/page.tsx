import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import prisma from '@/lib/prisma';
import { getPublicShellData } from '@/lib/publicData';
import WhatsAppButton from '@/components/public/WhatsAppButton';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const blog = await prisma.blog.findFirst({
    where: { slug: params.slug, isPublished: true },
  });
  if (!blog) {
    return { title: 'Blog Not Found | Accuparts Metal Industries' };
  }
  return {
    title: blog.seoTitle || `${blog.title} | Accuparts Metal Industries`,
    description: blog.seoDescription || blog.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [{ setting }, blog] = await Promise.all([
    getPublicShellData(),
    prisma.blog.findFirst({
      where: { slug: params.slug, isPublished: true },
    }),
  ]);

  if (!blog) {
    notFound();
  }

  return (
    <div className="bg-slate-50 py-12 min-h-screen">
      <article className="max-w-4xl mx-auto px-4">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-brass hover:text-brand-brass-dark mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Blogs</span>
        </Link>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          {blog.imageUrl && (
            <div className="aspect-[16/9] bg-slate-100">
              <img
                src={blog.imageUrl}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-brand-brass" />
                {new Date(blog.publishedAt).toLocaleDateString('en-IN')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-brand-brass" />
                {blog.author}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 leading-tight">
              {blog.title}
            </h1>

            <div className="space-y-4 text-slate-700 leading-relaxed whitespace-pre-line">
              {blog.content}
            </div>

            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">
                  Need Custom Brass Components?
                </h3>
                <p className="text-xs text-slate-500">
                  Connect with our engineering team on WhatsApp or request a quote.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <WhatsAppButton whatsappNumber={setting.whatsapp} />
                <Link
                  href="/request-quote"
                  className="rounded-lg bg-slate-900 hover:bg-brand-brass text-white text-sm font-semibold px-4 py-2.5 transition-colors"
                >
                  Request Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
