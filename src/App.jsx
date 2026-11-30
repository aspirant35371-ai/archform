import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PartnerStrip from './components/PartnerStrip';
import CapabilitiesBento from './components/CapabilitiesBento';
import Achievements from './components/Achievements';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState('');

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#070708] text-[#F5F5F7]">
        <Navbar />

        <main>
          <Hero />
          <PartnerStrip />
          <CapabilitiesBento />
          <Achievements />
          <Pricing onSelectPackage={setSelectedPackage} />
          <Testimonials />
          <FAQ />
          <Contact selectedPackage={selectedPackage} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
