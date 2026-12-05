import React from 'react';

interface EmblemProps {
  className?: string;
}

/**
 * Minimal classical eight-fold Islamic geometric emblem (Rub el Hizb)
 * rendered with crisp architectural hairlines.
 */
export const WaqfEmblem: React.FC<EmblemProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <rect
      x="6.5"
      y="6.5"
      width="19"
      height="19"
      stroke="currentColor"
      strokeWidth="1.25"
    />
    <rect
      x="6.5"
      y="6.5"
      width="19"
      height="19"
      transform="rotate(45 16 16)"
      stroke="currentColor"
      strokeWidth="1.25"
    />
    <circle cx="16" cy="16" r="2.75" stroke="currentColor" strokeWidth="1.25" />
  </svg>
);

interface SectionDividerProps {
  light?: boolean;
  className?: string;
}

export const EditorialDivider: React.FC<SectionDividerProps> = ({
  light = false,
  className = '',
}) => {
  const lineColor = light ? 'bg-[#C5A15B]/30' : 'bg-[#E2DAC6]';
  const markColor = light ? 'text-[#C5A15B]' : 'text-[#C5A15B]';

  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <span className={`h-px flex-1 ${lineColor}`} />
      <WaqfEmblem className={`w-4 h-4 shrink-0 ${markColor}`} />
      <span className={`h-px flex-1 ${lineColor}`} />
    </div>
  );
};
