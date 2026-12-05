import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, ArrowUpRight } from 'lucide-react';
import { BANK_DETAILS, PageRoute } from '../data/foundationData';
import { copyTextToClipboard } from '../utils/clipboard';
import { haptic } from '../utils/haptics';
import { WaqfEmblem } from './GeometricMotif';
import { PWAInstallButton } from './PWAInstallButton';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(BANK_DETAILS.accountNumber);
    if (ok) {
      haptic.success();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const navClick = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    haptic.selection();
    onNavigate(route);
  };

  return (
    <footer className="relative overflow-hidden bg-waqf-gradient-footer text-[#FAF8F1] border-t border-[#C5A15B]/30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#FAF8F1]/20">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <WaqfEmblem className="w-7 h-7 text-[#F0D594] shrink-0" />
              <span className="text-xl font-bold tracking-[-0.02em] text-[#FFFFFF]">
                At-Ta&rsquo;leem Waqf Foundation
              </span>
            </div>
            <p className="text-lg font-semibold text-[#F0D594] leading-snug tracking-[-0.015em] mb-4 max-w-md">
              &ldquo;A lasting endowment for the preservation of knowledge and the service of
              generations.&rdquo;
            </p>
            <p className="text-[15px] text-[#F3EFE4] leading-relaxed max-w-md">
              Dedicated to making authentic Hadith literature accessible, supporting termly Daurat
              Al-Hadeeth gatherings, and empowering students of knowledge (Talabatul &rsquo;Ilm)
              across Northern Nigeria.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F0D594] mb-5">
              Institution
            </h3>
            <ul className="space-y-3 text-[15px] font-medium text-[#F3EFE4]">
              {[
                { label: 'Home', route: '/' as PageRoute },
                { label: 'About the Foundation', route: '/about' as PageRoute },
                { label: "Chairman's Profile", route: '/chairman' as PageRoute },
                { label: 'Our Programmes', route: '/programmes' as PageRoute },
                { label: 'Photo Gallery', route: '/gallery' as PageRoute },
                { label: 'Transparency & Reports', route: '/transparency' as PageRoute },
                { label: 'Contact Secretariat', route: '/contact' as PageRoute },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => navClick(e, link.route)}
                    className="hover:text-[#F0D594] transition-colors inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F0D594] mb-5">
              Official Endowment Account
            </h3>
            <div className="rounded-2xl bg-[#072017] border border-[#C5A15B]/45 p-5 shadow-institutional">
              <p className="text-xs text-[#F0D594] font-bold mb-1">
                {BANK_DETAILS.bankName} · Non-Interest Banking
              </p>
              <p className="text-sm font-bold text-[#FFFFFF] mb-3.5">
                {BANK_DETAILS.accountName}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-[#FAF8F1]/20">
                <span className="font-mono text-xl font-bold tracking-wider text-[#FFFFFF] tabular-nums">
                  {BANK_DETAILS.accountNumber}
                </span>
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-waqf-gradient-gold text-[#0A2B1D] transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Number
                    </>
                  )}
                </motion.button>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <a
                href="/donate"
                onClick={(e) => navClick(e, '/donate')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F0D594] hover:text-[#FFFFFF] transition-colors"
              >
                <span>Open Full Donation Guide</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <PWAInstallButton variant="dark" />
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm font-medium text-[#E8DFC8]">
          <p>
            &copy; {new Date().getFullYear()} At-Ta&rsquo;leem Waqf Foundation. All rights reserved.
          </p>
          <p>Northern Nigeria · Amanah · Khidmatul &rsquo;Ilm · Istidamah · Shaffafiyyah</p>
        </div>
      </div>
    </footer>
  );
};
