import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Calculator } from './components/Calculator';
import { Benefits } from './components/Benefits';
import { HowItWorks } from './components/HowItWorks';
import { WhyUs } from './components/WhyUs';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Modal } from './components/Modal';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onCtaClick={openModal} />
      
      <main>
        <Hero onCtaClick={openModal} />
        <Calculator onCtaClick={openModal} />
        <Problem />
        <HowItWorks onCtaClick={openModal} />
        <Benefits />
        <WhyUs />
        <Testimonials />
        <FAQ />
      </main>

      <Footer onCtaClick={openModal} />

      <Modal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}