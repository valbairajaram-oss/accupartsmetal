import type { MetadataRoute } from 'next';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://accupartsmetal.com';

  const staticRoutes = [
    '',
    '/about-us',
    '/our-process',
    '/products',
    '/quality',
    '/industries-we-serve',
    '/contact-us',
    '/request-quote',
    '/blogs',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    priority: route === '' ? 1.0 : 0.8,
  }));

  let productRoutes: MetadataRoute.Sitemap = [];
  let blogRoutes: MetadataRoute.Sitemap = [];

  try {
    const [products, blogs] = await Promise.all([
      prisma.product.findMany({
        where: { isActive: true },
        select: { slug: true, updatedAt: true },
      }),
      prisma.blog.findMany({
        where: { isPublished: true },
        select: { slug: true, updatedAt: true },
      }),
    ]);

    productRoutes = products.map((p) => ({
      url: `${baseUrl}/specification/${p.slug}`,
      lastModified: p.updatedAt,
      priority: 0.7,
    }));

    blogRoutes = blogs.map((b) => ({
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified: b.updatedAt,
      priority: 0.7,
    }));
  } catch {
    // Fallback if DB unreachable during static build
  }

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
