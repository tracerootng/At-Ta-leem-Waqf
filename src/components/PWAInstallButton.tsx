import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { haptic } from '../utils/haptics';

interface PWAInstallButtonProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const baseStyles =
    variant === 'dark'
      ? 'border border-[#C5A15B]/50 bg-[#0A2B1D] hover:bg-[#124B35] text-[#F0D594]'
      : 'border border-[#124B35]/35 bg-[#FFFFFF] hover:bg-[#F2EDE0] text-[#124B35]';

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={async () => {
          haptic.medium();
          const accepted = await install();
          if (accepted) haptic.success();
        }}
        className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors min-h-[42px] whitespace-nowrap ${baseStyles} ${className}`}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => {
            haptic.light();
            setShowIOSGuide(true);
          }}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors min-h-[42px] whitespace-nowrap ${baseStyles} ${className}`}
        >
          <Share className="w-4 h-4 shrink-0" />
          <span>Add to Home Screen</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Install on iPhone or iPad"
            onClick={() => setShowIOSGuide(false)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#061811]/80 backdrop-blur-sm p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-2xl bg-[#FAF8F1] text-[#141D18] border border-[#D9D0B8] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="text-lg font-bold text-[#124B35]">
                  Install on iPhone &amp; iPad
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    haptic.selection();
                    setShowIOSGuide(false);
                  }}
                  aria-label="Close install instructions"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#334139] hover:bg-[#F2EDE0]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="space-y-2.5 text-sm text-[#334139] leading-relaxed list-decimal list-inside">
                <li>
                  Tap the <strong className="font-bold text-[#141D18]">Share</strong> icon in your
                  Safari browser bar.
                </li>
                <li>
                  Scroll down and tap{' '}
                  <strong className="font-bold text-[#141D18]">Add to Home Screen</strong>.
                </li>
                <li>
                  Tap <strong className="font-bold text-[#141D18]">Add</strong> to launch
                  At-Ta&rsquo;leem Waqf like a native app.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => {
                  haptic.selection();
                  setShowIOSGuide(false);
                }}
                className="mt-5 w-full rounded-xl bg-[#124B35] text-[#FFFFFF] py-3 text-sm font-bold hover:bg-[#176B4D] transition-colors min-h-[44px]"
              >
                Got It
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
