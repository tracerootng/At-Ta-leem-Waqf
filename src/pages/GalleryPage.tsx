import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Camera, Check, Maximize2, Pencil, Plus, X } from 'lucide-react';
import {
  DonationCategoryId,
  GALLERY_CATEGORIES,
  GalleryCategory,
  GalleryItem,
  PageRoute,
} from '../data/foundationData';
import {
  loadCaptionOverrides,
  mergeGalleryWithOverrides,
  saveCaptionOverride,
} from '../utils/galleryCaptions';
import { haptic } from '../utils/haptics';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { EDITORIAL_EASE, Reveal } from '../components/MotionPrimitives';
import { WaqfEmblem } from '../components/GeometricMotif';

interface GalleryPageProps {
  onNavigate: (route: PageRoute, options?: { donationCategory?: DonationCategoryId }) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [captionOverrides, setCaptionOverrides] = useState(() => loadCaptionOverrides());
  const [manageMode, setManageMode] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftCaption, setDraftCaption] = useState('');

  const galleryItems = useMemo(
    () => mergeGalleryWithOverrides(captionOverrides),
    [captionOverrides]
  );

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory, galleryItems]);

  const categoryCounts = useMemo(() => {
    const counts: Record<GalleryCategory, number> = {
      All: galleryItems.length,
      'Daurah Gatherings': 0,
      'Scholars & Teaching': 0,
      'Students & Texts': 0,
    };
    for (const item of galleryItems) {
      counts[item.category] += 1;
    }
    return counts;
  }, [galleryItems]);

  const handleSelectCategory = (category: GalleryCategory) => {
    haptic.selection();
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  const handleStartEdit = (item: GalleryItem) => {
    haptic.light();
    setEditingId(item.id);
    setDraftTitle(item.title ?? '');
    setDraftCaption(item.caption ?? '');
  };

  const handleSaveCaption = (itemId: string, title: string, caption: string) => {
    haptic.success();
    const updated = saveCaptionOverride(itemId, title, caption);
    setCaptionOverrides({ ...updated });
    setEditingId(null);
  };

  return (
    <div className="bg-[#FAF8F1]">
      {/* Page Masthead */}
      <section className="relative overflow-hidden bg-waqf-gradient-dark text-[#FFFFFF] border-b border-[#C5A15B]/35">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 18%, rgba(223, 194, 133, 0.22), transparent 55%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#F0D594] mb-4">
                Visual Archive · Daurat Al-Hadeeth
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#FFFFFF] leading-[1.06] tracking-[-0.03em] mb-6">
                Moments of Sacred Scholarship in Session
              </h1>
              <p className="text-base sm:text-lg text-[#F3EFE4] font-medium leading-relaxed max-w-2xl">
                Candid documentary photographs capturing the living tradition of Daurat Al-Hadeeth
                assemblies—senior scholars teaching from canonical volumes, dedicated reciters, and
                hundreds of <em className="italic text-[#FFFFFF]">Talabatul &rsquo;Ilm</em> gathered
                in attentive pursuit of Prophetic knowledge.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-[#072017]/95 border border-[#C5A15B]/40 p-5 sm:p-6 shadow-institutional">
                <div className="flex items-center gap-2.5 text-[#F0D594] mb-3">
                  <Camera className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-mono font-bold uppercase tracking-[0.14em]">
                    Archival Collection
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#FAF8F1]/15">
                  <div>
                    <p className="font-mono text-2xl font-bold text-[#FFFFFF] tabular-nums">
                      {galleryItems.length}
                    </p>
                    <p className="text-xs font-semibold text-[#E8DFC8] mt-0.5">
                      Curated Photos
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold text-[#FFFFFF] tabular-nums">3</p>
                    <p className="text-xs font-semibold text-[#E8DFC8] mt-0.5">
                      Thematic Lenses
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar & Curated Editorial Gallery */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Controls + Optional Caption Manager Toggle */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-8 mb-10 border-b border-[#D9D0B8]">
            <div
              role="tablist"
              aria-label="Filter gallery by theme"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap pb-1 sm:pb-0"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(category)}
                    className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors min-h-[42px] whitespace-nowrap ${
                      isActive
                        ? 'text-[#FFFFFF]'
                        : 'text-[#141D18] bg-[#FFFFFF] border border-[#D9D0B8] hover:border-[#124B35]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gallery-active-tab"
                        transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-xl bg-waqf-gradient-btn border border-[#C5A15B]/45"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <span>{category}</span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-[#F0D594]' : 'text-[#5A6760]'
                        }`}
                      >
                        {categoryCounts[category]}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setManageMode((prev) => !prev);
                  setEditingId(null);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-colors min-h-[40px] ${
                  manageMode
                    ? 'bg-[#124B35] text-[#FFFFFF] border-[#124B35]'
                    : 'bg-[#FFFFFF] text-[#124B35] border-[#D9D0B8] hover:border-[#124B35]'
                }`}
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>{manageMode ? 'Done Managing Captions' : 'Add / Edit Captions'}</span>
              </button>
            </div>
          </div>

          {manageMode && (
            <div className="mb-8 rounded-2xl bg-[#FFFFFF] border border-[#C5A15B]/60 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm font-medium text-[#141D18]">
                <strong className="font-bold text-[#124B35]">Caption Editor Active:</strong> Select{' '}
                <span className="font-semibold">&ldquo;Add Title &amp; Description&rdquo;</span> on
                any uncaptioned plate below (or open any photo in full screen) to add or edit its
                title and description at any time.
              </p>
            </div>
          )}

          {/* Featured Opening Diptych when viewing "All" */}
          {selectedCategory === 'All' && filteredItems.length >= 2 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
              {/* 01: Wide Mosque Assembly Anchor */}
              <motion.article
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                className="lg:col-span-8 group rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#D9D0B8] hover:border-[#C5A15B] shadow-institutional transition-colors flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  className="relative w-full aspect-[16/10] lg:aspect-auto lg:flex-1 min-h-[260px] sm:min-h-[360px] overflow-hidden bg-[#0D3224] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
                  aria-label={`Open full view: photograph ${filteredItems[0].plateNumber}`}
                >
                  <img
                    src={filteredItems[0].src}
                    alt={filteredItems[0].alt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${filteredItems[0].focalClass} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-waqf-photo-scrim opacity-90"
                  />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-lg bg-[#072017]/90 border border-[#C5A15B]/45 font-mono text-xs font-bold text-[#F0D594] tabular-nums">
                      {filteredItems[0].plateNumber}
                    </span>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#072017]/85 border border-[#C5A15B]/40 text-[#FFFFFF] group-hover:bg-[#124B35] transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                  {(filteredItems[0].title || filteredItems[0].caption) && (
                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7">
                      <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#F0D594] mb-1.5">
                        {filteredItems[0].plateNumber} · {filteredItems[0].category}
                      </p>
                      {filteredItems[0].title && (
                        <h2 className="text-xl sm:text-2xl font-bold text-[#FFFFFF] tracking-[-0.02em] mb-1.5">
                          {filteredItems[0].title}
                        </h2>
                      )}
                      {filteredItems[0].caption && (
                        <p className="text-xs sm:text-sm text-[#F3EFE4] leading-relaxed max-w-2xl line-clamp-2">
                          {filteredItems[0].caption}
                        </p>
                      )}
                    </div>
                  )}
                </button>
              </motion.article>

              {/* 02: Portrait Study of the Chairman */}
              <motion.article
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06, ease: EDITORIAL_EASE }}
                className="lg:col-span-4 group rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#D9D0B8] hover:border-[#C5A15B] shadow-institutional transition-colors flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(1)}
                  className="relative w-full aspect-[4/4.8] lg:flex-1 min-h-[340px] overflow-hidden bg-[#0D3224] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
                  aria-label={`Open full view: photograph ${filteredItems[1].plateNumber}`}
                >
                  <img
                    src={filteredItems[1].src}
                    alt={filteredItems[1].alt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${filteredItems[1].focalClass} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-waqf-photo-scrim opacity-90"
                  />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-lg bg-[#072017]/90 border border-[#C5A15B]/45 font-mono text-xs font-bold text-[#F0D594] tabular-nums">
                      {filteredItems[1].plateNumber}
                    </span>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#072017]/85 border border-[#C5A15B]/40 text-[#FFFFFF] group-hover:bg-[#124B35] transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                  {(filteredItems[1].title || filteredItems[1].caption) && (
                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                      <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#F0D594] mb-1.5">
                        {filteredItems[1].plateNumber} · {filteredItems[1].category}
                      </p>
                      {filteredItems[1].title && (
                        <h2 className="text-lg sm:text-xl font-bold text-[#FFFFFF] tracking-[-0.02em] mb-1.5">
                          {filteredItems[1].title}
                        </h2>
                      )}
                      {filteredItems[1].caption && (
                        <p className="text-xs sm:text-sm text-[#F3EFE4] leading-relaxed line-clamp-2">
                          {filteredItems[1].caption}
                        </p>
                      )}
                    </div>
                  )}
                </button>
              </motion.article>
            </div>
          )}

          {/* Remaining Curated Plates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {(selectedCategory === 'All' ? filteredItems.slice(2) : filteredItems).map(
              (item, idx) => {
                const actualIndex = selectedCategory === 'All' ? idx + 2 : idx;
                const hasText = Boolean(item.title || item.caption);
                const isEditingThis = editingId === item.id;

                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.36,
                      delay: Math.min(idx * 0.04, 0.24),
                      ease: EDITORIAL_EASE,
                    }}
                    className="group rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#D9D0B8] hover:border-[#C5A15B] shadow-institutional transition-all duration-200 flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(actualIndex)}
                      className="relative w-full aspect-[4/3] overflow-hidden bg-[#0D3224] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
                      aria-label={`Open full view: photograph ${item.plateNumber}`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${item.focalClass} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                      />
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-lg bg-[#072017]/90 border border-[#C5A15B]/45 font-mono text-[11px] font-bold text-[#F0D594] tabular-nums">
                          {item.plateNumber}
                        </span>
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#072017]/85 border border-[#C5A15B]/40 text-[#FFFFFF] opacity-90 group-hover:opacity-100 group-hover:bg-[#124B35] transition-all">
                          <Maximize2 className="w-4 h-4" />
                        </span>
                      </div>
                    </button>

                    {/* Show editorial caption ONLY when a title/caption exists OR when Manage Captions mode is enabled */}
                    {(hasText || manageMode || isEditingThis) && (
                      <div className="p-5 sm:p-6 flex flex-col justify-between">
                        {isEditingThis ? (
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              handleSaveCaption(item.id, draftTitle, draftCaption);
                            }}
                            className="space-y-3"
                          >
                            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#8A6721]">
                              {item.plateNumber} · {item.category}
                            </p>
                            <div>
                              <label
                                htmlFor={`title-${item.id}`}
                                className="block text-xs font-bold text-[#141D18] mb-1"
                              >
                                Title
                              </label>
                              <input
                                id={`title-${item.id}`}
                                type="text"
                                value={draftTitle}
                                onChange={(e) => setDraftTitle(e.target.value)}
                                placeholder="Enter plate title..."
                                className="w-full px-3 py-2 rounded-lg bg-[#FAF8F1] border border-[#D9D0B8] text-base sm:text-sm font-semibold text-[#141D18] focus:outline-none focus:border-[#124B35]"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor={`caption-${item.id}`}
                                className="block text-xs font-bold text-[#141D18] mb-1"
                              >
                                Description
                              </label>
                              <textarea
                                id={`caption-${item.id}`}
                                rows={3}
                                value={draftCaption}
                                onChange={(e) => setDraftCaption(e.target.value)}
                                placeholder="Enter plate description..."
                                className="w-full px-3 py-2 rounded-lg bg-[#FAF8F1] border border-[#D9D0B8] text-base sm:text-sm text-[#141D18] focus:outline-none focus:border-[#124B35] resize-none"
                              />
                            </div>
                            <div className="flex items-center justify-end gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-[#334139] hover:text-[#141D18] min-h-[36px]"
                              >
                                <X className="w-3.5 h-3.5" />
                                <span>Cancel</span>
                              </button>
                              <button
                                type="submit"
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#124B35] text-[#FFFFFF] hover:bg-[#176B4D] min-h-[36px]"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Save</span>
                              </button>
                            </div>
                          </form>
                        ) : (
                          <>
                            {hasText && (
                              <div>
                                <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#8A6721] mb-1.5">
                                  {item.plateNumber} · {item.category}
                                </p>
                                {item.title && (
                                  <h3 className="text-lg font-bold text-[#124B35] tracking-[-0.015em] mb-2 leading-snug">
                                    {item.title}
                                  </h3>
                                )}
                                {item.caption && (
                                  <p className="text-sm text-[#334139] leading-relaxed">
                                    {item.caption}
                                  </p>
                                )}
                              </div>
                            )}

                            {manageMode && (
                              <div
                                className={`${
                                  hasText ? 'mt-4 pt-3.5 border-t border-[#E6DFCE]' : ''
                                } flex items-center justify-between gap-3`}
                              >
                                <span className="text-[11px] font-mono font-semibold text-[#5A6760]">
                                  {item.plateNumber}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleStartEdit(item)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border border-[#124B35] text-[#124B35] hover:bg-[#124B35] hover:text-[#FFFFFF] transition-colors min-h-[36px]"
                                >
                                  {hasText ? (
                                    <>
                                      <Pencil className="w-3.5 h-3.5" />
                                      <span>Edit Caption</span>
                                    </>
                                  ) : (
                                    <>
                                      <Plus className="w-3.5 h-3.5" />
                                      <span>Add Title &amp; Description</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </motion.article>
                );
              }
            )}
          </div>
        </div>
      </section>

      {/* Closing Endowment CTA */}
      <section className="py-16 lg:py-20 bg-[#F2EDE0] border-t border-[#D9D0B8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl bg-waqf-gradient-dark text-[#FFFFFF] border border-[#C5A15B]/40 shadow-institutional-lg p-8 sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
              />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-2.5 text-[#F0D594] mb-3">
                    <WaqfEmblem className="w-5 h-5" />
                    <span className="text-xs font-mono font-bold uppercase tracking-[0.16em]">
                      Sustain the Living Tradition
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FFFFFF] leading-tight tracking-[-0.025em] mb-3">
                    Help Equip Future Daurat Al-Hadeeth Gatherings
                  </h2>
                  <p className="text-[15px] sm:text-base text-[#F3EFE4] font-medium leading-relaxed max-w-2xl">
                    Every photograph in this archive reflects scholars, venue preparation, printed
                    Hadith volumes, audio archiving, and devoted students of knowledge. Your
                    contribution sustains both immediate gatherings and the perpetual Waqf corpus.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() =>
                      onNavigate('/donate', { donationCategory: 'direct-daurah' })
                    }
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold bg-waqf-gradient-gold text-[#0A2B1D] shadow-md transition-all min-h-[48px]"
                  >
                    <span>Support Daurah Gatherings</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/programmes')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold border-2 border-[#FAF8F1]/45 text-[#FFFFFF] hover:bg-[#FFFFFF]/10 transition-colors min-h-[48px]"
                  >
                    <span>Explore Our Programmes</span>
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Lightbox with Optional Caption Editing */}
      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
        onSaveCaption={handleSaveCaption}
      />
    </div>
  );
};
