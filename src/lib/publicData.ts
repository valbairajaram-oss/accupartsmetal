import prisma from './prisma';
import type { SiteSettingPublic, NavCategory } from '@/components/public/Header';

export const FALLBACK_SETTING: SiteSettingPublic = {
  companyName: 'Accuparts Metal Industries',
  tagline: 'Precision-Crafted Brass Components Manufacturer & Exporter',
  logoUrl: '/assets/img/logo.png',
  phone: '+91 97254 70062',
  secondaryPhone: '+91 97254 91450',
  whatsapp: '919725470062',
  email: 'info@accupartsmetal.com',
  address:
    'Survey No 88, Plot No 10, Hari Om Industrial Estate Revenue, Near Kansumra, Behind Nayara Petrol Pump, Jamnagar, Gujarat, India',
  businessHours: 'Monday - Saturday: 8:00 AM - 6:00 PM (Friday Closed)',
  mapUrl: 'https://maps.app.goo.gl/GQhxWW1zuzqWp1gu6',
  socialLinks: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    linkedin: 'https://www.linkedin.com/',
  },
};

export async function getPublicShellData(): Promise<{
  setting: SiteSettingPublic;
  categories: NavCategory[];
}> {
  try {
    const [setting, categories] = await Promise.all([
      prisma.siteSetting.findFirst(),
      prisma.category.findMany({
        where: { isActive: true },
        orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
        select: { id: true, name: true, slug: true },
      }),
    ]);

    return {
      setting: setting
        ? {
            companyName: setting.companyName,
            tagline: setting.tagline,
            logoUrl: setting.logoUrl,
            phone: setting.phone,
            secondaryPhone: setting.secondaryPhone,
            whatsapp: setting.whatsapp,
            email: setting.email,
            address: setting.address,
            businessHours: setting.businessHours,
            mapUrl: setting.mapUrl,
            socialLinks: (setting.socialLinks as any) || null,
          }
        : FALLBACK_SETTING,
      categories,
    };
  } catch {
    return { setting: FALLBACK_SETTING, categories: [] };
  }
}
