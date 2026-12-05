import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CHAIRMAN_PROFILE, PageRoute } from '../data/foundationData';
import { ChairmanPortraitFrame } from '../components/ChairmanPortraitFrame';
import { EditorialDivider } from '../components/GeometricMotif';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

interface ChairmanProfilePageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ChairmanProfilePage: React.FC<ChairmanProfilePageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#FAF8F1] text-[#1C2520]">
      {/* Gradient Monograph Masthead */}
      <section className="relative overflow-hidden bg-waqf-gradient-dark text-[#FAF8F1] border-b border-[#C5A15B]/35">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 30%, rgba(197, 161, 91, 0.22), transparent 55%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-20">
          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#DFC285] hover:text-[#FAF8F1] transition-colors mb-7"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to About &amp; Governance</span>
          </button>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFC285] mb-3">
            Leadership &amp; Scholarly Oversight · {CHAIRMAN_PROFILE.role}
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#FAF8F1] leading-[1.08] tracking-[-0.03em] max-w-4xl">
            {CHAIRMAN_PROFILE.name}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#E8DFC8]/90">
            {CHAIRMAN_PROFILE.role} · {CHAIRMAN_PROFILE.organization}
          </p>
        </div>
      </section>

      {/* Asymmetric Editorial Reading Canvas */}
      <section className="py-14 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sidebar displays first on mobile for immediate visual presence, sticky right on desktop */}
            <aside className="lg:col-span-5 xl:col-span-4 lg:order-2 lg:sticky lg:top-24 space-y-6">
              <Reveal>
                <ChairmanPortraitFrame size="monograph" />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-6 sm:p-7">
                  <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#176B4D] font-semibold pb-3.5 mb-4 border-b border-[#E2DAC6]">
                    Scholarly &amp; Fiduciary Summary
                  </h3>

                  <dl className="divide-y divide-[#E2DAC6] text-sm">
                    <div className="py-3">
                      <dt className="text-xs text-[#334139] mb-1">Appointment</dt>
                      <dd className="font-semibold text-[#124B35]">{CHAIRMAN_PROFILE.role}</dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs text-[#334139] mb-1">Primary Teaching Base</dt>
                      <dd className="font-medium text-[#1C2520]">
                        {CHAIRMAN_PROFILE.teachingBase}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs text-[#334139] mb-2">Foundational Texts Taught</dt>
                      <dd>
                        <ul className="space-y-1.5 text-[#124B35] font-medium">
                          {CHAIRMAN_PROFILE.coreTexts.map((text) => (
                            <li key={text} className="flex items-center gap-2 text-sm">
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 bg-[#C5A15B] rotate-45 shrink-0"
                              />
                              <span>{text}</span>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs text-[#334139] mb-1">Institutional Anchors</dt>
                      <dd className="text-[#1C2520]">
                        Amanah · Khidmatul &rsquo;Ilm · Istidamah · Fiqh al-Waqf
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 pt-5 border-t border-[#E2DAC6]">
                    <motion.button
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={() => onNavigate('/donate')}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-waqf-gradient-btn text-[#FAF8F1] transition-all min-h-[46px]"
                    >
                      <span>Support the Endowment</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </Reveal>
            </aside>

            {/* Main Biography Column (left on desktop) */}
            <article className="lg:col-span-7 xl:col-span-8 lg:order-1">
              <div className="max-w-prose">
                <Reveal>
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#176B4D] font-semibold mb-4">
                    Institutional Biography
                  </p>
                  <p className="text-base sm:text-[17px] text-[#1C2520] leading-[1.82] mb-10">
                    {CHAIRMAN_PROFILE.overviewParagraph}
                  </p>
                </Reveal>

                <EditorialDivider className="my-10" />

                {/* Section 1 */}
                <Reveal className="mb-12">
                  <section aria-labelledby="scholarly-leadership">
                    <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#C5A15B] font-semibold mb-2">
                      01 · Classical Instruction
                    </p>
                    <h2
                      id="scholarly-leadership"
                      className="text-2xl sm:text-3xl font-semibold text-[#124B35] tracking-[-0.025em] mb-5"
                    >
                      Scholarly Leadership &amp; Teaching
                    </h2>
                    <div className="space-y-5 text-[15px] sm:text-base text-[#1C2520] leading-[1.8]">
                      {CHAIRMAN_PROFILE.scholarlyLeadership.map((paragraph, idx) => (
                        <p key={idx} className={idx > 0 ? 'text-[#334139]' : ''}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                </Reveal>

                {/* Section 2 */}
                <Reveal className="mb-12">
                  <section aria-labelledby="public-service">
                    <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#C5A15B] font-semibold mb-2">
                      02 · Administration &amp; Shariah Governance
                    </p>
                    <h2
                      id="public-service"
                      className="text-2xl sm:text-3xl font-semibold text-[#124B35] tracking-[-0.025em] mb-5"
                    >
                      Public Service &amp; Institutional Governance
                    </h2>
                    <p className="text-[15px] sm:text-base text-[#334139] leading-[1.8] mb-6">
                      {CHAIRMAN_PROFILE.publicServiceIntro}
                    </p>

                    <StaggerGrid className="space-y-4">
                      {CHAIRMAN_PROFILE.publicAppointments.map((appointment) => (
                        <StaggerItem key={appointment.title}>
                          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] p-6 shadow-institutional">
                            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                              <h3 className="text-lg font-semibold text-[#124B35] tracking-[-0.015em]">
                                {appointment.title}
                              </h3>
                              <span className="text-xs font-mono text-[#176B4D] font-medium">
                                {appointment.period}
                              </span>
                            </div>
                            <p className="text-sm text-[#334139] leading-relaxed">
                              {appointment.detail}
                            </p>
                          </div>
                        </StaggerItem>
                      ))}
                    </StaggerGrid>
                  </section>
                </Reveal>

                {/* Section 3 */}
                <Reveal className="mb-12">
                  <section aria-labelledby="foundation-role">
                    <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#C5A15B] font-semibold mb-2">
                      03 · Fiduciary Stewardship
                    </p>
                    <h2
                      id="foundation-role"
                      className="text-2xl sm:text-3xl font-semibold text-[#124B35] tracking-[-0.025em] mb-5"
                    >
                      Role at At-Ta&rsquo;leem Waqf Foundation
                    </h2>
                    <div className="space-y-5 text-[15px] sm:text-base text-[#1C2520] leading-[1.8]">
                      {CHAIRMAN_PROFILE.foundationRole.map((paragraph, idx) => (
                        <p key={idx} className={idx > 0 ? 'text-[#334139]' : ''}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                </Reveal>

                {/* Pull Quote */}
                <Reveal>
                  <blockquote className="my-12 py-8 border-y border-[#C5A15B]/60 text-center">
                    <p className="text-xl sm:text-2xl font-medium text-[#124B35] tracking-[-0.02em] leading-snug">
                      &ldquo;A lasting endowment for the preservation of knowledge and the service of
                      generations.&rdquo;
                    </p>
                    <footer className="mt-3 text-xs font-mono uppercase tracking-[0.14em] text-[#334139]">
                      Guiding Institutional Principle · At-Ta&rsquo;leem Waqf Foundation
                    </footer>
                  </blockquote>
                </Reveal>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
