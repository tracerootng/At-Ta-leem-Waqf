import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Download, ShieldCheck, BookOpenCheck } from 'lucide-react';
import {
  BANK_DETAILS,
  DONATION_CATEGORIES,
  DonationCategoryId,
  SUGGESTED_AMOUNTS,
} from '../data/foundationData';
import { copyTextToClipboard } from '../utils/clipboard';
import { haptic } from '../utils/haptics';
import { activePaymentAdapter, formatNaira } from '../utils/paymentGateway';
import { downloadInstitutionalPdf } from '../utils/pdfGenerator';
import { EditorialDivider, WaqfEmblem } from '../components/GeometricMotif';
import { Reveal } from '../components/MotionPrimitives';

interface DonatePageProps {
  initialCategory?: DonationCategoryId;
}

export const DonatePage: React.FC<DonatePageProps> = ({
  initialCategory = 'general-waqf',
}) => {
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<DonationCategoryId>(initialCategory);
  const [selectedPreset, setSelectedPreset] = useState<number | null>(10000);
  const [isCustomSelected, setIsCustomSelected] = useState<boolean>(false);
  const [customAmountInput, setCustomAmountInput] = useState<string>('');
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [copiedNarration, setCopiedNarration] = useState(false);
  const [slipDownloaded, setSlipDownloaded] = useState(false);
  const customInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setSelectedCategoryId(initialCategory);
  }, [initialCategory]);

  const activeCategory =
    DONATION_CATEGORIES.find((c) => c.id === selectedCategoryId) ?? DONATION_CATEGORIES[0];

  const parsedCustom = customAmountInput.trim()
    ? Number(customAmountInput.replace(/[^0-9]/g, ''))
    : null;

  const effectiveAmount = isCustomSelected
    ? parsedCustom !== null && Number.isFinite(parsedCustom) && parsedCustom > 0
      ? parsedCustom
      : null
    : selectedPreset;

  const waqfShare =
    effectiveAmount !== null
      ? Math.round((effectiveAmount * activeCategory.waqfPercent) / 100)
      : null;
  const immediateShare =
    effectiveAmount !== null && waqfShare !== null ? effectiveAmount - waqfShare : null;

  const handlePresetClick = (amount: number) => {
    haptic.selection();
    setIsCustomSelected(false);
    setSelectedPreset(amount);
    setCustomAmountInput('');
  };

  const handleCustomButtonClick = () => {
    haptic.selection();
    setIsCustomSelected(true);
    setSelectedPreset(null);
    window.setTimeout(() => customInputRef.current?.focus(), 30);
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value
      .replace(/[^0-9]/g, '')
      .replace(/^0+(?=\d)/, '')
      .slice(0, 10);
    setIsCustomSelected(true);
    setSelectedPreset(null);
    setCustomAmountInput(cleaned);
  };

  const handleCopyAccount = async () => {
    const ok = await copyTextToClipboard(BANK_DETAILS.accountNumber);
    if (ok) {
      haptic.success();
      setCopiedAccount(true);
      window.setTimeout(() => setCopiedAccount(false), 3000);
    }
  };

  const handleCopyNarration = async () => {
    const ok = await copyTextToClipboard(activeCategory.narrationCode);
    if (ok) {
      haptic.success();
      setCopiedNarration(true);
      window.setTimeout(() => setCopiedNarration(false), 2600);
    }
  };

  const handleDownloadTransferSlip = () => {
    haptic.success();
    const instruction = activePaymentAdapter.prepareContribution({
      categoryId: activeCategory.id,
      amountNgn: effectiveAmount,
      narration: activeCategory.narrationCode,
    });

    downloadInstitutionalPdf({
      filename: `at-taleem-waqf-transfer-slip-${activeCategory.id}.pdf`,
      referenceCode: instruction.referenceId,
      documentTitle: 'Manual Bank Transfer Reference Slip',
      subtitle: `${activeCategory.title} | ${BANK_DETAILS.bankName}`,
      paragraphs: [
        '1. OFFICIAL FOUNDATION BANK DETAILS',
        `Bank: ${instruction.bankName} (${BANK_DETAILS.bankingStandard})`,
        `Account Name: ${instruction.accountName}`,
        `Account Number: ${instruction.accountNumber}`,
        '',
        '2. SELECTED CONTRIBUTION DESIGNATION',
        `Category: ${activeCategory.title}`,
        `Suggested Transfer Narration: ${instruction.suggestedNarration}`,
        `Intended Amount: ${instruction.amountFormatted}`,
        `Allocation Window: ${activeCategory.windowSummary}`,
        '',
        '3. TRANSFER INSTRUCTIONS',
        'Complete your transfer via your banking app, USSD, or bank branch using the official Jaiz Bank details above. Include the suggested transfer narration so our Finance & Reconciliation team allocates your contribution accurately.',
        '',
        'Notice: This reference slip is for manual bank transfer guidance only and is not an automated payment receipt.',
      ],
    });

    setSlipDownloaded(true);
    window.setTimeout(() => setSlipDownloaded(false), 3000);
  };

  return (
    <div className="bg-[#FAF8F1] text-[#141D18]">
      {/* Gradient Masthead */}
      <section className="relative overflow-hidden bg-waqf-gradient-dark text-[#FFFFFF] border-b border-[#C5A15B]/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 30%, rgba(223, 194, 133, 0.24), transparent 55%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#F0D594] mb-3">
            Direct Bank Transfer · Sadaqah Jariyah
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#FFFFFF] leading-[1.08] tracking-[-0.03em] max-w-3xl mb-4">
            Contribute to At-Ta&rsquo;leem Waqf Foundation
          </h1>
          <p className="text-base sm:text-lg text-[#F3EFE4] font-medium leading-relaxed max-w-2xl">
            Contributions are open-amount with no minimum or maximum restrictions. Every transfer is
            received directly into the Foundation&rsquo;s official non-interest Jaiz Bank account.
          </p>
        </div>
      </section>

      {/* Primary Donation Workspace */}
      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* LEFT COLUMN (7 cols): Premium Gradient Jaiz Bank Card + Transfer Guide */}
            <div className="lg:col-span-7 space-y-8">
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
                          Official Endowment Account
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-[-0.02em]">
                          AT-TA&rsquo;LEEM WAQF FOUNDATION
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
                                <span>Copied 0030765502</span>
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
                            Account number 0030765502 has been copied to your clipboard.
                          </motion.p>
                        )}
                      </div>
                    </dl>

                    {/* Narration & Printable Slip Row */}
                    <div className="mt-7 pt-6 border-t border-[#FAF8F1]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-[#F3EFE4] mb-1">
                          Suggested Bank Transfer Narration ({activeCategory.shortLabel}):
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono text-sm font-bold text-[#F0D594]">
                            {activeCategory.narrationCode}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyNarration}
                            className="text-xs font-bold underline underline-offset-4 text-[#FFFFFF] hover:text-[#F0D594] transition-colors"
                          >
                            {copiedNarration ? 'Narration Copied' : 'Copy Narration'}
                          </button>
                        </div>
                      </div>

                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={handleDownloadTransferSlip}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border border-[#FAF8F1]/45 text-[#FFFFFF] hover:border-[#F0D594] hover:text-[#F0D594] transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>
                          {slipDownloaded ? 'Slip Downloaded' : 'Download Transfer Slip PDF'}
                        </span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Step-by-step manual transfer instructions */}
              <Reveal delay={0.08}>
                <div className="rounded-2xl bg-[#FFFFFF] border border-[#D9D0B8] shadow-institutional p-7 sm:p-9">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#124B35] font-bold mb-2">
                    Manual Bank Transfer Process
                  </p>
                  <h3 className="text-2xl font-bold text-[#124B35] tracking-[-0.02em] mb-3">
                    How to Complete Your Contribution
                  </h3>
                  <p className="text-[15px] text-[#334139] leading-relaxed mb-7 font-medium">
                    Contributions are currently completed via direct bank transfer into our Jaiz
                    Bank account—ensuring zero third-party card deductions so 100% of your intended
                    gift reaches the Foundation.
                  </p>

                  <ol className="divide-y divide-[#D9D0B8] border-y border-[#D9D0B8]">
                    {[
                      {
                        step: 'STEP 01',
                        title: 'Choose Your Purpose & Intended Amount',
                        desc: 'Select a contribution category and any preset or custom amount on this page to see how your gift is routed between the Perpetual Waqf Corpus and Immediate Termly Support.',
                      },
                      {
                        step: 'STEP 02',
                        title: 'Copy the Jaiz Bank Account Number',
                        desc: "Copy 0030765502 and confirm the account displays as AT-TA'LEEM WAQF FOUNDATION in your banking app before confirming.",
                      },
                      {
                        step: 'STEP 03',
                        title: 'Include Your Purpose Narration',
                        desc: `Enter ${activeCategory.narrationCode} in your bank's transfer narration field so our treasury accurately honours your designation (Shart al-Waqif).`,
                      },
                      {
                        step: 'STEP 04',
                        title: 'Complete Transfer & Retain Receipt',
                        desc: 'Execute the transfer via any Nigerian bank app, USSD channel, or bank branch and retain your bank receipt for personal records.',
                      },
                    ].map((row) => (
                      <li key={row.step} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <span className="sm:col-span-2 font-mono text-xs text-[#8A6721] font-bold">
                          {row.step}
                        </span>
                        <div className="sm:col-span-10">
                          <p className="text-[15px] font-bold text-[#124B35] mb-1">{row.title}</p>
                          <p className="text-sm sm:text-[15px] text-[#334139] leading-relaxed">
                            {row.desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            </div>

            {/* RIGHT COLUMN (5 cols): Interactive Category & Open-Amount Planner */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#D9D0B8] shadow-institutional p-6 sm:p-8 space-y-8">
                {/* Step A: Donation Categories */}
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#124B35] font-bold mb-1.5">
                    1 · Select Contribution Purpose
                  </p>
                  <h3 className="text-2xl font-bold text-[#124B35] tracking-[-0.02em] mb-4">
                    Donation Categories
                  </h3>

                  <div className="space-y-2.5" role="radiogroup" aria-label="Donation Categories">
                    {DONATION_CATEGORIES.map((category) => {
                      const isSelected = category.id === activeCategory.id;
                      return (
                        <motion.button
                          whileTap={{ scale: 0.99 }}
                          key={category.id}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => {
                            haptic.selection();
                            setSelectedCategoryId(category.id);
                          }}
                          className={`w-full text-left p-4 rounded-xl border transition-all ${
                            isSelected
                              ? 'bg-waqf-gradient-btn text-[#FFFFFF] border-[#124B35] shadow-sm'
                              : 'bg-[#FAF8F1] text-[#141D18] border-[#D9D0B8] hover:border-[#124B35]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[15px] font-bold">{category.title}</span>
                            <span
                              className={`font-mono text-[11px] font-bold shrink-0 ${
                                isSelected ? 'text-[#F0D594]' : 'text-[#124B35]'
                              }`}
                            >
                              {category.waqfPercent > 0 && category.immediatePercent > 0
                                ? '60 / 40 Split'
                                : category.waqfPercent === 100
                                ? '100% Waqf'
                                : '100% Direct'}
                            </span>
                          </div>
                          <p
                            className={`text-xs sm:text-[13px] leading-relaxed ${
                              isSelected ? 'text-[#F3EFE4]' : 'text-[#334139]'
                            }`}
                          >
                            {category.description}
                          </p>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Step B: Open-Amount Selector with Explicit Custom Amount Option */}
                <div className="pt-6 border-t border-[#D9D0B8]">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#124B35] font-bold mb-1.5">
                    2 · Plan Your Amount
                  </p>
                  <h3 className="text-2xl font-bold text-[#124B35] tracking-[-0.02em] mb-1.5">
                    Open-Amount Contribution
                  </h3>
                  <p className="text-xs sm:text-sm text-[#334139] leading-relaxed mb-5 font-medium">
                    Choose a suggested amount or select <strong>Custom Amount</strong> to enter any
                    figure. No minimum or maximum restrictions.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-4">
                    {SUGGESTED_AMOUNTS.map((amount) => {
                      const active = !isCustomSelected && selectedPreset === amount;
                      return (
                        <motion.button
                          whileTap={{ scale: 0.96 }}
                          key={amount}
                          type="button"
                          onClick={() => handlePresetClick(amount)}
                          className={`py-2.5 px-2 rounded-xl text-sm font-mono font-bold border transition-all tabular-nums min-h-[46px] ${
                            active
                              ? 'bg-[#124B35] text-[#FFFFFF] border-[#124B35] shadow-sm'
                              : 'bg-[#FAF8F1] text-[#124B35] border-[#D9D0B8] hover:border-[#124B35]'
                          }`}
                        >
                          {formatNaira(amount)}
                        </motion.button>
                      );
                    })}

                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={handleCustomButtonClick}
                      className={`col-span-2 sm:col-span-3 py-2.5 px-4 rounded-xl text-sm font-bold border transition-all min-h-[46px] ${
                        isCustomSelected
                          ? 'bg-[#124B35] text-[#FFFFFF] border-[#124B35] shadow-sm'
                          : 'bg-[#FAF8F1] text-[#124B35] border-[#124B35]/55 hover:border-[#124B35]'
                      }`}
                    >
                      Custom Amount (Enter Any NGN Figure)
                    </motion.button>
                  </div>

                  <div>
                    <label
                      htmlFor="custom-donation-amount"
                      className="block text-xs font-bold text-[#141D18] mb-1.5"
                    >
                      Custom Amount (NGN)
                    </label>
                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-[#124B35]"
                      >
                        ₦
                      </span>
                      <input
                        ref={customInputRef}
                        id="custom-donation-amount"
                        type="text"
                        inputMode="numeric"
                        value={customAmountInput}
                        onFocus={() => setIsCustomSelected(true)}
                        onChange={handleCustomAmountChange}
                        placeholder="Type any amount (e.g. 15000, 100000)"
                        className={`w-full pl-9 pr-4 py-3 rounded-xl font-mono text-base sm:text-sm font-bold bg-[#FAF8F1] text-[#141D18] placeholder:text-[#5B6961] focus:bg-[#FFFFFF] tabular-nums transition-colors ${
                          isCustomSelected
                            ? 'border-2 border-[#124B35]'
                            : 'border border-[#D9D0B8] focus:border-[#124B35]'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Step C: Live Allocation Breakdown */}
                <div className="pt-6 border-t border-[#D9D0B8]">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#124B35] font-bold mb-3">
                    3 · How Your Gift Is Allocated
                  </p>

                  <div className="rounded-xl bg-[#FAF8F1] border border-[#D9D0B8] p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs sm:text-sm text-[#334139]">
                      <span className="font-medium">Selected Category</span>
                      <span className="font-bold text-[#124B35]">{activeCategory.shortLabel}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs sm:text-sm text-[#334139]">
                      <span className="font-medium">Planned Contribution</span>
                      <span className="font-mono font-bold text-[#124B35] tabular-nums">
                        {effectiveAmount !== null ? formatNaira(effectiveAmount) : 'Open Amount'}
                      </span>
                    </div>

                    <div className="pt-3 border-t border-[#D9D0B8] space-y-2">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-medium text-[#141D18]">
                          Perpetual Waqf Corpus ({activeCategory.waqfPercent}%)
                        </span>
                        <span className="font-mono font-bold text-[#124B35] tabular-nums">
                          {waqfShare !== null
                            ? formatNaira(waqfShare)
                            : `${activeCategory.waqfPercent}%`}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-medium text-[#141D18]">
                          Immediate Termly Support ({activeCategory.immediatePercent}%)
                        </span>
                        <span className="font-mono font-bold text-[#8A6721] tabular-nums">
                          {immediateShare !== null
                            ? formatNaira(immediateShare)
                            : `${activeCategory.immediatePercent}%`}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <EditorialDivider className="my-16 lg:my-20" />

          {/* Perpetual Waqf vs Direct Operational Donations */}
          <Reveal>
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#124B35] font-bold mb-2">
                Fiqh al-Waqf Guidance
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#124B35] leading-[1.12] tracking-[-0.025em] mb-3">
                Understanding Perpetual Waqf vs. Direct Operational Donations
              </h2>
              <p className="text-base text-[#334139] leading-relaxed font-medium">
                Both forms of generosity are essential to sustaining classical Hadith education
                across Northern Nigeria, serving distinct complementary roles under Islamic endowment
                principles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#D9D0B8] shadow-institutional p-7 sm:p-8">
                <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#D9D0B8]">
                  <h3 className="text-xl font-bold text-[#124B35] tracking-[-0.015em]">
                    Perpetual Waqf Contributions
                  </h3>
                  <ShieldCheck className="w-5 h-5 text-[#124B35] shrink-0" aria-hidden="true" />
                </div>
                <p className="text-[15px] text-[#334139] leading-relaxed mb-4">
                  A Waqf is an irrevocable charitable endowment whose principal capital is
                  permanently preserved. Under the Foundation&rsquo;s financial model, 100% of
                  Dedicated Waqf Contributions and 60% of General Waqf Contributions enter the
                  Perpetual Waqf Corpus.
                </p>
                <ul className="space-y-2.5 text-[15px] font-medium text-[#141D18]">
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 bg-[#C5A15B] rotate-45 shrink-0"
                    />
                    <span>
                      Principal capital is safeguarded and never consumed for routine expenses.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 bg-[#C5A15B] rotate-45 shrink-0"
                    />
                    <span>
                      Invested strictly in Shariah-compliant vehicles approved by the Shariah
                      Advisory Council.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 bg-[#C5A15B] rotate-45 shrink-0"
                    />
                    <span>
                      Generates ongoing Sadaqah Jariyah returns to fund scholarship for future
                      generations.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-[#FFFFFF] border border-[#D9D0B8] shadow-institutional p-7 sm:p-8">
                <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#D9D0B8]">
                  <h3 className="text-xl font-bold text-[#124B35] tracking-[-0.015em]">
                    Direct Operational Donations
                  </h3>
                  <BookOpenCheck className="w-5 h-5 text-[#124B35] shrink-0" aria-hidden="true" />
                </div>
                <p className="text-[15px] text-[#334139] leading-relaxed mb-4">
                  Direct operational donations—including Direct Daurah Support, Islamic Book
                  Subsidy, Student Welfare, and the 40% immediate portion of General
                  Contributions—are deployed promptly to meet active termly scholarship needs.
                </p>
                <ul className="space-y-2.5 text-[15px] font-medium text-[#141D18]">
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 bg-[#124B35] shrink-0"
                    />
                    <span>
                      Immediately subsidizes classical Hadith volumes and grants free copies to
                      indigent students.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 bg-[#124B35] shrink-0"
                    />
                    <span>
                      Prepares Daurat Al-Hadeeth venues, scholar hospitality, audio archiving, and
                      student feeding.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 bg-[#124B35] shrink-0"
                    />
                    <span>
                      Accounted for through itemized post-Daurah reconciliations published in our
                      Transparency archive.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
