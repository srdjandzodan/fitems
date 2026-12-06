import React, { useState, useRef, useEffect } from 'react';
import {
  CheckCircle2,
  Loader2,
  AlertCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Phone,
  Instagram,
  MapPin,
  Play,
  Star,
} from 'lucide-react';
import {
  BOOKING_SERVICE_OPTIONS,
  CLIENT_QUOTES,
  CLIENT_RESULTS,
  CLIENT_STORIES,
  CONTACT_INFO,
  DEFAULT_BOOKING_SERVICE,
  GOAL_OPTIONS,
  INSTAGRAM_REELS,
  InstagramReel,
  NF_METHOD_STEPS,
  PAIN_POINTS,
  PHILOSOPHY_PILLARS,
  PROGRAMS,
  STUDIO_FAQ,
  STUDIO_FEATURES,
  STUDIO_STATS,
  TEAM_MEMBERS,
  TRANSFORMATION_TOOLS,
} from '../../data/siteData';
import { BeforeAfterSlider } from '../BeforeAfterSlider';
import { InstagramReelModal } from '../InstagramReelModal';

interface HomePageProps {
  selectedProgram: string;
  onSelectProgram: (programValue: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  selectedProgram,
  onSelectProgram,
  onScrollToSection,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [activeReel, setActiveReel] = useState<InstagramReel | null>(null);

  // Reviews carousel state
  const reviewsSliderRef = useRef<HTMLDivElement | null>(null);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [isReviewsPaused, setIsReviewsPaused] = useState(false);

  // Brevo reservation form state
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState(GOAL_OPTIONS[0]);
  const [service, setService] = useState(selectedProgram || DEFAULT_BOOKING_SERVICE);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const getReviewCardStep = () => {
    const container = reviewsSliderRef.current;
    if (!container) return 320;
    const firstCard = container.firstElementChild as HTMLElement | null;
    if (!firstCard) return 320;
    return firstCard.offsetWidth + 20; // gap-5 = 20px
  };

  const scrollToReview = (index: number) => {
    const container = reviewsSliderRef.current;
    if (!container) return;
    const step = getReviewCardStep();
    const clamped = Math.max(0, Math.min(CLIENT_QUOTES.length - 1, index));
    container.scrollTo({ left: clamped * step, behavior: 'smooth' });
    setActiveReviewIndex(clamped);
  };

  const stepReviews = (direction: -1 | 1) => {
    const container = reviewsSliderRef.current;
    if (!container) return;
    const step = getReviewCardStep();
    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);

    if (direction === 1) {
      if (container.scrollLeft >= maxScroll - 8) {
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        container.scrollTo({
          left: Math.min(maxScroll, container.scrollLeft + step),
          behavior: 'smooth',
        });
      }
    } else {
      if (container.scrollLeft <= 8) {
        container.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        container.scrollTo({
          left: Math.max(0, container.scrollLeft - step),
          behavior: 'smooth',
        });
      }
    }
  };

  const handleReviewsScroll = () => {
    const container = reviewsSliderRef.current;
    if (!container) return;
    const step = getReviewCardStep();
    const index = Math.round(container.scrollLeft / step);
    setActiveReviewIndex(Math.max(0, Math.min(CLIENT_QUOTES.length - 1, index)));
  };

  useEffect(() => {
    if (isReviewsPaused) return;
    const timer = window.setInterval(() => {
      stepReviews(1);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isReviewsPaused]);

  useEffect(() => {
    if (selectedProgram) {
      setService(selectedProgram);
    }
  }, [selectedProgram]);

  const handleProgramSelect = (programValue: string) => {
    onSelectProgram(programValue);
    setService(programValue);
    setSubmitted(false);
    setSubmitError(null);
    onScrollToSection('prijava');
    setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleImageError = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setSubmitError('Molimo unesite ime i broj telefona.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          service,
          goal,
          timePreference: `Cilj: ${goal}`,
          message: message.trim(),
          source: 'newfitems.com – Prijava za konsultaciju',
        }),
      });

