import HeroSection from '../components/sections/HeroSection';
import ServicesGrid from '../components/sections/ServicesGrid';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import HowItWorks from '../components/sections/HowItWorks';
import PopularServices from '../components/sections/PopularServices';
import Testimonials from '../components/sections/Testimonials';
import CtaBanner from '../components/sections/CtaBanner';
import FaqSection from '../components/sections/FaqSection';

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
