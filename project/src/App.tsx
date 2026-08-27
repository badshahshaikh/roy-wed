import { useState, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BrandIntro from '@/components/BrandIntro';
import WeddingStories from '@/components/WeddingStories';
import CinematicFilms from '@/components/CinematicFilms';
import Services from '@/components/Services';
import Experience from '@/components/Experience';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import InstagramFeed from '@/components/InstagramFeed';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import EnquiryModal from '@/components/EnquiryModal';
import { useScrollReveal } from '@/hooks/useScrollReveal';

function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const ref = useScrollReveal<HTMLDivElement>();

  const openEnquiry = useCallback(() => setEnquiryOpen(true), []);
  const closeEnquiry = useCallback(() => setEnquiryOpen(false), []);

  return (
    <div ref={ref} className="bg-ink-950">
      <Navbar onEnquire={openEnquiry} />
      <main>
        <Hero onEnquire={openEnquiry} />
        <BrandIntro />
        <WeddingStories />
        <CinematicFilms />
        <Services />
        <Experience />
        <About onEnquire={openEnquiry} />
        <Testimonials />
        <InstagramFeed />
        <CTASection onEnquire={openEnquiry} />
      </main>
      <Footer />
      <EnquiryModal open={enquiryOpen} onClose={closeEnquiry} />
    </div>
  );
}

export default App;
