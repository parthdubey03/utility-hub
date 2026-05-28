import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import StickyCartBanner from "@/components/shared/StickyCartBanner";
import { setRequestLocale } from 'next-intl/server';

export default async function PublicLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-16">
        {children}
      </main>
      <Footer />
      <StickyCartBanner />
    </>
  );
}
