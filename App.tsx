import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PortfolioGrid from './components/PortfolioGrid';
import Philosophy from './components/sections/Philosophy';
import Career from './components/sections/Career';
import Curriculum from './components/sections/Curriculum';
import Professional from './components/sections/Professional';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky header
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  // Intersection Observer to update active link on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['philosophy', 'career', 'curriculum', 'development'];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top < 400) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50 font-sans selection:bg-neutral-900 selection:text-white">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
      
      <main>
        <Hero />
        <PortfolioGrid onNavigate={scrollToSection} />
        
        {/* Content Sections styled as editorial spreads */}
        <Philosophy />
        <Career />
        <Curriculum />
        <Professional />
      </main>

      <Footer />
    </div>
  );
};

export default App;