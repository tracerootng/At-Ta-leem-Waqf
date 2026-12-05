import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

export const OfflineIndicator: React.FC = () => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:right-auto z-[90] inline-flex items-center gap-2.5 rounded-xl bg-[#0A2B1D] text-[#FAF8F1] border border-[#C5A15B]/60 px-4 py-3 text-xs font-bold shadow-institutional-lg"
    >
      <WifiOff className="w-4 h-4 text-[#F0D594] shrink-0" />
      <span>Offline Mode — Viewing cached Foundation pages.</span>
    </div>
  );
};
