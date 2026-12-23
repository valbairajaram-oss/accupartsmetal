import React from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import { getPublicShellData } from '@/lib/publicData';

export const dynamic = 'force-dynamic';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { setting, categories } = await getPublicShellData();

  return (
    <>
      <Header setting={setting} categories={categories} />
      <main className="flex-1">{children}</main>
      <Footer setting={setting} categories={categories} />
    </>
  );
}
