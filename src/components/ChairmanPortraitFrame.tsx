import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CHAIRMAN_PROFILE } from '../data/foundationData';
import { WaqfEmblem } from './GeometricMotif';

interface ChairmanPortraitFrameProps {
  size?: 'compact' | 'monograph';
  variant?: 'dark-gradient' | 'light-caption';
  className?: string;
}

/**
 * Studio portrait frame for Sheikh Dr. Muhammad Kabir Umar Maru featuring a rich
 * layered emerald-and-gold gradient backdrop so the transparent portrait sits with
 * museum-grade lighting, contrast, and institutional presence.
 */
export const ChairmanPortraitFrame: React.FC<ChairmanPortraitFrameProps> = ({
  size = 'compact',
  variant = 'light-caption',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <motion.div
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`relative overflow-hidden rounded-2xl border border-[#C5A15B]/45 shadow-institutional-lg bg-waqf-gradient-portrait ${
          size === 'monograph' ? 'aspect-[4/4.9]' : 'aspect-[4/4.55]'
        }`}
      >

        {/* Delicate Islamic geometric architectural lattice texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-75"
        />

        {/* Subtle arched gold hairline inner frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3.5 border border-[#C5A15B]/35 rounded-t-[160px] rounded-b-xl"
        />

        {/* Soft bottom grounding vignette so the portrait anchors smoothly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#082218]/90 via-[#0C2F22]/35 to-transparent z-20"
        />

        {!failed ? (
          <img
            src={CHAIRMAN_PROFILE.portrait}
            alt="Sheikh Dr. Muhammad Kabir Umar Maru, Chairman of the Board of Trustees, At-Ta'leem Waqf Foundation"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="relative z-10 w-full h-full object-contain object-bottom pt-6 px-3 select-none drop-shadow-[0_18px_28px_rgba(6,24,17,0.45)]"
          />
        ) : (
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#FAF8F1]">
            <WaqfEmblem className="w-10 h-10 text-[#C5A15B] mb-3" />
            <p className="font-semibold text-lg">{CHAIRMAN_PROFILE.name}</p>
            <p className="text-xs text-[#E8DFC8]/80 mt-1">{CHAIRMAN_PROFILE.role}</p>
          </div>
        )}
      </motion.div>

      <figcaption
        className={`mt-3 text-xs font-medium leading-relaxed ${
          variant === 'dark-gradient' ? 'text-[#F2ECE0]' : 'text-[#2E3C34]'
        }`}
      >
        {CHAIRMAN_PROFILE.name} · {CHAIRMAN_PROFILE.role}
      </figcaption>
    </figure>
  );
};
