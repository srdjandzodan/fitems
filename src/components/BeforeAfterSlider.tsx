import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ArrowLeftRight, CheckCircle2 } from 'lucide-react';

const TRANSFORMATION = {
  title: 'Transformacija · Pre i posle',
  subtitle: 'Trening u studiju · Vakum, madero roler i EMS',
  period: '8 nedelja · 2× nedeljno',
  focus: 'Oblikovanje tela i smanjenje obima',
  beforeImg: '/images/transformacija-pre.jpg',
  afterImg: '/images/transformacija-posle.jpg',
  details: [
    'Vidno zategnuta i oblikovana linija tela',
    'Efikasno izbacivanje viška zadržane vode i otoka',
    'Primetno glađa koža i manji obimi uz madero roler',
    'Povećana energija i osećaj lakoće nakon svakog termina',
  ],
};

interface BeforeAfterSliderProps {
  onScrollToForm: () => void;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ onScrollToForm }) => {
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  }, []);

  const handlePointerDown = (clientX: number) => {
    setIsDragging(true);
    updatePosition(clientX);
  };

  useEffect(() => {
    if (!isDragging) return;

    const onMouseMove = (e: MouseEvent) => {
      updatePosition(e.clientX);
    };

    const onMouseUp = () => {
      setIsDragging(false);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        updatePosition(e.touches[0].clientX);
      }
    };

    const onTouchEnd = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [isDragging, updatePosition]);

  return (
    <section id="pre-i-posle" className="py-14 sm:py-24 bg-[#0E0F0C]">
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#C8F03C] mb-3.5">
          Pre i posle
        </p>
        <h2 className="text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.12] font-bold tracking-[-0.01em] mb-4 text-balance">
          Vidljiva promena u obimu i tonusu
        </h2>
        <p className="text-base sm:text-[18px] leading-[1.6] text-[#D6D9CC] max-w-[720px] mb-8">
          Prevuci liniju levo-desno i pogledaj stvaran rezultat naše članice pre nego što izabereš program.
        </p>

        <div className="bg-[#16180F] border border-[#2E3128] rounded-[18px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Interactive Aligned Split Viewer */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              ref={containerRef}
              onMouseDown={(e) => handlePointerDown(e.clientX)}
              onTouchStart={(e) => {
                if (e.touches[0]) handlePointerDown(e.touches[0].clientX);
              }}
              role="slider"
              aria-label="Poređenje slike pre i posle"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(sliderPos)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(0, p - 5));
                if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(100, p + 5));
              }}
              className="relative w-full max-w-[260px] sm:max-w-[285px] aspect-[488/1252] rounded-2xl overflow-hidden border border-[#2E3128] select-none cursor-ew-resize bg-[#0E0F0C] group touch-none"
            >
              {/* Layer 1: POSLE */}
              <img
                src={TRANSFORMATION.afterImg}
                alt={`${TRANSFORMATION.title} - Posle`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
              />

              {/* Layer 2: PRE */}
              <div
                className="absolute inset-0 pointer-events-none select-none overflow-hidden"
                style={{
                  clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`,
                  WebkitClipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`,
                }}
              >
                <img
                  src={TRANSFORMATION.beforeImg}
                  alt={`${TRANSFORMATION.title} - Pre`}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
                />
              </div>

              {/* Clean Labels */}
              <div className="absolute top-3.5 left-3.5 z-20 pointer-events-none">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0E0F0C]/85 text-[#F4F5EF] border border-[#2E3128]">
                  Pre
                </span>
              </div>
              <div className="absolute top-3.5 right-3.5 z-20 pointer-events-none">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#C8F03C] text-[#0E0F0C]">
                  Posle
                </span>
              </div>

              {/* Divider & Handle */}
              <div
                className="absolute top-0 bottom-0 z-30 pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute inset-y-0 -left-[1.5px] w-[3px] bg-[#F4F5EF] shadow-md" />
                <div className="absolute top-1/2 -translate-y-1/2 -left-5 w-10 h-10 rounded-full bg-[#0E0F0C] text-[#C8F03C] border-2 border-[#C8F03C] shadow-xl flex items-center justify-center pointer-events-auto cursor-ew-resize transition-transform group-hover:scale-110 active:scale-95">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
              </div>

              {/* Bottom Hint */}
              <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-[#0E0F0C]/85 text-[#D6D9CC] border border-[#2E3128] whitespace-nowrap">
                  ⟵ Prevuci za poređenje ⟶
                </span>
              </div>
            </div>
          </div>

          {/* Transformation Details */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C8F03C] mb-2">
                {TRANSFORMATION.subtitle}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#F4F5EF]">
                Rezultat naše članice u Novoj Pazovi
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#22251D]">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#B5B9AA] block mb-1">
                  Trajanje programa
                </span>
                <strong className="text-base font-bold text-[#F4F5EF] tabular-nums">
                  {TRANSFORMATION.period}
                </strong>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#B5B9AA] block mb-1">
                  Fokus
                </span>
                <strong className="text-base font-bold text-[#C8F03C]">
                  {TRANSFORMATION.focus}
                </strong>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#B5B9AA] block">
                Postignuti efekti
              </span>
              {TRANSFORMATION.details.map((detail) => (
                <div key={detail} className="flex items-start gap-3 text-sm text-[#D6D9CC]">
                  <CheckCircle2 className="w-4 h-4 text-[#C8F03C] shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onScrollToForm}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[52px] px-7 rounded-full bg-[#C8F03C] hover:bg-[#E2FF7A] text-[#0E0F0C] font-bold text-base transition-colors cursor-pointer whitespace-nowrap"
              >
                Zakaži besplatnu konsultaciju
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
