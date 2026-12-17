import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  CHAIRMAN_PROFILE,
  CORE_VALUES,
  GOVERNANCE_BODIES,
  MEDIA_ASSETS,
  PageRoute,
} from '../data/foundationData';
import { MediaFrame } from '../components/MediaFrame';
import { ChairmanPortraitFrame } from '../components/ChairmanPortraitFrame';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#FAF8F1] text-[#1C2520]">
      {/* Gradient Masthead */}
      <section className="relative overflow-hidden bg-waqf-gradient-dark text-[#FAF8F1] border-b border-[#C5A15B]/35">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 25%, rgba(197, 161, 91, 0.2), transparent 55%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-20">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#DFC285] mb-3">
            About Us
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold text-[#FAF8F1] leading-[1.08] tracking-[-0.03em] max-w-3xl">
            Enduring Waqf for Prophetic Scholarship
          </h1>
        </div>
      </section>

      {/* Foundation Background & Institutional Identity */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176B4D] mb-3">
                Background
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#124B35] leading-[1.12] tracking-[-0.03em] mb-5">
                From Seasonal Support to Perpetual Stewardship
              </h2>

              <p className="text-[15px] sm:text-base text-[#334139] leading-[1.75] max-w-prose">
                At-Ta&rsquo;leem Waqf Foundation replaces ad-hoc seasonal appeals with permanent
                Waqf stewardship—preserving endowment principal under Fiqh al-Waqf while funding
                books, Daurat Al-Hadeeth venues, and student welfare across Northern Nigeria.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <MediaFrame
                src={MEDIA_ASSETS.hadithLibrary}
                alt="Classical leather-bound Hadith volumes on carved wooden bookshelves beside a wooden bookstand"
                aspectClass="aspect-[4/3]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission Band */}
      <section className="py-16 lg:py-20 bg-[#F2EDE0] border-y border-[#E2DAC6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem>
              <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-7 sm:p-8 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#124B35] to-[#C5A15B]"
                />
                <h2 className="text-2xl font-semibold text-[#124B35] tracking-[-0.025em] mb-3">
                  Our Vision
                </h2>
                <p className="text-[15px] text-[#334139] leading-relaxed">
                  A self-sustaining Islamic endowment supporting Hadith scholarship and Daurat
                  Al-Hadeeth gatherings across all 19 Northern Nigerian states.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-7 sm:p-8 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#C5A15B] to-[#124B35]"
                />
                <h2 className="text-2xl font-semibold text-[#124B35] tracking-[-0.025em] mb-3">
                  Our Mission
                </h2>
                <p className="text-[15px] text-[#334139] leading-relaxed">
                  Preserve Waqf principal in Shariah-compliant vehicles while funding book subsidies,
                  venue readiness, and student welfare.
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176B4D] mb-3">
              Institutional Ethos
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#124B35] leading-[1.12] tracking-[-0.03em]">
              Four Foundational Core Values
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((value, index) => (
              <StaggerItem key={value.term}>
                <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-7 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#C5A15B] font-semibold mb-3 tabular-nums">
                      0{index + 1} · {value.arabicTransliteration}
                    </p>
                    <h3 className="text-xl font-semibold text-[#124B35] tracking-[-0.02em] mb-2.5">
                      {value.term}
                    </h3>
                    <p className="text-sm text-[#334139] leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Redesigned Gradient Chairman Leadership Spotlight */}
      <section className="pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-waqf-gradient-dark text-[#FAF8F1] border border-[#C5A15B]/35 shadow-institutional-lg">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 22% 36%, rgba(197, 161, 91, 0.24) 0%, transparent 52%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
            />
            <div className="relative z-10 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-4 max-w-xs mx-auto lg:max-w-none w-full">
                <ChairmanPortraitFrame size="compact" variant="dark-gradient" />
              </div>
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFC285] mb-2">
                  Leadership &amp; Scholarly Oversight
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold text-[#FAF8F1] tracking-[-0.025em] mb-2">
                  {CHAIRMAN_PROFILE.name}
                </h2>
                <p className="text-sm text-[#E8DFC8]/90 mb-5">
                  {CHAIRMAN_PROFILE.role} · {CHAIRMAN_PROFILE.organization}
                </p>
                <p className="text-[15px] sm:text-base text-[#FAF8F1]/86 leading-relaxed mb-7 max-w-2xl">
                  {CHAIRMAN_PROFILE.shortSummary}
                </p>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onNavigate('/chairman')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold bg-waqf-gradient-gold text-[#0D3626] transition-all min-h-[46px]"
                >
                  <span>Read Full Chairman&rsquo;s Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Governance Structure */}
      <section className="py-20 lg:py-24 bg-[#F2EDE0] border-t border-[#E2DAC6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176B4D] mb-2">
              Institutional Safeguards
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#124B35] leading-[1.12] tracking-[-0.03em]">
              Governance Structure
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {GOVERNANCE_BODIES.map((body) => (
              <StaggerItem key={body.id}>
                <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-7 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#C5A15B] font-semibold tracking-[0.14em] mb-2">
                      ORGAN {body.index}
                    </p>
                    <h3 className="text-xl font-semibold text-[#124B35] tracking-[-0.02em] mb-1">
                      {body.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#176B4D] pb-4 mb-4 border-b border-[#E2DAC6]">
                      {body.subtitle}
                    </p>
                    <ul className="space-y-2.5">
                      {body.responsibilities.map((resp) => (
                        <li key={resp} className="flex items-start gap-2.5 text-sm text-[#1C2520]">
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 bg-[#C5A15B] rotate-45 shrink-0"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal className="mt-10 pt-6 border-t border-[#E2DAC6] flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('/transparency')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#124B35] border-b-2 border-[#C5A15B] pb-1 hover:text-[#176B4D] transition-colors whitespace-nowrap"
            >
              <span>Review Accountability Standards</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
