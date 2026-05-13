import HeroSection from "@/components/features/HeroSection";
import ServicesGrid from "@/components/features/ServicesGrid";
import WhyChooseUs from "@/components/features/WhyChooseUs";
import HowItWorks from "@/components/features/HowItWorks";
import PopularServices from "@/components/features/PopularServices";
import Testimonials from "@/components/features/Testimonials";
import CtaBanner from "@/components/features/CtaBanner";
import FaqSection from "@/components/features/FaqSection";
import { setRequestLocale } from 'next-intl/server';

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <ServicesGrid />
      <WhyChooseUs />
      <HowItWorks />
      <PopularServices />
      <Testimonials />
      <CtaBanner />
      <FaqSection />
    </>
  );
}
