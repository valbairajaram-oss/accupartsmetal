import type { Metadata } from 'next';
import { Exo_2, Space_Grotesk } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import prisma from '@/lib/prisma';
import './globals.css';

const exo2 = Exo_2({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-exo2',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    const setting = await prisma.siteSetting.findFirst();
    if (setting) {
      return {
        title: setting.seoTitle,
        description: setting.seoDescription,
        keywords: setting.seoKeywords || undefined,
        icons: {
          icon: setting.faviconUrl || '/assets/img/favicon.png',
        },
      };
    }
  } catch {
    // Fallback if DB is not seeded yet
  }
  return {
    title: 'Accuparts Metal Industries | Precision Brass Components Manufacturer',
    description:
      'Leading manufacturer and supplier of precision-crafted brass turned components, brass nuts, inserts, fasteners, and electrical parts in Jamnagar, Gujarat, India.',
    icons: { icon: '/assets/img/favicon.png' },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${exo2.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-slate-800 antialiased">
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}
