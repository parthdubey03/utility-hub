import HeroSection from "@/components/features/HeroSection";
import ServicesGrid from "@/components/features/ServicesGrid";
import WhyChooseUs from "@/components/features/WhyChooseUs";
import HowItWorks from "@/components/features/HowItWorks";
import PopularServices from "@/components/features/PopularServices";
import Testimonials from "@/components/features/Testimonials";
import CtaBanner from "@/components/features/CtaBanner";
import FaqSection from "@/components/features/FaqSection";

export default function HomePage() {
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
