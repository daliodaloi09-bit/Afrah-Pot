/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Timeline from './components/Timeline';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import Education from './components/Education';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Initialize theme from system settings or localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else if (savedTheme === 'light') {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      // Default light, matching luxury cream look, but check system preferences
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (systemPrefersDark) {
        setDarkMode(true);
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Generate 25 ambient luxury particles
  const [ambientParticles] = useState(() =>
    Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 1.2,
      duration: Math.random() * 25 + 20,
      delay: Math.random() * -25,
    }))
  );

  return (
    <div className="relative min-h-screen bg-luxury-ivory text-luxury-charcoal dark:bg-luxury-charcoal dark:text-luxury-ivory transition-colors duration-500 overflow-x-hidden selection:bg-luxury-gold selection:text-luxury-charcoal">
      
      {/* Custom Luxurious Cursor */}
      <Cursor />

      {/* Ambient Floating Luxury Gold Particles Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {ambientParticles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute bg-[#C7A26A] rounded-full opacity-15 dark:opacity-25"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
            animate={{
              y: ['0vh', '100vh'],
              x: ['0vw', `${Math.random() * 15 - 7.5}vw`],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Component Layout Assembly */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation bar */}
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

        {/* Hero Banner Section */}
        <Hero />

        {/* Professional Lookbook Biography */}
        <About />

        {/* Chronology timeline of GCC work experiences */}
        <Timeline />

        {/* Dynamic Category filtering Masonry Portfolio */}
        <Portfolio />

        {/* Dynamic loading progress bar skills */}
        <Skills />

        {/* Academic credentials displaying box hill & BBA details */}
        <Education />

        {/* Step-by-step design workflow blueprint with connectors */}
        <Process />

        {/* Carousel representing executive collaborations */}
        <Testimonials />

        {/* Custom VIP Coordinates & Client Mail formulary */}
        <Contact />

        {/* Brand footer details */}
        <Footer />
      </div>
    </div>
  );
}
