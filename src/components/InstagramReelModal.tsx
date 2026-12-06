import React, { useEffect } from 'react';
import { X, Instagram, ExternalLink } from 'lucide-react';
import { InstagramReel } from '../data/siteData';

interface InstagramReelModalProps {
  reel: InstagramReel | null;
  onClose: () => void;
}

export const InstagramReelModal: React.FC<InstagramReelModalProps> = ({ reel, onClose }) => {
  useEffect(() => {
    if (!reel) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [reel, onClose]);

  if (!reel) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={reel.title}
    >
      <div
        className="bg-[#16180F] w-full max-w-md rounded-[22px] overflow-hidden border border-[#2E3128] shadow-2xl relative flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 flex items-center justify-between border-b border-[#22251D] bg-[#0E0F0C]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#C8F03C] flex items-center justify-center shrink-0">
              <Instagram className="w-4 h-4 text-[#0E0F0C]" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C8F03C] block truncate">
                {reel.category}
              </span>
              <h4 className="text-sm font-bold text-[#F4F5EF] truncate">{reel.title}</h4>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#16180F] hover:bg-[#22251D] border border-[#2E3128] text-[#F4F5EF] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Zatvori"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Instagram Embed Frame */}
        <div className="w-full aspect-[9/15] max-h-[66vh] bg-black relative">
          <iframe
            src={reel.embedUrl}
            className="w-full h-full border-0"
            allowFullScreen
            scrolling="no"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            title={reel.title}
          />
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#0E0F0C] border-t border-[#22251D] flex items-center justify-between gap-3">
          <p className="text-xs text-[#B5B9AA] line-clamp-2 flex-1">{reel.description}</p>
          <a
            href={reel.reelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-full bg-[#C8F03C] hover:bg-[#E2FF7A] text-[#0E0F0C] transition-colors whitespace-nowrap"
          >
            <span>Otvori Reel</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
