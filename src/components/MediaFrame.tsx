import React, { useState } from 'react';
import { WaqfEmblem } from './GeometricMotif';

interface MediaFrameProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  className?: string;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  imgClassName = 'w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]',
  fallbackTitle = "At-Ta'leem Waqf Foundation",
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 group ${className}`}>
      <div
        className={`relative overflow-hidden rounded-2xl bg-[#124B35] border border-[#E2DAC6] shadow-institutional ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={imgClassName}
          />
        ) : (
          <div className="relative w-full h-full flex flex-col items-center justify-center p-8 text-center bg-waqf-gradient-dark text-[#FAF8F1]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
            />
            <WaqfEmblem className="relative z-10 w-10 h-10 text-[#C5A15B] mb-3" />
            <p className="relative z-10 text-lg font-semibold tracking-tight text-[#FAF8F1]">
              {fallbackTitle}
            </p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs font-medium text-[#2E3C34] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
