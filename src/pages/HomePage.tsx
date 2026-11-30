import { useSeo } from '../hooks/useSeo';
import { HeroSection } from '../sections/HeroSection';
import { IntroSection } from '../sections/IntroSection';
import { ServicesSection } from '../sections/ServicesSection';
import { WhyChooseSection } from '../sections/WhyChooseSection';
import { MethodologySection } from '../sections/MethodologySection';
import { IndustriesSection } from '../sections/IndustriesSection';
import { SolutionsSection } from '../sections/SolutionsSection';
import { CtaSection } from '../sections/CtaSection';

export default function HomePage() {
  useSeo('/');
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <WhyChooseSection />
      <MethodologySection />
      <IndustriesSection />
      <SolutionsSection />
      <div className="pt-4" />
      <CtaSection />
    </>
  );
}
