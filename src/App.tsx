import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionsWorkflow } from './components/SolutionsWorkflow';
import { ServicesSection } from './components/ServicesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyAndStackSection } from './components/WhyAndStackSection';
import { AboutFounderSection } from './components/AboutFounderSection';
import { InsightsSection } from './components/InsightsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { getValidCalendlyHref } from './config/site';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string>('');

  const scrollToContact = useCallback((serviceLabel?: string) => {
    if (serviceLabel) {
      setPreselectedService(serviceLabel);
    }
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBookCall = useCallback(() => {
    const calendlyHref = getValidCalendlyHref();
    if (calendlyHref) {
      const link = document.createElement('a');
      link.href = calendlyHref;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
      return;
    }
    scrollToContact('Strategy Call / Discovery');
  }, [scrollToContact]);

  return (
    <div className="min-h-screen bg-[#091426] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#D6B46A] focus:text-[#091426] focus:rounded-md focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar onBookCall={handleBookCall} />

      <main id="main-content">
        <HeroSection onBookCall={handleBookCall} />
        <ProblemSection />
        <SolutionsWorkflow />
        <ServicesSection onSelectServiceForInquiry={scrollToContact} />
        <ExperienceSection />
        <ProcessSection />
        <WhyAndStackSection />
        <AboutFounderSection />
        <InsightsSection />
        <FaqSection />
        <ContactSection
          preselectedService={preselectedService}
          onBookCall={handleBookCall}
        />
      </main>

      <Footer />
    </div>
  );
}