      const rawText = await response.text();
      let data: any = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        throw new Error('Server nije vratio ispravan JSON odgovor. Pozovite nas direktno telefonom.');
      }

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Došlo je do greške prilikom slanja prijave.');
      }

      if (typeof window !== 'undefined' && typeof (window as any).fbq === 'function') {
        (window as any).fbq('track', 'Lead', {
          content_name: service,
          content_category: goal,
        });
      }

      setSubmitted(true);
    } catch (err: any) {
      console.error('Greška pri slanju prijave:', err);
      setSubmitError(
        err?.message || 'Greška pri komunikaciji sa serverom. Pozovite nas direktno telefonom.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pb-20 md:pb-0">
      {/* 1. HERO */}
      <section id="top" className="pt-8 pb-10 sm:py-[72px]">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center gap-8 lg:gap-12">
          <div className="flex-1 min-w-[min(520px,100%)]">
            <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#C8F03C] mb-3.5">
              Fitnes studio · Nova Pazova
            </p>
            <h1 className="text-[34px] sm:text-5xl lg:text-[64px] leading-[1.06] font-extrabold tracking-[-0.02em] text-[#F4F5EF] mb-4 text-balance">
              Transformacija tela
              <br />
              <span className="text-[#C8F03C]">za ljude koji nemaju vremena.</span>
            </h1>
            <p className="text-base sm:text-[18px] leading-[1.6] text-[#D6D9CC] max-w-[660px] mb-7">
              Kratki treninzi snage, vođena ishrana i redovno merenje, složeni u jedan sistem.
              Vakum, EMS i roler su alati koji ubrzavaju put.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href="#prijava"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToSection('prijava');
                }}
                className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full bg-[#C8F03C] hover:bg-[#E2FF7A] text-[#0E0F0C] font-bold text-base transition-colors whitespace-nowrap"
              >
                Zakaži besplatnu konsultaciju
              </a>
              <a
                href="#rezultati"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToSection('rezultati');
                }}
                className="inline-flex items-center justify-center min-h-[52px] px-6 rounded-full border-[1.5px] border-[#4A4D44] hover:border-[#C8F03C] text-[#F4F5EF] font-semibold text-base transition-colors whitespace-nowrap"
              >
                Pogledaj rezultate
              </a>
            </div>
          </div>

          <div className="flex-1 min-w-[min(380px,100%)] w-full">
            {!imgErrors.hero ? (
              <img
                src="/images/hero-trener-klijentkinja.jpg"
                alt="Trener i klijentkinja u New Fitems studiju"
                referrerPolicy="no-referrer"
                onError={() => handleImageError('hero')}
                className="w-full aspect-video sm:aspect-square object-cover object-[45%_40%] rounded-[18px] block border border-[#22251D]"
              />
            ) : (
              <div className="w-full aspect-video sm:aspect-square rounded-[18px] bg-[#16180F] border border-[#2E3128] flex items-center justify-center p-8 text-center">
                <div>
                  <p className="font-bold text-xl text-[#C8F03C]">NEW FITEMS</p>
                  <p className="text-sm text-[#B5B9AA] mt-1">Studio za telesne transformacije · Nova Pazova</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. STATS STRIP */}
      <section
        aria-label="Činjenice o studiju"
        className="border-y border-[#22251D] bg-[#14160F]"
      >
        <div className="max-w-[1200px] mx-auto px-6 py-7 grid grid-cols-2 md:grid-cols-4 gap-5">
          {STUDIO_STATS.map((stat) => (
            <div key={stat.label}>
              <div className="text-[26px] sm:text-[28px] font-extrabold text-[#C8F03C] tabular-nums leading-tight">
                {stat.value}
              </div>
              <div className="text-sm text-[#D6D9CC] mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ZVUČI POZNATO */}
      <section className="py-14 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap gap-8 lg:gap-12 items-start">
          <div className="flex-1 min-w-[min(420px,100%)]">
            <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#C8F03C] mb-3.5">
              Zvuči poznato?
            </p>
            <h2 className="text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.12] font-bold tracking-[-0.01em] mb-4 text-balance">
              Probali ste sve. Telo se vratilo na staro.
            </h2>
            <p className="text-base sm:text-[18px] leading-[1.6] text-[#D6D9CC] max-w-[680px]">
              Dijete, HIIT sa interneta, gužva u teretani. Kilogrami odu, pa se vrate.
              Problem nije u vama. Falio je sistem.
            </p>
          </div>

          <div className="flex-1 min-w-[min(420px,100%)] flex flex-col gap-2.5">
            {PAIN_POINTS.map((point) => (
              <div
                key={point}
                className="bg-[#16180F] border border-[#2E3128] rounded-[18px] px-5 py-4 text-[#F4F5EF] leading-[1.55]"
              >
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. NAŠA FILOZOFIJA (LIME BAND) */}
      <section className="py-14 sm:py-24 bg-[#C8F03C] text-[#0E0F0C]">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#0E0F0C] mb-3.5">
            Naša filozofija
          </p>
          <h2 className="text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.12] font-bold tracking-[-0.01em] max-w-[860px] text-balance">
            Transformacija nije broj na vagi. To je novo telo, nove navike i nova glava.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-7">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="text-xl font-bold mb-1.5">{pillar.title}</h3>
                <p className="leading-[1.6] text-[#0E0F0C]/90">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. NF METOD */}
      <section id="metod" className="py-14 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#C8F03C] mb-3.5">
            NF metod
          </p>
          <h2 className="text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.12] font-bold tracking-[-0.01em] mb-4 text-balance">
            Četiri koraka do transformacije
          </h2>
          <p className="text-base sm:text-[18px] leading-[1.6] text-[#D6D9CC] max-w-[720px] mb-7">
            Ne krećemo od paketa, krećemo od vas.
          </p>
          <p className="md:hidden text-[13px] text-[#B5B9AA] mb-3">
            Prevucite za sledeći korak →
          </p>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 pb-3 md:pb-0 no-scrollbar">
            {NF_METHOD_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex-none w-[82%] sm:w-[46%] md:w-auto snap-start bg-[#16180F] border border-[#2E3128] rounded-[18px] p-6 sm:p-7"
              >
                <div className="text-[15px] font-bold text-[#C8F03C] mb-2.5 tabular-nums">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2 text-[#F4F5EF]">{item.title}</h3>
                <p className="text-[#D6D9CC] leading-[1.6]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ALATI ZA TRANSFORMACIJU */}
      <section id="alati" className="py-14 sm:py-24 bg-[#14160F]">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#C8F03C] mb-3.5">
            Alati za transformaciju
          </p>
          <h2 className="text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.12] font-bold tracking-[-0.01em] mb-4 max-w-[820px] text-balance">
            Osnova je trening snage i ishrana. Sve ostalo ubrzava.
          </h2>
          <p className="text-base sm:text-[18px] leading-[1.6] text-[#D6D9CC] max-w-[720px] mb-7">
            Svaki alat ima svoju ulogu. Mi vam kažemo koji vam treba.
          </p>
          <p className="md:hidden text-[13px] text-[#B5B9AA] mb-3">
            Prevucite za još alata →
          </p>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 pb-3 md:pb-0 no-scrollbar">
            {TRANSFORMATION_TOOLS.map((tool) => {
              const isCore = tool.tag === 'OSNOVA';
              return (
                <div
                  key={tool.id}
                  className={`flex-none w-[82%] sm:w-[46%] md:w-auto snap-start bg-[#0E0F0C] rounded-[18px] p-6 sm:p-7 ${
                    isCore ? 'border-[1.5px] border-[#C8F03C]' : 'border border-[#2E3128]'
                  }`}
                >
                  {!imgErrors[tool.id] ? (
                    <img
                      src={tool.image}
                      alt={tool.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(tool.id)}
                      style={{ objectPosition: tool.objectPosition }}
                      className="w-full aspect-[16/10] object-cover rounded-xl block mb-4"
                    />
                  ) : (
                    <div className="w-full aspect-[16/10] rounded-xl bg-[#16180F] border border-[#2E3128] flex items-center justify-center mb-4 p-4 text-center">
                      <span className="text-sm font-semibold text-[#C8F03C]">{tool.title}</span>
                    </div>
                  )}

                  <p
                    className={`text-xs font-bold tracking-[0.12em] uppercase mb-2 ${
                      isCore ? 'text-[#C8F03C]' : 'text-[#B5B9AA]'
                    }`}
                  >
                    {tool.tag}
                  </p>
                  <h3 className="text-xl font-bold mb-2 text-[#F4F5EF]">{tool.title}</h3>
                  <p className="text-[#D6D9CC] leading-[1.6]">{tool.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRE I POSLE TRANSFORMACIJA (PRE PAKETA) */}
      <BeforeAfterSlider onScrollToForm={() => onScrollToSection('prijava')} />

      {/* 7. PROGRAMI */}
      <section id="programi" className="py-14 sm:py-24 border-t border-[#22251D]">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#C8F03C] mb-3.5">
            Programi
          </p>
          <h2 className="text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.12] font-bold tracking-[-0.01em] mb-4 text-balance">
            Izaberite koliko brzo želite da idete
          </h2>
          <p className="text-base sm:text-[18px] leading-[1.6] text-[#D6D9CC] max-w-[720px] mb-7">
            Svi programi traju 30 dana i počinju besplatnom konsultacijom.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {PROGRAMS.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-[18px] p-6 sm:p-7 flex flex-col gap-3 ${
                  pkg.highlighted
                    ? 'bg-[#0E0F0C] border-2 border-[#C8F03C]'
                    : pkg.isWaitlist
                    ? 'bg-[#16180F] border border-dashed border-[#5A5E52]'
                    : 'bg-[#16180F] border border-[#2E3128]'
                }`}
              >
                {pkg.highlighted && pkg.badge && (
                  <p className="text-xs font-bold tracking-[0.12em] text-[#C8F03C] uppercase">
                    {pkg.badge}
                  </p>
                )}

                <h3 className="text-[22px] font-bold text-[#F4F5EF] flex items-center gap-2 flex-wrap">
                  <span>{pkg.name}</span>
                  {pkg.isWaitlist && pkg.badge && (
                    <span className="text-xs font-semibold text-[#C8F03C] uppercase tracking-wider">
                      · {pkg.badge}
                    </span>
                  )}
                </h3>

                <p className="text-[15px] text-[#B5B9AA]">{pkg.subtitle}</p>

                {pkg.price && (
                  <div className="text-[30px] font-extrabold text-[#F4F5EF] tabular-nums leading-tight">
                    {pkg.price}{' '}
                    <span className="text-[15px] font-medium text-[#B5B9AA]">{pkg.period}</span>
                  </div>
                )}

                {pkg.features ? (
                  <ul className="pl-5 list-disc leading-[1.8] text-[#D6D9CC] flex-grow space-y-0.5">
                    {pkg.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[#D6D9CC] leading-[1.6] flex-grow">{pkg.description}</p>
                )}

                <button
                  type="button"
                  onClick={() => handleProgramSelect(pkg.serviceValue)}
                  className={
                    pkg.highlighted
                      ? 'mt-2 inline-flex items-center justify-center min-h-[52px] px-7 rounded-full bg-[#C8F03C] hover:bg-[#E2FF7A] text-[#0E0F0C] font-bold text-base transition-colors cursor-pointer whitespace-nowrap'
                      : 'mt-2 inline-flex items-center justify-center min-h-[52px] px-6 rounded-full border-[1.5px] border-[#4A4D44] hover:border-[#C8F03C] text-[#F4F5EF] font-semibold text-base transition-colors cursor-pointer whitespace-nowrap'
                  }
                >
                  {pkg.ctaLabel}
                </button>
              </div>
            ))}
          </div>

          <p className="mt-4 text-sm text-[#B5B9AA]">
            Dolazite u paru? Prijatelji, braća i sestre ili supružnici dobijaju popust za dvoje.
          </p>
        </div>
      </section>

      {/* 8. REZULTATI */}
      <section id="rezultati" className="py-14 sm:py-24 bg-[#14160F]">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#C8F03C] mb-3.5">
            Rezultati
          </p>
          <h2 className="text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.12] font-bold tracking-[-0.01em] mb-4 text-balance">
            Prave priče iz studija
          </h2>
          <p className="text-base sm:text-[18px] leading-[1.6] text-[#D6D9CC] max-w-[720px] mb-7">
            Klijenti vođene ishrane uz trening u studiju. Rezultati zavise od doslednosti.
          </p>
          <p className="md:hidden text-[13px] text-[#B5B9AA] mb-3">
            Prevucite za još priča →
          </p>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 pb-3 md:pb-0 no-scrollbar">
            {CLIENT_RESULTS.map((result) => (
              <div
                key={result.name}
                className="flex-none w-[82%] sm:w-[46%] md:w-auto snap-start bg-[#0E0F0C] border border-[#2E3128] rounded-[18px] p-6 sm:p-7 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between text-xs text-[#B5B9AA] pb-3 border-b border-[#22251D]">
                  <span className="font-semibold text-[#F4F5EF]">{result.timeframe}</span>
                  <span>{result.initials}</span>
                </div>
                <div className="text-[28px] font-extrabold text-[#C8F03C] tabular-nums leading-tight">
                  {result.metric}
                </div>
                <h3 className="text-lg font-bold text-[#F4F5EF]">{result.name}</h3>
                <p className="text-xs font-medium text-[#B5B9AA]">{result.protocol}</p>
                <p className="text-[#D6D9CC] leading-[1.6]">{result.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. ISKUSTVA KLIJENATA */}
      <section id="iskustva" className="py-14 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#C8F03C] mb-3.5">
            Iskustva iz studija
          </p>
          <h2 className="text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.12] font-bold tracking-[-0.01em] mb-4 text-balance">
            Šta kažu ljudi koji treniraju kod nas
          </h2>
          <p className="text-base sm:text-[18px] leading-[1.6] text-[#D6D9CC] max-w-[720px] mb-7">
            Stvarna iskustva naših članica i video priče direktno iz studija u Novoj Pazovi.
          </p>
          <p className="md:hidden text-[13px] text-[#B5B9AA] mb-3">
            Prevucite za još iskustava →
          </p>

          {/* Detaljne priče članica sa prošlog sajta */}
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 pb-3 md:pb-0 no-scrollbar">
            {CLIENT_STORIES.map((story) => (
              <article
                key={`${story.name}-${story.result}`}
                className="flex-none w-[84%] sm:w-[46%] md:w-auto snap-start bg-[#16180F] border border-[#2E3128] rounded-[18px] p-6 sm:p-7 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-[#22251D]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-[#0E0F0C] border border-[#2E3128] text-[#C8F03C] font-bold text-xs flex items-center justify-center shrink-0">
                        {story.avatar}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-[#F4F5EF] truncate">
                          {story.name}
                        </h3>
                        <p className="text-xs text-[#B5B9AA] truncate">
                          {story.city} · {story.tag}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="text-lg font-extrabold text-[#C8F03C] tabular-nums mb-2">
                    {story.result}
                  </div>
                  <blockquote className="text-[15px] leading-[1.6] text-[#D6D9CC]">
                    „{story.quote}”
                  </blockquote>
                </div>
              </article>
            ))}
          </div>

          {/* Video snimci iz studija (Instagram Reels) */}
          <div className="mt-12 sm:mt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8F03C] mb-1.5">
                  Video priče iz studija
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F4F5EF]">
                  Pogledajte utiske naših članica
                </h3>
              </div>
              <p className="text-xs text-[#B5B9AA]">
                Kliknite na video za prikaz izjave
              </p>
            </div>

            <div className="flex md:grid md:grid-cols-3 lg:grid-cols-6 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 pb-3 md:pb-0 no-scrollbar">
              {INSTAGRAM_REELS.map((reel) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveReel(reel)}
                  className="group relative flex-none w-[58%] sm:w-[34%] md:w-auto snap-start aspect-[9/14] rounded-[18px] overflow-hidden border border-[#2E3128] hover:border-[#C8F03C] bg-[#16180F] text-left transition-colors cursor-pointer"
                >
                  {!imgErrors[reel.id] ? (
                    <img
                      src={reel.thumbnailUrl}
                      alt={reel.title}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(reel.id)}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#16180F] flex items-center justify-center p-4 text-center">
                      <span className="text-xs font-semibold text-[#C8F03C]">{reel.title}</span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0F0C] via-[#0E0F0C]/35 to-transparent" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-[#C8F03C] group-hover:bg-[#E2FF7A] text-[#0E0F0C] flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-3.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C8F03C] block mb-1">
                      {reel.category}
                    </span>
                    <p className="text-xs font-bold text-[#F4F5EF] leading-snug line-clamp-2">
                      {reel.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Recenzije članova (Slider) */}
          <div
            className="mt-12 sm:mt-16"
            onMouseEnter={() => setIsReviewsPaused(true)}
            onMouseLeave={() => setIsReviewsPaused(false)}
            onTouchStart={() => setIsReviewsPaused(true)}
            onFocus={() => setIsReviewsPaused(true)}
            onBlur={() => setIsReviewsPaused(false)}
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8F03C] mb-1.5">
                  Recenzije članova
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F4F5EF]">
                  Stvarne poruke i utisci vežbača
                </h3>
              </div>

              <div className="flex items-center gap-2.5 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => stepReviews(-1)}
                  aria-label="Prethodna recenzija"
                  className="w-10 h-10 rounded-full border border-[#2E3128] hover:border-[#C8F03C] bg-[#16180F] text-[#F4F5EF] hover:text-[#C8F03C] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepReviews(1)}
                  aria-label="Sledeća recenzija"
                  className="w-10 h-10 rounded-full border border-[#2E3128] hover:border-[#C8F03C] bg-[#16180F] text-[#F4F5EF] hover:text-[#C8F03C] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={reviewsSliderRef}
              onScroll={handleReviewsScroll}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth -mx-6 px-6 sm:mx-0 sm:px-0 pb-3 no-scrollbar"
            >
              {CLIENT_QUOTES.map((item, idx) => (
                <figure
                  key={idx}
                  className="flex-none w-[86%] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)] snap-start bg-[#14160F] border border-[#22251D] hover:border-[#2E3128] rounded-[18px] p-6 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-[#22251D]">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-[#0E0F0C] border border-[#2E3128] text-[#C8F03C] font-bold text-xs flex items-center justify-center shrink-0">
                          {item.initials}
                        </div>
                        <div className="min-w-0">
                          <figcaption className="text-sm font-bold text-[#F4F5EF] truncate">
                            {item.author}
                          </figcaption>
                          <p className="text-xs text-[#B5B9AA] truncate">{item.context}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5 shrink-0" aria-label="Ocena 5 od 5">
                        {[...Array(5)].map((_, sIdx) => (
                          <Star
                            key={sIdx}
                            className="w-3.5 h-3.5 fill-[#C8F03C] text-[#C8F03C]"
                          />
                        ))}
                      </div>
                    </div>
                    <blockquote className="text-[15px] leading-[1.6] text-[#D6D9CC]">
                      „{item.quote}”
                    </blockquote>
                  </div>
                </figure>
              ))}
            </div>

            {/* Dot indicators */}
            <div className="flex items-center justify-center gap-2 mt-4">
              {CLIENT_QUOTES.map((item, idx) => {
                const isActive = idx === activeReviewIndex;
                return (
                  <button
                    key={item.author + idx}
                    type="button"
                    onClick={() => scrollToReview(idx)}
                    aria-label={`Prikaži recenziju ${idx + 1}: ${item.author}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      isActive ? 'w-6 bg-[#C8F03C]' : 'w-2 bg-[#2E3128] hover:bg-[#5A5E52]'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 10. TIM */}
      <section id="tim" className="py-14 sm:py-24 bg-[#14160F]">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#C8F03C] mb-3.5">
            Tim
          </p>
          <h2 className="text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.12] font-bold tracking-[-0.01em] mb-6 max-w-[820px] text-balance">
            Treneri koji vas vode, ne samo broje ponavljanja
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="bg-[#0E0F0C] border border-[#2E3128] rounded-[18px] p-6 sm:p-7 flex items-start gap-4 sm:gap-5"
              >
                {!imgErrors[member.name] ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(member.name)}
                    className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full object-cover border border-[#2E3128]"
                  />
                ) : (
                  <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full bg-[#16180F] border border-[#2E3128] flex items-center justify-center font-bold text-[#C8F03C]">
                    {member.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="text-xl font-bold text-[#F4F5EF] mb-0.5">{member.name}</h3>
                  <p className="text-[15px] font-semibold text-[#C8F03C] mb-2">{member.role}</p>
                  <p className="text-[15px] leading-[1.6] text-[#D6D9CC]">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. STUDIO */}
      <section className="py-14 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center gap-7 lg:gap-10">
          <div className="flex-1 min-w-[min(420px,100%)] w-full">
            {!imgErrors.studio ? (
              <img
                src="/images/studio-vakum-traka.jpg"
                alt="Trener i klijentkinja na vakum traci u New Fitems studiju"
                referrerPolicy="no-referrer"
                onError={() => handleImageError('studio')}
                className="w-full aspect-video sm:aspect-[4/3] object-cover object-center rounded-[18px] block border border-[#22251D]"
              />
            ) : (
              <div className="w-full aspect-[4/3] rounded-[18px] bg-[#16180F] border border-[#2E3128] flex items-center justify-center p-6 text-center text-[#B5B9AA]">
                New Fitems Studio · Nova Pazova
              </div>
            )}
          </div>

          <div className="flex-1 min-w-[min(420px,100%)]">
            <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#C8F03C] mb-3.5">
              Studio
            </p>
            <h2 className="text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.12] font-bold tracking-[-0.01em] mb-4 text-balance">
              Bez gužve, bez čekanja, bez stida
            </h2>
            <ul className="pl-5 list-disc leading-[1.9] text-[#D6D9CC] text-base space-y-1">
              {STUDIO_FEATURES.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 12. ČESTA PITANJA */}
      <section id="pitanja" className="py-14 sm:py-24 bg-[#14160F]">
        <div className="max-w-[860px] mx-auto px-6">
          <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#C8F03C] mb-3.5">
            Česta pitanja
          </p>
          <h2 className="text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.12] font-bold tracking-[-0.01em] mb-4 text-balance">
            Pre nego što dođete
          </h2>

          <div className="divide-y divide-[#2E3128] border-b border-[#2E3128]">
            {STUDIO_FAQ.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left font-semibold text-[17px] text-[#F4F5EF] hover:text-[#C8F03C] transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#B5B9AA] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C8F03C]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-[#D6D9CC] leading-[1.7] mt-3 pr-6">{item.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. KONTAKT I LOKACIJA + BREVO FORMA */}
      <section id="kontakt" className="py-14 sm:py-24">
        <div
          id="prijava"
          className="max-w-[1200px] mx-auto px-6 flex flex-wrap gap-8 lg:gap-12 items-start scroll-mt-20"
        >
          {/* Left column: Address, Hours, Parking, Actions */}
          <div className="flex-1 min-w-[min(420px,100%)]">
            <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#C8F03C] mb-3.5">
              Kontakt i lokacija
            </p>
            <h2 className="text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.12] font-bold tracking-[-0.01em] mb-4 text-balance">
              Besplatna konsultacija, merenje i probni trening
            </h2>
            <p className="text-base sm:text-[18px] leading-[1.6] text-[#D6D9CC] mb-6">
              Saznajte gde ste sada i koji program ima smisla za vas. Bez obaveze.
            </p>

            <div className="flex flex-col gap-4 mb-6">
              <div>
                <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#C8F03C] mb-0.5">
                  ADRESA
                </p>
                <p className="text-[#F4F5EF] text-base leading-[1.5]">
                  {CONTACT_INFO.address}
                  <br />
                  <span className="text-[#B5B9AA]">{CONTACT_INFO.addressNote}</span>
                </p>
              </div>

              <div>
                <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#C8F03C] mb-0.5">
                  RADNO VREME
                </p>
                <p className="text-[#F4F5EF] text-base leading-[1.5] tabular-nums">
                  {CONTACT_INFO.workingHours.weekdays}
                  <br />
                  {CONTACT_INFO.workingHours.saturdaySunday}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#C8F03C] mb-0.5">
                  PARKING
                </p>
                <p className="text-[#F4F5EF] text-base leading-[1.5]">{CONTACT_INFO.parking}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-full border-[1.5px] border-[#4A4D44] hover:border-[#C8F03C] text-[#F4F5EF] font-semibold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#C8F03C]" />
                <span>Pozovi {CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-full border-[1.5px] border-[#4A4D44] hover:border-[#C8F03C] text-[#F4F5EF] font-semibold transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 text-[#C8F03C]" />
                <span>Piši na Instagramu</span>
              </a>
              <a
                href={CONTACT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-full border-[1.5px] border-[#4A4D44] hover:border-[#C8F03C] text-[#F4F5EF] font-semibold transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 text-[#C8F03C]" />
                <span>Otvori u Google mapama</span>
              </a>
            </div>
          </div>

          {/* Right column: Brevo Form */}
          <div className="flex-1 min-w-[min(420px,100%)] w-full bg-[#16180F] border border-[#2E3128] rounded-[18px] p-6 sm:p-7">
            {!submitted ? (
              <form
                onSubmit={handleFormSubmit}
                aria-label="Prijava za konsultaciju"
                className="flex flex-col gap-3.5"
              >
                {submitError && (
                  <div className="p-3.5 rounded-xl bg-red-950/50 border border-red-500/40 text-xs text-red-200 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-semibold">{submitError}</p>
                      <p>
                        Možete nas pozvati direktno na{' '}
                        <a href={`tel:${CONTACT_INFO.phone}`} className="underline font-bold text-[#C8F03C]">
                          {CONTACT_INFO.phoneDisplay}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="ime" className="block text-sm font-medium text-[#D6D9CC] mb-1.5">
                    Ime i prezime
                  </label>
                  <input
                    ref={nameInputRef}
                    id="ime"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="npr. Jelena Petrović"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full min-h-[48px] rounded-xl border-[1.5px] border-[#3A3D33] focus:border-[#C8F03C] focus:outline-none bg-[#16180F] text-[#F4F5EF] placeholder:text-[#7F8475] text-base px-3.5 py-2.5 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="tel" className="block text-sm font-medium text-[#D6D9CC] mb-1.5">
                    Broj telefona
                  </label>
                  <input
                    id="tel"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="069 123 4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full min-h-[48px] rounded-xl border-[1.5px] border-[#3A3D33] focus:border-[#C8F03C] focus:outline-none bg-[#16180F] text-[#F4F5EF] placeholder:text-[#7F8475] text-base px-3.5 py-2.5 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="cilj" className="block text-sm font-medium text-[#D6D9CC] mb-1.5">
                    Glavni cilj
                  </label>
                  <select
                    id="cilj"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full min-h-[48px] rounded-xl border-[1.5px] border-[#3A3D33] focus:border-[#C8F03C] focus:outline-none bg-[#16180F] text-[#F4F5EF] text-base px-3.5 py-2.5 transition-colors"
                  >
                    {GOAL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="program" className="block text-sm font-medium text-[#D6D9CC] mb-1.5">
                    Program
                  </label>
                  <select
                    id="program"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full min-h-[48px] rounded-xl border-[1.5px] border-[#3A3D33] focus:border-[#C8F03C] focus:outline-none bg-[#16180F] text-[#F4F5EF] text-base px-3.5 py-2.5 transition-colors"
                  >
                    {BOOKING_SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="poruka" className="block text-sm font-medium text-[#D6D9CC] mb-1.5">
                    Napomena (opciono)
                  </label>
                  <textarea
                    id="poruka"
                    rows={3}
                    placeholder="Željeni dani, vreme treninga ili pitanje..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full min-h-[88px] rounded-xl border-[1.5px] border-[#3A3D33] focus:border-[#C8F03C] focus:outline-none bg-[#16180F] text-[#F4F5EF] placeholder:text-[#7F8475] text-base px-3.5 py-2.5 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[52px] px-7 rounded-full bg-[#C8F03C] hover:bg-[#E2FF7A] disabled:opacity-70 disabled:cursor-not-allowed text-[#0E0F0C] font-bold text-base transition-colors flex items-center justify-center gap-2 cursor-pointer mt-1"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Slanje prijave...</span>
                    </>
                  ) : (
                    <span>Zakaži besplatnu konsultaciju</span>
                  )}
                </button>

                <p className="text-[13px] text-[#B5B9AA]">
                  Javljamo se u roku od 24h radnim danima.
                </p>
              </form>
            ) : (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#C8F03C] text-[#0E0F0C] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-2xl font-bold text-[#F4F5EF]">Prijava je stigla!</h3>
                  <p className="text-sm text-[#D6D9CC] leading-relaxed max-w-sm mx-auto">
                    Hvala, <strong className="text-[#F4F5EF]">{name}</strong>. Javljamo se u roku od{' '}
                    <strong className="text-[#C8F03C]">24 sata</strong> radnim danima sa broja{' '}
                    <a
                      href={`tel:${CONTACT_INFO.phone}`}
                      className="underline font-semibold text-[#F4F5EF]"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                    .
                  </p>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full bg-[#C8F03C] hover:bg-[#E2FF7A] text-[#0E0F0C] font-bold text-sm transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>@newfitems.novapazova</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-full border border-[#4A4D44] hover:border-[#C8F03C] text-[#F4F5EF] font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Pošalji novu prijavu
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <InstagramReelModal reel={activeReel} onClose={() => setActiveReel(null)} />
    </div>
  );
};
