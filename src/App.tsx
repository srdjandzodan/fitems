import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/pages/HomePage';
import { LocationAndFooter } from './components/LocationAndFooter';
import { DEFAULT_BOOKING_SERVICE } from './data/siteData';
import { ROUTE_TO_PAGE, updateDocumentSEO } from './services/seoConfig';

const SECTION_FROM_PATH: Record<string, string> = {
  '/metod': 'metod',
  '/koncept': 'metod',
  '/alati': 'alati',
  '/usluge': 'alati',
  '/programi': 'programi',
  '/cenovnik': 'programi',
  '/rezultati': 'rezultati',
  '/iskustva': 'rezultati',
  '/tim': 'tim',
  '/kontakt': 'kontakt',
  '/prijava': 'prijava',
};

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState<string>(DEFAULT_BOOKING_SERVICE);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const path = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';
    const pageId = ROUTE_TO_PAGE[path] || 'home';
    updateDocumentSEO(pageId);

    const targetSection = SECTION_FROM_PATH[path];
    if (targetSection) {
      setTimeout(() => {
        const el = document.getElementById(targetSection);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0E0F0C] text-[#F4F5EF] font-sans selection:bg-[#C8F03C] selection:text-[#0E0F0C] overflow-x-hidden">
      <Navbar onScrollToSection={scrollToSection} />

      <main className="flex-grow">
        <HomePage
          selectedProgram={selectedProgram}
          onSelectProgram={setSelectedProgram}
          onScrollToSection={scrollToSection}
        />
      </main>

      <LocationAndFooter onScrollToSection={scrollToSection} />
    </div>
  );
}
