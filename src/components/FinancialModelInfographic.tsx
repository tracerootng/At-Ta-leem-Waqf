import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, BookOpenCheck } from 'lucide-react';
import { haptic } from '../utils/haptics';
import { EDITORIAL_EASE } from './MotionPrimitives';

type ModelPreset = 'general' | 'dedicated-waqf' | 'direct-daurah';

const PRESET_DATA: Record<
  ModelPreset,
  {
    label: string;
    waqfPercent: number;
    immediatePercent: number;
    summary: string;
  }
> = {
  general: {
    label: 'General Contribution',
    waqfPercent: 60,
    immediatePercent: 40,
    summary:
      'Every general gift strengthens both windows simultaneously: 60% builds the inviolable Perpetual Waqf Corpus while 40% funds active termly scholarship needs.',
  },
  'dedicated-waqf': {
    label: 'Dedicated Waqf Pledge',
    waqfPercent: 100,
    immediatePercent: 0,
    summary:
      '100% of a Dedicated Waqf Pledge is ring-fenced into the Perpetual Waqf Corpus. Principal is preserved permanently under Fiqh al-Waqf; only eligible returns are disbursed.',
  },
  'direct-daurah': {
    label: 'Direct Daurah Donation',
    waqfPercent: 0,
    immediatePercent: 100,
    summary:
      '100% of a Direct Daurah Donation flows immediately into upcoming Daurat Al-Hadeeth gatherings, subsidized classical texts, scholar hospitality, and student welfare.',
  },
};

const EXAMPLE_AMOUNTS = [5000, 10000, 20000, 50000];

