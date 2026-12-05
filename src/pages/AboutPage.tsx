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
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-24">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#DFC285] mb-4">
            About the Institution
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#FAF8F1] leading-[1.08] tracking-[-0.03em] max-w-3xl mb-5">
            An Enduring Waqf Architecture for Prophetic Scholarship
          </h1>
          <p className="text-base sm:text-lg text-[#E8DFC8] leading-relaxed max-w-2xl">
            At-Ta&rsquo;leem Waqf Foundation was conceived to anchor classical Hadith learning and
            Daurat Al-Hadeeth gatherings across Northern Nigeria on permanent, Shariah-governed
            institutional footing.
          </p>
        </div>
      </section>

      {/* Foundation Background & Institutional Identity */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176B4D] mb-3">
                Foundation Background &amp; Identity
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#124B35] leading-[1.12] tracking-[-0.03em] mb-6">
                From Seasonal Fundraising to Intergenerational Stewardship
              </h2>

              <div className="space-y-5 text-[15px] sm:text-base text-[#1C2520] leading-[1.8] max-w-prose">
                <p>
                  Across Northern Nigeria, termly Daurat Al-Hadeeth sessions have long served as
                  vital wellsprings of authentic Islamic instruction—uniting senior scholars,
                  mosque communities, and devoted Talabatul &rsquo;Ilm around classical Hadith
                  compilations. Yet year after year, host communities face recurring logistical
                  strain, rising book costs, and urgent student welfare gaps met largely through
                  ad-hoc seasonal appeals.
                </p>
                <p className="text-[#334139]">
                  At-Ta&rsquo;leem Waqf Foundation responds to this structural challenge by reviving
                  the classical Islamic institution of Waqf (perpetual charitable endowment). Rather
                  than consuming every donation in a single season, the Foundation systematically
                  preserves endowment principal under authentic Fiqh al-Waqf while maintaining an
                  active immediate window for pressing termly scholarship needs.
                </p>
                <p className="text-[#334139]">
                  Our institutional identity is non-partisan, scholarly, and fiduciary: we exist
                  exclusively to honour sacred knowledge, widen access to authentic Hadith texts,
                  and uphold transparent accountability before Allah and the Muslim community.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <MediaFrame
                src={MEDIA_ASSETS.hadithLibrary}
                alt="Classical leather-bound Hadith volumes on carved wooden bookshelves beside a wooden bookstand"
                caption="Classical Hadith compilations and structured textual study stand at the centre of the Foundation’s endowment mandate."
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
              <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-8 sm:p-10 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#124B35] to-[#C5A15B]"
                />
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#C5A15B] font-semibold mb-3">
                  Our Vision
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#124B35] tracking-[-0.025em] mb-4">
                  Knowledge Preserved for Every Generation
                </h2>
                <p className="text-[15px] text-[#334139] leading-relaxed">
                  A self-sustaining Islamic endowment institution supporting authentic Hadith
                  scholarship, well-resourced Daurat Al-Hadeeth gatherings, and dignified access to
                  classical Islamic literature across all 19 Northern Nigerian states.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-8 sm:p-10 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#C5A15B] to-[#124B35]"
                />
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#C5A15B] font-semibold mb-3">
                  Our Mission
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#124B35] tracking-[-0.025em] mb-4">
                  Structured Support Rooted in Fiqh al-Waqf
                </h2>
                <p className="text-[15px] text-[#334139] leading-relaxed">
                  To mobilize inclusive open-amount contributions and dedicated Waqf pledges,
                  preserve endowment principal in Shariah-compliant vehicles, and deploy eligible
                  returns and direct support toward book subsidies, venue readiness, and student
                  welfare with full public accountability.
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
                    <p className="font-mono text-xs text-[#C5A15B] font-semibold mb-4 tabular-nums">
                      0{index + 1} · {value.arabicTransliteration}
                    </p>
                    <h3 className="text-xl font-semibold text-[#124B35] tracking-[-0.02em] mb-1.5">
                      {value.term}
                    </h3>
                    <p className="text-xs font-semibold text-[#176B4D] mb-4">
                      {value.englishTitle}
                    </p>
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
          <Reveal className="max-w-3xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176B4D] mb-3">
              Institutional Safeguards
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#124B35] leading-[1.12] tracking-[-0.03em] mb-4">
              Governance Structure
            </h2>
            <p className="text-base text-[#334139] leading-relaxed">
              At-Ta&rsquo;leem Waqf Foundation operates through three distinct governance organs
              that separate fiduciary custody, Shariah jurisprudence, and local Daurah execution.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {GOVERNANCE_BODIES.map((body) => (
              <StaggerItem key={body.id}>
                <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs text-[#C5A15B] font-semibold tracking-[0.14em] mb-3">
                      ORGAN {body.index}
                    </p>
                    <h3 className="text-xl font-semibold text-[#124B35] tracking-[-0.02em] mb-1">
                      {body.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#176B4D] pb-4 mb-4 border-b border-[#E2DAC6]">
                      {body.subtitle}
                    </p>
                    <p className="text-sm text-[#334139] leading-relaxed mb-5">{body.mandate}</p>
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

          <Reveal className="mt-12 pt-8 border-t border-[#E2DAC6] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-[#334139] max-w-2xl">
              Interested in learning how these governance organs oversee funds and post-Daurah
              reconciliations?
            </p>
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
