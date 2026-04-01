"use client";
import React, { useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import EveningSection from './components/EveningSection';
import ProgrammeSection from './components/ProgrammeSection';
import VenueSection from './components/VenueSection';
import RsvpSection from './components/RsvpSection';

export default function HomePage() {
  useEffect(() => {
    // Scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.12 }
    );
    const elements = document.querySelectorAll('.scroll-reveal');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <main
      className="min-h-screen"
      style={{ background: 'var(--midnight)' }}
    >
      <Header />
      <HeroSection />
      <EveningSection />
      <ProgrammeSection />
      <VenueSection />
      <RsvpSection />
      <Footer />
    </main>
  );
}