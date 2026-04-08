import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Topbar from './components/Topbar';
import MobileBottomNav from './components/MobileBottomNav';
import Hero from './components/Hero';
import Accreditation from './components/Accreditation';
import Stats from './components/Stats';
import Courses from './components/Courses';
import AcademyHighlights from './components/AcademyHighlights';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import SEP from './components/SEP';

import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className={`min-h-screen ${isDark ? 'dark' : ''} bg-white dark:bg-gray-950 text-dark dark:text-gray-100 font-sans transition-colors duration-500 flex flex-col overflow-x-hidden`}>
      <Topbar />
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      <main className="flex-grow">
        <Testimonials />
        <Hero />
        <SEP />
        <Accreditation />
        <Stats />
        <Courses />
        <AcademyHighlights />
        <Features />

        <CTA />
        <Contact />
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}

export default App;
