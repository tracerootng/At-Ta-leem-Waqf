import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';
import {
  CHAIRMAN_PROFILE,
  CORE_VALUES,
  DonationCategoryId,
  PageRoute,
  PROGRAMME_PILLARS,
  STRATEGIC_TARGETS,
  UPCOMING_EVENTS,
} from '../data/foundationData';
import {
  loadCaptionOverrides,
  mergeGalleryWithOverrides,
  saveCaptionOverride,
} from '../utils/galleryCaptions';
import { haptic } from '../utils/haptics';
import { WaqfEmblem } from '../components/GeometricMotif';
import { FinancialModelInfographic } from '../components/FinancialModelInfographic';
import { ChairmanPortraitFrame } from '../components/ChairmanPortraitFrame';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { UpcomingEventsSection } from '../components/UpcomingEventsSection';
import {
  EDITORIAL_EASE,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

interface HomePageProps {
  onNavigate: (route: PageRoute, options?: { donationCategory?: DonationCategoryId }) => void;
}

const TRANSPARENCY_PILLARS = [
  {
    title: 'Financial Reporting',
    detail: 'Separate ledgers for the Perpetual Waqf Corpus and Immediate Support.',
  },
  {
    title: 'Annual Waqf Reports',
    detail: 'Yearly reviews of capital preservation, investments, and disbursements.',
  },
  {
    title: 'Post-Daurah Reconciliations',
    detail: 'Itemized post-gathering accounting compiled with State Liaison Committees.',
  },
  {
    title: 'Shariah Advisory Oversight',
    detail: 'Independent review ensuring compliance with Fiqh al-Waqf.',
  },
  {
    title: 'Responsible Fund Management',
    detail: 'Non-interest banking via Jaiz Bank overseen by the Board of Custodians.',
  },
];

const TARGET_BAR_SCALES = [30, 82, 22, 100];

const HERO_SLIDE_IDS = [
  'daurah-grand-assembly',
  'chairman-scholars-review',
  'packed-gathering-archiving',
  'council-visiting-scholars',
  'sanctuary-columns-rows',
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const prefersReduced = useReducedMotion();
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [sneakPeekIndex, setSneakPeekIndex] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [captionOverrides, setCaptionOverrides] = useState(() => loadCaptionOverrides());

  const featuredEvent = UPCOMING_EVENTS[0];
  const sneakPeekPhrases = featuredEvent?.sneakPeekPhrases ?? [];

  const galleryItems = useMemo(
    () => mergeGalleryWithOverrides(captionOverrides),
    [captionOverrides]
  );

  const heroSlides = useMemo(
    () =>
      HERO_SLIDE_IDS.map((id) => galleryItems.find((item) => item.id === id)).filter(
        (item): item is (typeof galleryItems)[number] => Boolean(item)
      ),
    [galleryItems]
  );

  const featuredGallery = galleryItems.slice(0, 5);
  const remainingGallery = galleryItems.slice(5);

  const handleSaveCaption = (itemId: string, title: string, caption: string) => {
    const updated = saveCaptionOverride(itemId, title, caption);
    setCaptionOverrides({ ...updated });
  };

  useEffect(() => {
    if (isHeroPaused || heroSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      setHeroSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isHeroPaused, heroSlides.length]);

  useEffect(() => {
    if (sneakPeekPhrases.length <= 1) return;
    const timer = window.setInterval(() => {
      setSneakPeekIndex((prev) => (prev + 1) % sneakPeekPhrases.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [sneakPeekPhrases.length]);

  const handleSneakPeekClick = () => {
    haptic.selection();
    const target = document.getElementById('upcoming-events');
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    } else {
      onNavigate('/events');
    }
  };

  const handlePrevSlide = () => {
    haptic.selection();
    setHeroSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNextSlide = () => {
    haptic.selection();
    setHeroSlideIndex((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <div className="bg-[#FAF8F1] text-[#141D18]">
      {/* CLEAN PHOTOGRAPHIC HERO WITH AUTO-SLIDING GALLERY BACKDROP */}
      <section
        onMouseEnter={() => setIsHeroPaused(true)}
        onMouseLeave={() => setIsHeroPaused(false)}
        className="relative bg-[#0B3021] text-[#FFFFFF] overflow-hidden border-b border-[#C5A15B]/40 min-h-[460px] sm:min-h-[560px] lg:min-h-[640px] flex flex-col justify-end"
      >
        {/* Auto-Sliding Archival Gallery Photography Backdrop (Preloaded Crossfade Stack) */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {heroSlides.map((slide, idx) => {
            const isCurrent = idx === heroSlideIndex;
            return (
              <img
                key={slide.id}
                src={slide.src}
                alt=""
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover ${slide.focalClass} transition-all ease-out ${
                  prefersReduced ? 'duration-300' : 'duration-[1200ms]'
                } ${
                  isCurrent
                    ? 'opacity-100 scale-100'
                    : prefersReduced
                    ? 'opacity-0 scale-100'
                    : 'opacity-0 scale-105'
                }`}
              />
            );
          })}

          {/* Subtle bottom-only gradient so hero photographs remain bright and clearly visible */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6, 26, 18, 0) 52%, rgba(6, 26, 18, 0.72) 100%)',
            }}
          />
        </div>

        {/* Simple Title + Animated Upcoming Sneak Peek + Minimal Slide Controls */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-7 pt-24 sm:pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="min-w-0 space-y-3">
            {sneakPeekPhrases.length > 0 && (
              <button
                type="button"
                onClick={handleSneakPeekClick}
                className="group relative inline-flex items-center gap-2.5 max-w-full overflow-hidden rounded-full bg-[#072017]/80 hover:bg-[#0B3021] border border-[#C5A15B]/55 px-3.5 py-1.5 text-left backdrop-blur-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D594]"
              >
                <span className="w-2 h-2 rounded-full bg-[#F0D594] animate-pulse shrink-0" />
                <div className="min-w-0 overflow-hidden h-5 flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={sneakPeekIndex}
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="block text-xs font-semibold tracking-[0.02em] text-[#FAF8F1] truncate"
                    >
                      {sneakPeekPhrases[sneakPeekIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#F0D594] shrink-0 transition-transform group-hover:translate-x-0.5" />
                {!prefersReduced && (
                  <motion.span
                    key={`progress-${sneakPeekIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 3.4, ease: 'linear' }}
                    style={{ transformOrigin: '0% 50%' }}
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[#F0D594]/80"
                  />
                )}
              </button>
            )}

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="text-2xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-[-0.03em] text-[#FFFFFF] drop-shadow-sm"
            >
              At-Ta&rsquo;leem Waqf Foundation
            </motion.h1>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
            {/* Slide progress indicators */}
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Hero background gallery slides"
            >
              {heroSlides.map((slide, idx) => {
                const isCurrent = idx === heroSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Show slide ${idx + 1}`}
                    onClick={() => {
                      haptic.selection();
                      setHeroSlideIndex(idx);
                    }}
                    className="py-1.5 focus:outline-none group"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? 'w-8 bg-[#F0D594]'
                          : 'w-2.5 bg-[#FAF8F1]/55 group-hover:bg-[#FAF8F1]/85'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous background photograph"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#C5A15B]/45 bg-[#0A2B1D]/75 hover:bg-[#124B35] text-[#FFFFFF] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next background photograph"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#C5A15B]/45 bg-[#0A2B1D]/75 hover:bg-[#124B35] text-[#FFFFFF] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* NEWS & UPCOMING PROGRAMMES */}
      <UpcomingEventsSection onNavigate={onNavigate} isHomePreview />

      {/* SECTION 01: ABOUT THE FOUNDATION */}
      <section className="py-20 lg:py-28 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#124B35] mb-3">
                01 · About the Foundation
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#124B35] leading-[1.12] tracking-[-0.03em] mb-6">
                Transforming Seasonal Support Into Perpetual Scholarship
              </h2>
              <p className="text-base text-[#334139] leading-relaxed mb-8 font-medium">
                At-Ta&rsquo;leem Waqf Foundation is a perpetual Islamic endowment built to sustain
                classical Hadith texts, Daurat Al-Hadeeth gatherings, and student welfare across
                Northern Nigeria.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 text-sm sm:text-[15px] font-bold text-[#124B35] hover:text-[#176B4D] border-b-2 border-[#C5A15B] pb-1 transition-colors"
              >
                <span>Read Institutional Overview &amp; Governance</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>

            <div className="lg:col-span-7 space-y-8">
              {/* Vision & Mission Modern Cards */}
              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <StaggerItem>
                  <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#D9D0B8] shadow-institutional p-7 relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-[3.5px] bg-waqf-progress-bar"
                    />
                    <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#8A6721] font-bold mb-3">
                      Vision
                    </p>
                    <h3 className="text-xl font-bold text-[#124B35] tracking-[-0.02em] mb-3">
                      Enduring Institutional Light
                    </h3>
                    <p className="text-[15px] text-[#334139] leading-relaxed">
                      A self-sustaining endowment preserving authentic Hadith scholarship across all
                      19 Northern Nigerian states.
                    </p>
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#D9D0B8] shadow-institutional p-7 relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-[3.5px] bg-waqf-gradient-gold"
                    />
                    <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#8A6721] font-bold mb-3">
                      Mission
                    </p>
                    <h3 className="text-xl font-bold text-[#124B35] tracking-[-0.02em] mb-3">
                      Accessible Texts &amp; Sustained Gatherings
                    </h3>
                    <p className="text-[15px] text-[#334139] leading-relaxed">
                      Subsidizing classical Hadith books, equipping Daurat Al-Hadeeth sessions, and
                      supporting indigent students.
                    </p>
                  </div>
                </StaggerItem>
              </StaggerGrid>

              {/* Core Values Clean Hairline Grid */}
              <Reveal delay={0.12} className="pt-2">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#124B35] mb-5">
                  Core Values
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                  {CORE_VALUES.map((val) => (
                    <div key={val.term} className="pb-5 border-b border-[#D9D0B8]">
                      <div className="flex flex-wrap items-baseline gap-2 mb-1.5">
                        <h3 className="text-lg font-bold text-[#124B35] tracking-[-0.015em]">
                          {val.term}
                        </h3>
                        <span className="text-xs font-semibold text-[#8A6721]">
                          · {val.arabicTransliteration}
                        </span>
                      </div>
                      <p className="text-[15px] text-[#334139] leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* REDESIGNED GRADIENT SECTION: LEADERSHIP & SCHOLARLY OVERSIGHT (CHAIRMAN) */}
      <section className="py-12 lg:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF8F1]">
        <Reveal className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-waqf-gradient-dark text-[#FFFFFF] border border-[#C5A15B]/45 shadow-institutional-lg">
            {/* Layered atmospheric radial gradients + geometric lattice */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 20% 35%, rgba(223, 194, 133, 0.25) 0%, transparent 52%), radial-gradient(circle at 88% 85%, rgba(23, 107, 77, 0.45) 0%, transparent 55%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
            />

            <div className="relative z-10 p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Portrait Column with Studio Gradient Frame */}
              <div className="lg:col-span-5 xl:col-span-4 max-w-xs sm:max-w-sm mx-auto lg:max-w-none w-full">
                <ChairmanPortraitFrame size="compact" variant="dark-gradient" />
              </div>

              {/* Editorial Biography Preview Column */}
              <div className="lg:col-span-7 xl:col-span-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F0D594] mb-3">
                  Leadership &amp; Scholarly Oversight
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#FFFFFF] leading-[1.1] tracking-[-0.03em] mb-2.5">
                  {CHAIRMAN_PROFILE.name}
                </h2>
                <p className="text-sm sm:text-base font-semibold text-[#F0D594] mb-6">
                  {CHAIRMAN_PROFILE.role} · {CHAIRMAN_PROFILE.organization}
                </p>

                <p className="text-[15px] sm:text-base text-[#F3EFE4] leading-relaxed mb-7 max-w-2xl font-medium">
                  {CHAIRMAN_PROFILE.shortSummary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 mb-8 border-y border-[#FAF8F1]/20 max-w-2xl">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F0D594] mb-1">
                      Primary Teaching Base
                    </p>
                    <p className="text-sm sm:text-[15px] font-semibold text-[#FFFFFF]">
                      {CHAIRMAN_PROFILE.teachingBase}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F0D594] mb-1">
                      Fiduciary Mandate
                    </p>
                    <p className="text-sm sm:text-[15px] font-semibold text-[#FFFFFF]">
                      Amanah · Khidmatul &rsquo;Ilm · Istidamah
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => onNavigate('/chairman')}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold bg-waqf-gradient-gold text-[#0A2B1D] shadow-md transition-all whitespace-nowrap min-h-[48px]"
                  >
                    <span>Read Full Biography</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>

                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F3EFE4] hover:text-[#F0D594] transition-colors py-2"
                  >
                    <span>View Governance Structure</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 02: OUR CORE PROGRAMMES */}
      <section className="py-20 lg:py-28 bg-[#F2EDE0] border-y border-[#D9D0B8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#124B35] mb-3">
                02 · Strategic Pillars
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#124B35] leading-[1.12] tracking-[-0.03em]">
                Our Core Programmes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/programmes')}
              className="inline-flex items-center gap-2 text-sm sm:text-[15px] font-bold text-[#124B35] border-b-2 border-[#C5A15B] pb-1 hover:text-[#176B4D] transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span>Explore Detailed Pillar Frameworks</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROGRAMME_PILLARS.map((pillar) => (
              <StaggerItem key={pillar.id}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  className="h-full rounded-2xl bg-[#FFFFFF] border border-[#D9D0B8] hover:border-[#C5A15B] shadow-institutional p-7 sm:p-9 flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-[#D9D0B8]">
                      <span className="font-mono text-xs tracking-[0.14em] text-[#8A6721] font-bold">
                        PILLAR {pillar.number}
                      </span>
                      <span className="text-xs font-semibold text-[#334139]">
                        {pillar.arabicSubtitle}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#124B35] tracking-[-0.02em] leading-snug mb-3">
                      {pillar.title}
                    </h3>

                    <p className="text-[15px] text-[#334139] leading-relaxed mb-6 font-medium">
                      {pillar.shortDescription}
                    </p>

                    <ul className="space-y-2.5 mb-8">
                      {pillar.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[15px] font-medium text-[#141D18]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 bg-[#C5A15B] rotate-45 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-[#D9D0B8] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('/programmes')}
                      className="text-xs font-bold uppercase tracking-[0.1em] text-[#124B35] hover:text-[#176B4D] transition-colors"
                    >
                      Programme Details
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('/donate', { donationCategory: pillar.donationCategoryId })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#124B35] hover:text-[#8A6721] transition-colors"
                    >
                      <span>Support Pillar</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 03: OUR IMPACT — STRATEGIC TARGETS */}
      <section className="py-20 lg:py-28 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#124B35] mb-3">
              03 · Strategic Plan Targets (Not Achieved Results)
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#124B35] leading-[1.12] tracking-[-0.03em] mb-4">
              Measured Expansion Across Northern Nigeria
            </h2>
            <p className="text-[15px] sm:text-base text-[#334139] leading-relaxed font-medium">
              Institutional targets from our strategic plan (not achieved outcomes). Verified
              results are published after each cycle.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STRATEGIC_TARGETS.map((item, idx) => (
              <StaggerItem key={item.id}>
                <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#D9D0B8] shadow-institutional p-7 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono text-[#124B35] uppercase tracking-[0.12em] font-bold mb-4">
                      {item.horizon}
                    </p>
                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="font-mono text-4xl font-bold text-[#124B35] tracking-tight tabular-nums">
                        {item.metric}
                      </span>
                      <span className="text-xs font-bold text-[#334139]">{item.unit}</span>
                    </div>

                    {/* Cross-browser sRGB visual horizon gauge */}
                    <div
                      aria-hidden="true"
                      className="h-2 w-full rounded-full bg-[#F2EDE0] overflow-hidden mb-4"
                    >
                      <motion.div
                        initial={prefersReduced ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.7, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                        style={{
                          width: `${TARGET_BAR_SCALES[idx] ?? 50}%`,
                          transformOrigin: '0% 50%',
                        }}
                        className="h-full rounded-full bg-waqf-progress-bar"
                      />
                    </div>

                    <h3 className="text-lg font-bold text-[#124B35] tracking-[-0.015em] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[15px] text-[#334139] leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 04: OUR FINANCIAL MODEL */}
      <section className="py-20 lg:py-28 bg-[#F2EDE0] border-y border-[#D9D0B8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#124B35] mb-3">
              04 · Our Financial Model
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#124B35] leading-[1.12] tracking-[-0.03em] mb-4">
              Balancing Immediate Scholarship Relief With Perpetual Capital
            </h2>
            <p className="text-base text-[#334139] leading-relaxed font-medium">
              A transparent two-window split preserving endowment principal while funding active
              Daurat Al-Hadeeth gatherings.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <FinancialModelInfographic />
          </Reveal>
        </div>
      </section>

      {/* SECTION 05: TRANSPARENCY & ACCOUNTABILITY */}
      <section className="py-20 lg:py-28 bg-[#FAF8F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-24">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#124B35] mb-3">
                05 · Shaffafiyyah &amp; Stewardship
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#124B35] leading-[1.12] tracking-[-0.03em] mb-5">
                Transparency &amp; Accountability Built Into Governance
              </h2>
              <p className="text-base text-[#334139] leading-relaxed mb-8 font-medium">
                Regular financial disclosures, post-Daurah reconciliations, and independent Shariah
                oversight—with zero estimated figures.
              </p>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => onNavigate('/transparency')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold border-2 border-[#124B35] text-[#124B35] hover:bg-[#124B35] hover:text-[#FFFFFF] transition-colors min-h-[48px]"
              >
                <span>Visit Transparency Archive</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Reveal>

            <StaggerGrid className="lg:col-span-7 divide-y divide-[#D9D0B8] border-y border-[#D9D0B8]">
              {TRANSPARENCY_PILLARS.map((item, idx) => (
                <StaggerItem key={item.title}>
                  <div className="py-6 px-3 -mx-3 rounded-xl hover:bg-[#FFFFFF]/85 transition-colors grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#8A6721] font-bold tabular-nums">
                        0{idx + 1}.
                      </span>
                      <h3 className="text-lg font-bold text-[#124B35] tracking-[-0.015em]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-7 text-[15px] text-[#334139] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* SECTION 06: GALLERY PREVIEW — MOMENTS FROM DAURAT AL-HADEETH */}
      <section className="py-20 lg:py-28 bg-[#F2EDE0] border-t border-[#D9D0B8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#124B35] mb-3">
                06 · Visual Archive · Daurat Al-Hadeeth
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#124B35] leading-[1.12] tracking-[-0.03em] mb-4">
                Inside the Gatherings of Sacred Knowledge
              </h2>
              <p className="text-[15px] sm:text-base text-[#334139] leading-relaxed font-medium">
                Candid moments from Daurat Al-Hadeeth gatherings across Northern Nigeria.
              </p>
            </div>

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold bg-waqf-gradient-btn text-[#FFFFFF] border border-[#C5A15B]/45 shadow-sm transition-all self-start lg:self-auto shrink-0 min-h-[48px]"
            >
              <Camera className="w-4 h-4 text-[#F0D594]" />
              <span>Explore Full Gallery ({galleryItems.length})</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Reveal>

          {/* Row 1: Asymmetric 12-Col Hero Diptych */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
            {/* Wide Anchor 01 */}
            <Reveal className="lg:col-span-7">
              <button
                type="button"
                onClick={() => {
                  haptic.light();
                  setLightboxIndex(0);
                }}
                aria-label={`View photograph ${featuredGallery[0].plateNumber}`}
                className="group relative w-full h-[300px] sm:h-[380px] lg:h-[430px] rounded-2xl overflow-hidden border border-[#D9D0B8] hover:border-[#C5A15B] shadow-institutional bg-[#0D3224] text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
              >
                <img
                  src={featuredGallery[0].src}
                  alt={featuredGallery[0].alt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${featuredGallery[0].focalClass} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                />
                <span className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#072017]/75 border border-[#C5A15B]/40 text-[#FFFFFF] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>
            </Reveal>

            {/* Portrait Feature 02 */}
            <Reveal delay={0.07} className="lg:col-span-5">
              <button
                type="button"
                onClick={() => {
                  haptic.light();
                  setLightboxIndex(1);
                }}
                aria-label={`View photograph ${featuredGallery[1].plateNumber}`}
                className="group relative w-full h-[340px] sm:h-[380px] lg:h-[430px] rounded-2xl overflow-hidden border border-[#D9D0B8] hover:border-[#C5A15B] shadow-institutional bg-[#0D3224] text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
              >
                <img
                  src={featuredGallery[1].src}
                  alt={featuredGallery[1].alt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${featuredGallery[1].focalClass} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                />
                <span className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#072017]/75 border border-[#C5A15B]/40 text-[#FFFFFF] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>
            </Reveal>
          </div>

          {/* Row 2: 3 Curated Photos + Full Archive Portal Card */}
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredGallery.slice(2, 5).map((item, idx) => (
              <StaggerItem key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    haptic.light();
                    setLightboxIndex(idx + 2);
                  }}
                  aria-label={`View photograph ${item.plateNumber}`}
                  className="group relative w-full h-full min-h-[255px] rounded-2xl overflow-hidden border border-[#D9D0B8] hover:border-[#C5A15B] shadow-institutional bg-[#0D3224] text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover ${item.focalClass} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                  />
                  <span className="absolute top-3.5 right-3.5 z-10 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#072017]/75 border border-[#C5A15B]/40 text-[#FFFFFF] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>
              </StaggerItem>
            ))}

            {/* Curated Dark Emerald Archive Portal Card */}
            <StaggerItem>
              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="group relative w-full h-full min-h-[255px] rounded-2xl overflow-hidden bg-waqf-gradient-dark text-[#FFFFFF] border border-[#C5A15B]/45 hover:border-[#F0D594] shadow-institutional p-5 sm:p-6 text-left flex flex-col justify-between transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
                />
                <div className="relative z-10">
                  {/* Mini contact-sheet preview of the remaining 5 plates */}
                  <div className="flex items-center -space-x-2.5 mb-5">
                    {remainingGallery.slice(0, 4).map((thumb) => (
                      <div
                        key={thumb.id}
                        className="w-11 h-11 rounded-xl overflow-hidden border-2 border-[#0A2B1D] shadow-md bg-[#072017]"
                      >
                        <img
                          src={thumb.src}
                          alt=""
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${thumb.focalClass}`}
                        />
                      </div>
                    ))}
                    <div className="w-11 h-11 rounded-xl border-2 border-[#0A2B1D] bg-[#C5A15B] text-[#0A2B1D] font-mono text-xs font-bold flex items-center justify-center shadow-md">
                      +{remainingGallery.length}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[#FFFFFF] leading-snug tracking-[-0.015em]">
                    View All {galleryItems.length} Photographs
                  </h3>
                </div>

                <div className="relative z-10 pt-4 mt-4 border-t border-[#FAF8F1]/20 flex items-center justify-between text-xs font-bold text-[#F0D594] group-hover:text-[#FFFFFF] transition-colors">
                  <span>Open Photo Gallery</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* FINAL DONATION CTA */}
      <section className="relative overflow-hidden bg-waqf-gradient-dark text-[#FFFFFF] border-t border-[#C5A15B]/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 25%, rgba(223, 194, 133, 0.24), transparent 60%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
        />
        <Reveal className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
          <WaqfEmblem className="w-8 h-8 text-[#F0D594] mx-auto mb-6" />
          <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#F0D594] mb-4">
            Sadaqah Jariyah · Open-Amount Endowment Giving
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#FFFFFF] leading-[1.08] tracking-[-0.03em] mb-5">
            Be Part of a Legacy That Continues to Give.
          </h2>
          <p className="text-base sm:text-lg text-[#F3EFE4] font-medium leading-relaxed max-w-2xl mx-auto mb-10">
            Your contribution today can help sustain Islamic scholarship and benefit generations of
            students of knowledge.
          </p>
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={() => onNavigate('/donate')}
            className="inline-flex items-center gap-3 px-9 py-4 rounded-xl text-sm sm:text-[15px] font-bold tracking-wide bg-waqf-gradient-gold text-[#0A2B1D] shadow-lg shadow-black/25 transition-all duration-150 min-h-[52px]"
          >
            <span>Donate Now</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </Reveal>
      </section>

      <GalleryLightbox
        items={galleryItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
        onSaveCaption={handleSaveCaption}
      />
    </div>
  );
};
