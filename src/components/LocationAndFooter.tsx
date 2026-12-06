import React from 'react';
import { Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

interface LocationAndFooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export const LocationAndFooter: React.FC<LocationAndFooterProps> = ({ onScrollToSection }) => {
  return (
    <>
      <footer className="border-t border-[#22251D] py-7 bg-[#0E0F0C]">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 text-[13px] text-[#B5B9AA]">
          <span className="flex items-center gap-2.5">
            <img
              src="/images/logo-beli.png"
              alt="New Fitems"
              referrerPolicy="no-referrer"
              className="h-7 w-auto block shrink-0"
            />
            <span>Studio za telesne transformacije · Nova Pazova</span>
          </span>
          <span>© {new Date().getFullYear()} Sportsko fitnes udruženje „New Fitems”</span>
        </div>
      </footer>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-50 flex items-center gap-2.5 px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] bg-[#0E0F0C]/95 backdrop-blur-md border-t border-[#2E3128]">
        <a
          href="#prijava"
          onClick={(e) => {
            e.preventDefault();
            onScrollToSection('prijava');
          }}
          className="flex-1 min-h-[48px] inline-flex items-center justify-center rounded-full bg-[#C8F03C] hover:bg-[#E2FF7A] text-[#0E0F0C] font-bold text-[15px] transition-colors whitespace-nowrap"
        >
          Zakaži besplatno
        </a>
        <a
          href={`tel:${CONTACT_INFO.phone}`}
          aria-label="Pozovi studio"
          className="w-12 h-12 shrink-0 rounded-full border-[1.5px] border-[#4A4D44] hover:border-[#C8F03C] flex items-center justify-center text-[#F4F5EF] transition-colors"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>
    </>
  );
};
