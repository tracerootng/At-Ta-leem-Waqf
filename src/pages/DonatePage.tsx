import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { BANK_DETAILS, DonationCategoryId } from '../data/foundationData';
import { copyTextToClipboard } from '../utils/clipboard';
import { haptic } from '../utils/haptics';
import { WaqfEmblem } from '../components/GeometricMotif';
import { Reveal } from '../components/MotionPrimitives';

interface DonatePageProps {
  initialCategory?: DonationCategoryId;
}

export const DonatePage: React.FC<DonatePageProps> = () => {
  const [copiedAccount, setCopiedAccount] = useState(false);

  const handleCopyAccount = async () => {
    const ok = await copyTextToClipboard(BANK_DETAILS.accountNumber);
    if (ok) {
      haptic.success();
      setCopiedAccount(true);
      window.setTimeout(() => setCopiedAccount(false), 3000);
    }
  };

  return (
    <div className="bg-[#FAF8F1] text-[#141D18]">
      {/* Simple Title Masthead */}
      <section className="relative overflow-hidden bg-waqf-gradient-dark text-[#FFFFFF] border-b border-[#C5A15B]/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <h1 className="text-3xl sm:text-5xl font-bold text-[#FFFFFF] leading-[1.08] tracking-[-0.03em]">
            Donate to At-Ta&rsquo;leem Waqf Foundation
          </h1>
        </div>
      </section>

      {/* Bank Transfer Details */}
      <section className="py-12 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-waqf-gradient-dark text-[#FFFFFF] border-2 border-[#C5A15B]/85 p-6 sm:p-10 shadow-institutional-lg">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 88% 15%, rgba(223, 194, 133, 0.24), transparent 50%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4 pb-6 mb-7 border-b border-[#C5A15B]/40">
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F0D594] mb-1.5">
                      Bank Transfer Details
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-[-0.02em]">
                      {BANK_DETAILS.accountName}
                    </h2>
                  </div>
                  <WaqfEmblem className="w-8 h-8 text-[#F0D594] shrink-0" />
                </div>

                <dl className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 items-baseline">
                    <dt className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#F0D594]">
                      Bank
                    </dt>
                    <dd className="sm:col-span-2 text-lg sm:text-xl font-bold tracking-tight text-[#FFFFFF]">
                      {BANK_DETAILS.bankName}
                      <span className="block text-xs font-semibold text-[#F3EFE4] mt-0.5">
                        {BANK_DETAILS.bankingStandard}
                      </span>
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 items-baseline pt-4 border-t border-[#FAF8F1]/20">
                    <dt className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#F0D594]">
                      Account Name
                    </dt>
                    <dd className="sm:col-span-2 text-base sm:text-lg font-bold text-[#FFFFFF]">
                      {BANK_DETAILS.accountName}
                    </dd>
                  </div>

                  <div className="pt-5 border-t border-[#FAF8F1]/20">
                    <dt className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#F0D594] mb-2.5">
                      Account Number
                    </dt>
                    <dd className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-[#072017] border border-[#C5A15B]/60 px-4 sm:px-5 py-4">
                      <span
                        data-testid="account-number-display"
                        className="font-mono text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.08em] sm:tracking-[0.12em] text-[#FFFFFF] tabular-nums"
                      >
                        {BANK_DETAILS.accountNumber}
                      </span>
                      <motion.button
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={handleCopyAccount}
                        aria-live="polite"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-waqf-gradient-gold text-[#0A2B1D] shadow-md transition-all whitespace-nowrap shrink-0 min-h-[46px]"
                      >
                        {copiedAccount ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Copied {BANK_DETAILS.accountNumber}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>Copy Account Number</span>
                          </>
                        )}
                      </motion.button>
                    </dd>
                    {copiedAccount && (
                      <motion.p
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        role="status"
                        className="mt-2.5 text-xs font-bold text-[#F0D594]"
                      >
                        Account number {BANK_DETAILS.accountNumber} has been copied to your clipboard.
                      </motion.p>
                    )}
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
