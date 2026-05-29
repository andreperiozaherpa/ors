import React, { useEffect } from 'react';
import Navbar from '../../components/landing-page/Navbar';
import Hero from '../../components/landing-page/Hero';
import TentangORS from '../../components/landing-page/TentangORS';
import Fitur from '../../components/landing-page/Fitur';
import CaraKerja from '../../components/landing-page/CaraKerja';
import Solusi from '../../components/landing-page/Solusi';
import Keunggulan from '../../components/landing-page/Keunggulan';
import Kontak from '../../components/landing-page/Kontak';
import Footer from '../../components/landing-page/Footer';

/**
 * Public Landing Page component.
 * Houses the marketing content, features list, corporate details, and contact form.
 */
export default function LandingPage() {
  useEffect(() => {
    // High-performance IntersectionObserver for scroll-triggered slide & fade reveals
    const revealCallback = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Once revealed, no need to keep observing this specific element
          observer.unobserve(entry.target);
        }
      });
    };

    const observerOptions = {
      root: null, // screen viewport
      rootMargin: '0px 0px -40px 0px', // trigger slightly before entering view
      threshold: 0.15 // 15% visibility triggers the callback
    };

    const observer = new IntersectionObserver(revealCallback, observerOptions);
    const revealElements = document.querySelectorAll('.reveal');

    revealElements.forEach(el => observer.observe(el));

    return () => {
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="app-container">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. Tentang ORS (PT ORIGINAL INNOVATION DIGITAL) */}
      <TentangORS />

      {/* 4. Fitur Utama */}
      <Fitur />

      {/* 5. Cara Kerja */}
      <CaraKerja />

      {/* 6. Solusi untuk Bisnis */}
      <Solusi />

      {/* 7. Keunggulan */}
      <Keunggulan />

      {/* 8. Contact Section */}
      <Kontak />

      {/* 9. Footer */}
      <Footer />
    </div>
  );
}
