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
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-20">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#DFC285] mb-3">
            Our Programmes
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold text-[#FAF8F1] leading-[1.08] tracking-[-0.03em] max-w-3xl">
            Four Pillars of Scholarship
          </h1>
        </div>
      </section>

      {/* Editorial Photography Diptych */}
      <section className="py-12 bg-[#F2EDE0] border-b border-[#E2DAC6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <MediaFrame
                src={MEDIA_ASSETS.hadithLibrary}
                alt="Classical Hadith books on cedar shelves with a carved wooden bookstand"
                aspectClass="aspect-[4/3]"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <MediaFrame
                src={MEDIA_ASSETS.daurahColonnade}
                alt="Peaceful stone arched study hall colonnade prepared with prayer mats for a Hadith gathering"
                aspectClass="aspect-[4/3]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Filter Bar & Pillar Cards */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-10 border-b border-[#E2DAC6]">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#124B35] tracking-[-0.025em]">
              Programme Pillars
            </h2>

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
                  <article className="rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-6 sm:p-9">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E2DAC6]">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#C5A15B] font-semibold mb-1">
                          Pillar {pillar.number}
                        </p>
                        <h3 className="text-2xl font-semibold text-[#124B35] tracking-[-0.025em]">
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
                        <span>Support Pillar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>

                    <p className="text-[15px] text-[#334139] leading-relaxed max-w-2xl mb-7">
                      {pillar.shortDescription}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#176B4D] mb-3">
                          Key Activities
                        </h4>
                        <ul className="space-y-2.5 text-sm text-[#334139] leading-relaxed">
                          {pillar.activities.slice(0, 3).map((item) => (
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
                        <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#176B4D] mb-3">
                          Beneficiaries
                        </h4>
                        <ul className="space-y-2.5 text-sm text-[#334139] leading-relaxed">
                          {pillar.beneficiaries.slice(0, 3).map((item) => (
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
