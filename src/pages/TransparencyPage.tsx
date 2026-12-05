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
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-24">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#DFC285] mb-4">
            Shaffafiyyah · Public Accountability Archive
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#FAF8F1] leading-[1.08] tracking-[-0.03em] max-w-3xl mb-5">
            Transparency, Reconciliations &amp; Endowment Reporting
          </h1>
          <p className="text-base sm:text-lg text-[#E8DFC8] leading-relaxed max-w-2xl">
            Every Naira entrusted to At-Ta&rsquo;leem Waqf Foundation is governed by Amanah. Access
            our published governance policy PDFs alongside our formal public reporting schedule.
          </p>
        </div>
      </section>

      {/* Authentic Disclosure Notice */}
      <section className="bg-[#F2EDE0] border-b border-[#E2DAC6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-center gap-4">
          <ShieldCheck className="w-5 h-5 text-[#124B35] shrink-0" aria-hidden="true" />
          <p className="text-sm text-[#1C2520] leading-relaxed">
            <strong className="font-semibold text-[#124B35]">
              Commitment to Authentic Disclosure:
            </strong>{' '}
            At-Ta&rsquo;leem Waqf Foundation does not publish placeholder donation totals, estimated
            audit balances, or fabricated financial statements. Audited financial reports,
            post-Daurah reconciliations, and book distribution registers will be published as
            verified PDF documents upon completion of each inaugural operational cycle.
          </p>
        </div>
      </section>

      {/* Filterable Document Archive */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#176B4D] mb-2">
              Public Document Register
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold text-[#124B35] tracking-[-0.025em] mb-6">
              Governance Charters &amp; Scheduled Public Reports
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
                  className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-[#FAF8F1]/60 transition-colors"
                >
                  <div className="lg:col-span-3">
                    <p className="font-mono text-xs text-[#124B35] font-semibold tabular-nums mb-1">
                      {doc.referenceCode}
                    </p>
                    <p className="text-xs font-medium text-[#334139]">{doc.category}</p>
                    <p className="text-xs text-[#334139] mt-0.5">{doc.cycle}</p>
                  </div>

                  <div className="lg:col-span-6">
                    <h3 className="text-xl font-semibold text-[#124B35] tracking-[-0.015em] mb-2">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-[#334139] leading-relaxed">{doc.summary}</p>
                  </div>

                  <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3">
                    <p
                      className={`text-xs font-mono ${
                        isPublished ? 'text-[#176B4D] font-semibold' : 'text-[#334139]'
                      }`}
                    >
                      {doc.statusLabel}
                    </p>

                    {isPublished ? (
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() => handleDownloadPdf(doc)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#124B35] text-[#FAF8F1] hover:bg-[#176B4D] transition-colors whitespace-nowrap min-h-[42px]"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{justDownloaded ? 'PDF Downloaded' : 'Download PDF'}</span>
                      </motion.button>
                    ) : (
                      <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-[#334139] bg-[#F2EDE0] border border-[#E2DAC6] whitespace-nowrap">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Awaiting Cycle Close</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <StaggerGrid className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                index: 'Control 01',
                title: 'Segregated Fund Tracking',
                detail:
                  'Dedicated Waqf pledges and the 60% perpetual allocation of General Contributions are recorded separately from immediate termly expenditure accounts so endowment capital is never eroded.',
              },
              {
                index: 'Control 02',
                title: 'Post-Daurah Vouching',
                detail:
                  'State Daurah Liaison Committees submit itemized expenditure receipts and student book distribution registers after each gathering for reconciliation prior to publication.',
              },
              {
                index: 'Control 03',
                title: 'Shariah Advisory Certification',
                detail:
                  'Annual Waqf reviews include formal jurisprudential confirmation from the Shariah Advisory Council verifying strict compliance with Fiqh al-Waqf and donor stipulations.',
              },
            ].map((item) => (
              <StaggerItem key={item.index}>
                <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#E2DAC6] shadow-institutional p-7">
                  <p className="font-mono text-xs text-[#C5A15B] font-semibold uppercase tracking-[0.14em] mb-3">
                    {item.index}
                  </p>
                  <h3 className="text-xl font-semibold text-[#124B35] tracking-[-0.02em] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#334139] leading-relaxed">{item.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal className="mt-14 pt-8 border-t border-[#E2DAC6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#334139]">
              Questions regarding our accounting policies or donor narration tracking?
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#124B35] border-b-2 border-[#C5A15B] pb-1 hover:text-[#176B4D] transition-colors whitespace-nowrap"
            >
              <span>Contact the Secretariat</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
