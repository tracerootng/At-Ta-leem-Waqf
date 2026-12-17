import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Download, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import {
  PageRoute,
  TRANSPARENCY_DOCUMENTS,
  TransparencyDocument,
} from '../data/foundationData';
import { downloadInstitutionalPdf } from '../utils/pdfGenerator';
import { haptic } from '../utils/haptics';
import { EDITORIAL_EASE, Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

interface TransparencyPageProps {
  onNavigate: (route: PageRoute) => void;
}

const REPORT_CATEGORIES = [
  'All Categories',
  'Financial Reports',
  'Annual Waqf Reports',
  'Daurah Expenditure Reports',
  'Book Subsidy Distribution Reports',
  'Endowment Updates',
] as const;

type ReportFilter = (typeof REPORT_CATEGORIES)[number];

export const TransparencyPage: React.FC<TransparencyPageProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<ReportFilter>('All Categories');
  const [lastDownloadedId, setLastDownloadedId] = useState<string | null>(null);

  const filteredDocs =
    activeCategory === 'All Categories'
      ? TRANSPARENCY_DOCUMENTS
      : TRANSPARENCY_DOCUMENTS.filter((doc) => doc.category === activeCategory);

  const handleDownloadPdf = (doc: TransparencyDocument) => {
    if (!doc.pdfBody) return;
    haptic.success();
    downloadInstitutionalPdf({
      filename: `${doc.referenceCode.toLowerCase()}-${doc.id}.pdf`,
      referenceCode: doc.referenceCode,
      documentTitle: doc.title,
      subtitle: `${doc.category} | ${doc.cycle}`,
      paragraphs: doc.pdfBody,
    });
    setLastDownloadedId(doc.id);
    window.setTimeout(() => setLastDownloadedId(null), 3000);
  };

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
            Transparency
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold text-[#FAF8F1] leading-[1.08] tracking-[-0.03em] max-w-3xl">
            Reports &amp; Accountability
          </h1>
        </div>
      </section>

      {/* Authentic Disclosure Notice */}
      <section className="bg-[#F2EDE0] border-b border-[#E2DAC6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-4 flex items-center gap-3">
          <ShieldCheck className="w-4 h-4 text-[#124B35] shrink-0" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-medium text-[#1C2520]">
            Verified reports are published after each cycle closes—never placeholder estimates.
          </p>
        </div>
      </section>

      {/* Filterable Document Archive */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#124B35] tracking-[-0.025em] mb-5">
              Documents &amp; Reports
            </h2>

            <div
              role="tablist"
              aria-label="Filter accountability reports by category"
              className="flex items-center gap-1.5 p-1.5 rounded-xl bg-[#F2EDE0] border border-[#E2DAC6] overflow-x-auto no-scrollbar sm:flex-wrap"
            >
              {REPORT_CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      haptic.selection();
                      setActiveCategory(category);
                    }}
                    className={`relative px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                      selected ? 'text-[#FAF8F1]' : 'text-[#334139] hover:text-[#124B35]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="transparency-filter-pill"
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-lg bg-[#124B35]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional divide-y divide-[#E2DAC6] overflow-hidden">
            {filteredDocs.map((doc) => {
              const isPublished = doc.status === 'published-charter';
              const justDownloaded = lastDownloadedId === doc.id;

              return (
                <div
                  key={doc.id}
                  className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center hover:bg-[#FAF8F1]/60 transition-colors"
                >
                  <div className="lg:col-span-3">
                    <p className="font-mono text-xs text-[#124B35] font-semibold tabular-nums">
                      {doc.referenceCode}
                    </p>
                    <p className="text-xs text-[#334139] mt-0.5">{doc.cycle}</p>
                  </div>

                  <div className="lg:col-span-6">
                    <h3 className="text-lg font-semibold text-[#124B35] tracking-[-0.015em]">
                      {doc.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-3 flex items-center lg:justify-end">
                    {isPublished ? (
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() => handleDownloadPdf(doc)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#124B35] text-[#FAF8F1] hover:bg-[#176B4D] transition-colors whitespace-nowrap min-h-[40px]"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{justDownloaded ? 'Downloaded' : 'Download PDF'}</span>
                      </motion.button>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-[#334139] bg-[#F2EDE0] border border-[#E2DAC6] whitespace-nowrap">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Forthcoming</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: 'Segregated Fund Tracking',
                detail: 'Waqf Corpus pledges kept separate from operational expenses.',
              },
              {
                title: 'Post-Daurah Vouching',
                detail: 'Itemized receipts and distribution logs verified per gathering.',
              },
              {
                title: 'Shariah Oversight',
                detail: 'Annual Fiqh al-Waqf compliance review by the Advisory Council.',
              },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-6">
                  <h3 className="text-lg font-semibold text-[#124B35] tracking-[-0.02em] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#334139] leading-relaxed">{item.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal className="mt-10 pt-6 border-t border-[#E2DAC6] flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#124B35] border-b-2 border-[#C5A15B] pb-1 hover:text-[#176B4D] transition-colors whitespace-nowrap"
            >
              <span>Contact Secretariat</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