export const FinancialModelInfographic: React.FC = () => {
  const [preset, setPreset] = useState<ModelPreset>('general');
  const [selectedPresetAmount, setSelectedPresetAmount] = useState<number | null>(10000);
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);
  const [customAmountRaw, setCustomAmountRaw] = useState<string>('');
  const customInputRef = useRef<HTMLInputElement | null>(null);

  const active = PRESET_DATA[preset];

  const parsedCustom = customAmountRaw.trim()
    ? Number(customAmountRaw.replace(/[^0-9]/g, ''))
    : 0;

  const effectiveAmount = isCustomMode
    ? Number.isFinite(parsedCustom) && parsedCustom > 0
      ? parsedCustom
      : 0
    : selectedPresetAmount ?? 10000;

  const waqfExample = Math.round((effectiveAmount * active.waqfPercent) / 100);
  const immediateExample = effectiveAmount - waqfExample;

  const handleSelectPreset = (amt: number) => {
    haptic.selection();
    setIsCustomMode(false);
    setSelectedPresetAmount(amt);
    setCustomAmountRaw('');
  };

  const handleEnableCustom = () => {
    haptic.selection();
    setIsCustomMode(true);
    setSelectedPresetAmount(null);
    window.setTimeout(() => customInputRef.current?.focus(), 30);
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/[^0-9]/g, '').replace(/^0+(?=\d)/, '');
    setIsCustomMode(true);
    setSelectedPresetAmount(null);
    setCustomAmountRaw(cleaned.slice(0, 10));
  };

  return (
    <div className="bg-[#FFFFFF] rounded-2xl border border-[#D9D0B8] shadow-institutional p-6 sm:p-10">
      {/* Interactive Mode Selector Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-[#D9D0B8]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#124B35] mb-1.5">
            Interactive Allocation Model
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#124B35] tracking-[-0.025em]">
            Two Complementary Funding Windows
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Contribution allocation model selector"
          className="flex items-center gap-1 p-1.5 rounded-xl bg-[#F2EDE0] border border-[#D9D0B8] overflow-x-auto no-scrollbar max-w-full"
        >
          {(Object.keys(PRESET_DATA) as ModelPreset[]).map((key) => {
            const isSelected = preset === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  haptic.selection();
                  setPreset(key);
                }}
                className={`relative px-3.5 sm:px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                  isSelected ? 'text-[#FFFFFF]' : 'text-[#334139] hover:text-[#124B35]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="financial-tab-pill"
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-lg bg-[#124B35]"
                  />
                )}
                <span className="relative z-10">{PRESET_DATA[key].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Visual Split Bar & Live Custom Amount Calculator */}
      <div className="py-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-mono mb-3 tabular-nums">
          <span className="font-bold text-[#124B35]">
            Perpetual Waqf Corpus · {active.waqfPercent}%
          </span>
          <span className="font-bold text-[#8A6721]">
            Immediate Termly Support · {active.immediatePercent}%
          </span>
        </div>

        <div
          className="h-5 w-full rounded-full bg-[#F2EDE0] overflow-hidden flex p-0.5 border border-[#D9D0B8]"
          aria-label={`Allocation split: ${active.waqfPercent}% Perpetual Waqf Corpus and ${active.immediatePercent}% Immediate Termly Support`}
        >
          <motion.div
            initial={false}
            animate={{ width: `${active.waqfPercent}%` }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="h-full rounded-full bg-waqf-gradient-btn"
          />
          <motion.div
            initial={false}
            animate={{ width: `${active.immediatePercent}%` }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className={`h-full rounded-full bg-waqf-gradient-gold ${
              active.waqfPercent > 0 && active.immediatePercent > 0 ? 'ml-1' : ''
            }`}
          />
        </div>

        <p className="mt-5 text-[15px] sm:text-base text-[#334139] leading-relaxed max-w-3xl font-medium">
          {active.summary}
        </p>

        {/* Interactive Preset + Custom Amount Calculator */}
        <div className="mt-6 pt-6 border-t border-[#D9D0B8] space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#334139] mr-1">
                Preview Amount:
              </span>
              {EXAMPLE_AMOUNTS.map((amt) => {
                const isSelected = !isCustomMode && selectedPresetAmount === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => handleSelectPreset(amt)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors tabular-nums min-h-[38px] ${
                      isSelected
                        ? 'bg-[#124B35] text-[#FFFFFF]'
                        : 'bg-[#FAF8F1] text-[#124B35] border border-[#D9D0B8] hover:border-[#124B35]'
                    }`}
                  >
                    ₦{amt.toLocaleString('en-NG')}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleEnableCustom}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors min-h-[38px] ${
                  isCustomMode
                    ? 'bg-[#124B35] text-[#FFFFFF]'
                    : 'bg-[#FAF8F1] text-[#124B35] border border-[#124B35]/50 hover:border-[#124B35]'
                }`}
              >
                Custom Amount
              </button>
            </div>

            {isCustomMode && (
              <div className="relative w-full sm:w-64">
                <span
                  aria-hidden="true"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-[#124B35]"
                >
                  ₦
                </span>
                <input
                  ref={customInputRef}
                  type="text"
                  inputMode="numeric"
                  aria-label="Enter custom Naira amount to preview allocation"
                  value={customAmountRaw}
                  onChange={handleCustomChange}
                  placeholder="Enter any amount (e.g. 25000)"
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl font-mono text-base sm:text-sm font-semibold bg-[#FAF8F1] border-2 border-[#124B35] text-[#141D18] placeholder:text-[#5B6961] focus:bg-[#FFFFFF] tabular-nums"
                />
              </div>
            )}
          </div>

          <div className="rounded-xl bg-[#FAF8F1] border border-[#D9D0B8] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm font-mono tabular-nums">
            <span className="text-[#334139] font-semibold">
              {effectiveAmount > 0
                ? `Split for ₦${effectiveAmount.toLocaleString('en-NG')}:`
                : 'Enter any custom amount to calculate live split:'}
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-[#124B35] font-bold">
                Waqf Corpus: ₦{waqfExample.toLocaleString('en-NG')}
              </span>
              <span aria-hidden="true" className="text-[#8A6721]">·</span>
              <span className="text-[#8A6721] font-bold">
                Immediate Support: ₦{immediateExample.toLocaleString('en-NG')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Two Window Architectural Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6 border-t border-[#D9D0B8]">
        {/* Window 1 */}
        <div className="relative overflow-hidden rounded-xl bg-waqf-gradient-dark text-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between border border-[#C5A15B]/45 shadow-institutional">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-65"
          />
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#F0D594]">
                Window I · Capital Preserved
              </span>
              <ShieldCheck className="w-5 h-5 text-[#F0D594] shrink-0" aria-hidden="true" />
            </div>
            <h4 className="text-2xl font-bold text-[#FFFFFF] tracking-[-0.02em] mb-3">
              Perpetual Waqf Corpus
            </h4>
            <p className="font-mono text-xs sm:text-sm font-semibold text-[#F5EFE0] pb-4 mb-4 border-b border-[#FAF8F1]/20 tabular-nums">
              60% of General Contributions + 100% of Dedicated Waqf Pledges
            </p>
            <p className="text-[15px] text-[#F3EFE4] leading-relaxed">
              The Waqf principal is permanently preserved and never consumed for routine operational
              costs. Capital is placed exclusively in ethical, Shariah-compliant investments
              reviewed by the Shariah Advisory Council, with eligible net returns sustaining
              scholarly activities across generations.
            </p>
          </div>
          <p className="relative z-10 mt-6 pt-4 border-t border-[#FAF8F1]/20 text-xs font-semibold text-[#F0D594]">
            Governance Principle: Istidamah (Perpetual Continuity) &amp; Fiqh al-Waqf
          </p>
        </div>

        {/* Window 2 */}
        <div className="rounded-xl bg-[#FAF8F1] text-[#141D18] border border-[#D9D0B8] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#124B35]">
                Window II · Active Deployment
              </span>
              <BookOpenCheck className="w-5 h-5 text-[#124B35] shrink-0" aria-hidden="true" />
            </div>
            <h4 className="text-2xl font-bold text-[#124B35] tracking-[-0.02em] mb-3">
              Immediate Termly Support
            </h4>
            <p className="font-mono text-xs sm:text-sm font-semibold text-[#141D18] pb-4 mb-4 border-b border-[#D9D0B8] tabular-nums">
              40% of General Contributions + 100% of Direct Daurah Donations
            </p>
            <p className="text-[15px] text-[#334139] leading-relaxed">
              Deploys promptly to meet urgent scholarly needs during termly Daurat Al-Hadeeth
              gatherings—covering subsidized classical Hadith texts, indigent student book grants,
              venue readiness, scholar hospitality, feeding, travel support, and audio archiving.
            </p>
          </div>
          <p className="mt-6 pt-4 border-t border-[#D9D0B8] text-xs font-bold text-[#124B35]">
            Governance Principle: Khidmatul &rsquo;Ilm &amp; Post-Daurah Reconciliation
          </p>
        </div>
      </div>
    </div>
  );
};
