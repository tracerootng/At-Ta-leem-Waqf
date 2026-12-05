import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  DonationCategoryId,
  MEDIA_ASSETS,
  PageRoute,
  PROGRAMME_PILLARS,
} from '../data/foundationData';
import { MediaFrame } from '../components/MediaFrame';
import { EditorialDivider } from '../components/GeometricMotif';
import { haptic } from '../utils/haptics';
import { EDITORIAL_EASE, Reveal } from '../components/MotionPrimitives';

interface ProgrammesPageProps {
  onNavigate: (route: PageRoute, options?: { donationCategory?: DonationCategoryId }) => void;
}

export const ProgrammesPage: React.FC<ProgrammesPageProps> = ({ onNavigate }) => {
  const [selectedPillarId, setSelectedPillarId] = useState<string>('all');

  const visiblePillars =
    selectedPillarId === 'all'
      ? PROGRAMME_PILLARS
      : PROGRAMME_PILLARS.filter((p) => p.id === selectedPillarId);

  return (
    <div className="bg-[#FAF8F1] text-[#1C2520]">
      {/* Gradient Masthead */}
      <section className="relative overflow-hidden bg-waqf-gradient-dark text-[#FAF8F1] border-b border-[#C5A15B]/35">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 30%, rgba(197, 161, 91, 0.2), transparent 55%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-24">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#DFC285] mb-4">
            Strategic Pillars · Khidmatul &rsquo;Ilm
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#FAF8F1] leading-[1.08] tracking-[-0.03em] max-w-3xl mb-5">
            Four Pillars Sustaining Hadith Scholarship
          </h1>
          <p className="text-base sm:text-lg text-[#E8DFC8] leading-relaxed max-w-2xl">
            Every programme is designed to reinforce classical textual learning, strengthen host
            communities during Daurat Al-Hadeeth gatherings, and build perpetual Waqf self-reliance.
          </p>
        </div>
      </section>

      {/* Editorial Photography Diptych */}
      <section className="py-14 bg-[#F2EDE0] border-b border-[#E2DAC6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <MediaFrame
                src={MEDIA_ASSETS.hadithLibrary}
                alt="Classical Hadith books on cedar shelves with a carved wooden bookstand"
                caption="Pillar 01 — Subsidizing authentic classical Hadith compilations and establishing Waqf lending libraries."
                aspectClass="aspect-[4/3]"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <MediaFrame
                src={MEDIA_ASSETS.daurahColonnade}
                alt="Peaceful stone arched study hall colonnade prepared with prayer mats for a Hadith gathering"
                caption="Pillar 02 — Preparing dignified study venues, hospitality, and audio archiving for Daurat Al-Hadeeth."
                aspectClass="aspect-[4/3]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Filter Bar & Detailed Pillar Cards */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-12 border-b border-[#E2DAC6]">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#124B35] tracking-[-0.025em]">
                Detailed Programme Specifications
              </h2>
              <p className="text-sm text-[#334139] mt-1">
                Filter by pillar to review objectives, core activities, intended beneficiaries, and
                funding alignment.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter programme pillars"
              className="flex items-center gap-1 p-1.5 rounded-xl bg-[#F2EDE0] border border-[#E2DAC6] overflow-x-auto no-scrollbar max-w-full"
            >
              {[
                { id: 'all', label: 'All Pillars (4)' },
                ...PROGRAMME_PILLARS.map((p) => ({ id: p.id, label: `Pillar ${p.number}` })),
              ].map((tab) => {
                const selected = selectedPillarId === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      haptic.selection();
                      setSelectedPillarId(tab.id);
                    }}
                    className={`relative px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                      selected ? 'text-[#FAF8F1]' : 'text-[#334139] hover:text-[#124B35]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="pillar-filter-pill"
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-lg bg-[#124B35]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-12">
            {visiblePillars.map((pillar, idx) => (
              <React.Fragment key={pillar.id}>
                <Reveal>
                  <article className="rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-7 sm:p-10 lg:p-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-7 mb-8 border-b border-[#E2DAC6]">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#C5A15B] font-semibold mb-2">
                          Strategic Pillar {pillar.number} · {pillar.arabicSubtitle}
                        </p>
                        <h3 className="text-2xl sm:text-3xl font-semibold text-[#124B35] tracking-[-0.025em]">
                          {pillar.title}
                        </h3>
                      </div>
                      <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() => {
                          haptic.medium();
                          onNavigate('/donate', { donationCategory: pillar.donationCategoryId });
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#124B35] text-[#FAF8F1] hover:bg-[#176B4D] transition-colors self-start md:self-auto whitespace-nowrap min-h-[42px]"
                      >
                        <span>Support This Pillar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>

                    <p className="text-[15px] sm:text-base text-[#1C2520] leading-relaxed max-w-3xl mb-10">
                      {pillar.shortDescription}
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 pb-8 border-b border-[#E2DAC6]">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#176B4D] mb-4">
                          Strategic Objectives
                        </h4>
                        <ul className="space-y-3 text-sm text-[#334139] leading-relaxed">
                          {pillar.objectives.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 bg-[#C5A15B] rotate-45 shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#176B4D] mb-4">
                          Core Activities
                        </h4>
                        <ul className="space-y-3 text-sm text-[#334139] leading-relaxed">
                          {pillar.activities.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 bg-[#124B35] shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#176B4D] mb-4">
                          Intended Beneficiaries
                        </h4>
                        <ul className="space-y-3 text-sm text-[#334139] leading-relaxed">
                          {pillar.beneficiaries.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 bg-[#C5A15B] rotate-45 shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-6">
                      <p className="text-xs sm:text-sm text-[#334139]">
                        <strong className="font-semibold text-[#124B35]">
                          Funding Window Alignment:
                        </strong>{' '}
                        {pillar.fundingAlignment}
                      </p>
                    </div>
                  </article>
                </Reveal>
                {idx < visiblePillars.length - 1 && <EditorialDivider />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
