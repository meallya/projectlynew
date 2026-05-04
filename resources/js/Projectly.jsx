import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function Projectly() {
  return (
    <div className="bg-white text-[#1c2a51] min-h-screen font-sans antialiased selection:bg-[#1c2a51] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Services />
        <Portfolio />
        <Process />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}