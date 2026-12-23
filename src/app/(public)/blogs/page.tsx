import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Blogs | Accuparts Metal Industries',
  description:
    'Read industry insights, technical guides, and updates on precision brass turned parts, fasteners, and custom brass manufacturing.',
};

export default async function BlogsPage() {
  const blogs = await prisma.blog.findMany({
    where: { isPublished: true },
    orderBy: { publishedAt: 'desc' },
  });

  return (
    <div className="bg-slate-50 py-14 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-brass">
            Knowledge & Insights
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
            Our Blogs
          </h1>
          <p className="mt-3 text-slate-600">
            Technical insights and manufacturing updates from Accuparts Metal Industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
            >
              <Link href={`/blog/${blog.slug}`} className="block aspect-[16/9] bg-slate-100 overflow-hidden">
                <img
                  src={blog.imageUrl || '/assets/img/home/about3-1.jpg'}
                  alt={blog.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <Calendar className="w-3.5 h-3.5 text-brand-brass" />
                  <span>{new Date(blog.publishedAt).toLocaleDateString('en-IN')}</span>
                </div>
                <Link href={`/blog/${blog.slug}`}>
                  <h2 className="text-xl font-bold text-slate-900 hover:text-brand-brass transition-colors">
                    {blog.title}
                  </h2>
                </Link>
                <p className="mt-2.5 text-sm text-slate-600 line-clamp-3 flex-1">
                  {blog.excerpt}
                </p>
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-brass hover:text-brand-brass-dark"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
