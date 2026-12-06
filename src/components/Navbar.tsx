import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onScrollToSection: (sectionId: string) => void;
}

const DESKTOP_LINKS = [
  { id: 'metod', label: 'Metod' },
  { id: 'alati', label: 'Alati' },
  { id: 'programi', label: 'Programi' },
  { id: 'rezultati', label: 'Rezultati' },
  { id: 'tim', label: 'Tim' },
  { id: 'kontakt', label: 'Kontakt' },
];

const MOBILE_LINKS = [
  { id: 'programi', label: 'Programi i cene' },
  { id: 'alati', label: 'Alati' },
  { id: 'rezultati', label: 'Rezultati' },
  { id: 'tim', label: 'Tim' },
  { id: 'kontakt', label: 'Kontakt i lokacija' },
];

export const Navbar: React.FC<NavbarProps> = ({ onScrollToSection }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileOpen(false);
    onScrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0E0F0C]/95 backdrop-blur-md border-b border-[#22251D]">
      <div className="max-w-[1200px] mx-auto px-6 py-3 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Zone */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          aria-label="New Fitems početna"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F03C] rounded-lg"
        >
          <img
            src="/images/logo-beli.png"
            alt="New Fitems"
            referrerPolicy="no-referrer"
            className="h-9 sm:h-10 w-auto block shrink-0"
          />
        </a>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-6 text-[15px] font-medium" aria-label="Glavni meni">
          {DESKTOP_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className="text-[#D6D9CC] hover:text-[#C8F03C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F03C] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA & Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#prijava"
            onClick={(e) => handleLinkClick(e, 'prijava')}
            className="hidden md:inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[#C8F03C] hover:bg-[#E2FF7A] text-[#0E0F0C] font-bold text-[15px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F03C]"
          >
            Zakaži besplatno
          </a>

          <button
            type="button"
            id="burger"
            aria-controls="mobile-nav"
            aria-label={isMobileOpen ? 'Zatvori meni' : 'Otvori meni'}
            aria-expanded={isMobileOpen}
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border-[1.5px] border-[#3A3D33] text-[#F4F5EF] hover:border-[#C8F03C] transition-colors cursor-pointer"
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobilni meni"
          className="md:hidden flex flex-col px-6 pb-4 pt-1 border-t border-[#22251D] bg-[#0E0F0C]"
        >
          {MOBILE_LINKS.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className={`text-[#F4F5EF] hover:text-[#C8F03C] text-[17px] font-medium py-3.5 transition-colors ${
                idx < MOBILE_LINKS.length - 1 ? 'border-b border-[#22251D]' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
