import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronLeft, ChevronRight, Pencil, X } from 'lucide-react';
import { GalleryItem } from '../data/foundationData';
import { haptic } from '../utils/haptics';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  onSaveCaption?: (itemId: string, title: string, caption: string) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
  onSaveCaption,
}) => {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftCaption, setDraftCaption] = useState('');

  useEffect(() => {
    setIsEditing(false);
    if (activeItem) {
      setDraftTitle(activeItem.title ?? '');
      setDraftCaption(activeItem.caption ?? '');
    }
  }, [activeItem?.id, activeItem?.title, activeItem?.caption]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isEditing) {
        if (event.key === 'Escape') {
          setIsEditing(false);
        }
        return;
      }

      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, isEditing, onClose, onSelectIndex]);

  const handlePrev = () => {
    if (activeIndex === null) return;
    haptic.selection();
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    haptic.selection();
    onSelectIndex((activeIndex + 1) % items.length);
  };

  const handleSubmitCaption = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeItem || !onSaveCaption) return;
    haptic.success();
    onSaveCaption(activeItem.id, draftTitle, draftCaption);
    setIsEditing(false);
  };

  const hasText = Boolean(activeItem?.title || activeItem?.caption);

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Archive plate ${activeItem.plateNumber}${activeItem.title ? `: ${activeItem.title}` : ''}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col bg-[#061811]/96 backdrop-blur-md text-[#FAF8F1]"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-3 px-4 sm:px-8 py-4 border-b border-[#C5A15B]/25 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs sm:text-sm font-bold text-[#F0D594] tabular-nums shrink-0">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
              <span className="hidden sm:inline text-[#C5A15B]/50">·</span>
              <span className="hidden sm:inline text-xs font-bold uppercase tracking-[0.14em] text-[#E8DFC8] truncate">
                {activeItem.category}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {onSaveCaption && (
                <button
                  type="button"
                  onClick={() => setIsEditing((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#C5A15B]/45 bg-[#0B2A1E] hover:bg-[#124B35] text-[#F0D594] text-xs font-bold transition-colors min-h-[40px]"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{hasText ? 'Edit Caption' : 'Add Caption'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo viewer"
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-[#C5A15B]/40 bg-[#0B2A1E] hover:bg-[#124B35] text-[#FFFFFF] text-xs font-bold transition-colors min-h-[40px]"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main Stage */}
          <div
            className="relative flex-1 min-h-0 flex items-center justify-center px-3 sm:px-14 py-4 sm:py-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Previous Button */}
            {items.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photograph"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#C5A15B]/45 bg-[#0A261B]/90 hover:bg-[#124B35] text-[#FFFFFF] transition-colors absolute left-4 lg:left-6 z-20"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.figure
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                className="w-full h-full max-w-5xl flex flex-col items-center justify-center m-0"
              >
                <div className="relative flex-1 min-h-0 w-full flex items-center justify-center">
                  <img
                    src={activeItem.src}
                    alt={activeItem.alt}
                    referrerPolicy="no-referrer"
                    className={`${
                      isEditing ? 'max-h-[42vh]' : 'max-h-[60vh] sm:max-h-[66vh]'
                    } max-w-full w-auto h-auto object-contain rounded-xl border border-[#C5A15B]/35 shadow-2xl bg-[#04120D] transition-all`}
                  />
                </div>

                {isEditing && onSaveCaption ? (
                  <form
                    onSubmit={handleSubmitCaption}
                    className="mt-4 w-full max-w-xl rounded-2xl bg-[#0A261B] border border-[#C5A15B]/45 p-4 sm:p-5 text-left"
                  >
                    <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#F0D594] mb-3">
                      {activeItem.plateNumber} · Add or Update Details
                    </p>
                    <div className="space-y-3">
                      <div>
                        <label
                          htmlFor="lightbox-plate-title"
                          className="block text-xs font-bold text-[#F3EFE4] mb-1"
                        >
                          Title (Optional)
                        </label>
                        <input
                          id="lightbox-plate-title"
                          type="text"
                          value={draftTitle}
                          onChange={(e) => setDraftTitle(e.target.value)}
                          placeholder="Enter photograph title..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#061811] border border-[#C5A15B]/40 text-base sm:text-sm font-semibold text-[#FFFFFF] placeholder:text-[#E8DFC8]/50 focus:outline-none focus:border-[#F0D594]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="lightbox-plate-caption"
                          className="block text-xs font-bold text-[#F3EFE4] mb-1"
                        >
                          Description (Optional)
                        </label>
                        <textarea
                          id="lightbox-plate-caption"
                          rows={2}
                          value={draftCaption}
                          onChange={(e) => setDraftCaption(e.target.value)}
                          placeholder="Enter photograph description..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#061811] border border-[#C5A15B]/40 text-base sm:text-sm text-[#FFFFFF] placeholder:text-[#E8DFC8]/50 focus:outline-none focus:border-[#F0D594] resize-none"
                        />
                      </div>
                    </div>
                    <div className="mt-3.5 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-3.5 py-2 rounded-lg text-xs font-bold text-[#E8DFC8] hover:text-[#FFFFFF] min-h-[38px]"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-waqf-gradient-gold text-[#0A2B1D] min-h-[38px]"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Save Details</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <figcaption className="mt-4 max-w-2xl text-center px-2">
                    <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#F0D594]">
                      {activeItem.plateNumber} · {activeItem.category}
                    </p>
                    {activeItem.title && (
                      <h3 className="text-lg sm:text-xl font-bold text-[#FFFFFF] tracking-[-0.015em] mt-1.5">
                        {activeItem.title}
                      </h3>
                    )}
                    {activeItem.caption && (
                      <p className="text-xs sm:text-sm text-[#F3EFE4] leading-relaxed mt-1.5">
                        {activeItem.caption}
                      </p>
                    )}
                  </figcaption>
                )}
              </motion.figure>
            </AnimatePresence>

            {/* Next Button */}
            {items.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photograph"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#C5A15B]/45 bg-[#0A261B]/90 hover:bg-[#124B35] text-[#FFFFFF] transition-colors absolute right-4 lg:right-6 z-20"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Mobile Prev/Next + Interactive Filmstrip */}
          <div
            className="border-t border-[#C5A15B]/25 bg-[#05140E] px-4 sm:px-8 py-3.5 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <div className="flex sm:hidden items-center justify-between gap-3 mb-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-[#C5A15B]/40 bg-[#0B2A1E] text-[#FFFFFF] text-xs font-bold min-h-[40px]"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-[#C5A15B]/40 bg-[#0B2A1E] text-[#FFFFFF] text-xs font-bold min-h-[40px]"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {items.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      haptic.selection();
                      onSelectIndex(idx);
                    }}
                    aria-label={`View plate ${item.plateNumber}${item.title ? `: ${item.title}` : ''}`}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`relative w-14 h-11 sm:w-16 sm:h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                      isSelected
                        ? 'border-[#F0D594] opacity-100 scale-105'
                        : 'border-transparent opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${item.focalClass}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
