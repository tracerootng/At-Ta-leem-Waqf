import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Maximize2,
  Phone,
  Ticket,
  UserCheck,
  X,
} from 'lucide-react';
import {
  DonationCategoryId,
  PageRoute,
  UPCOMING_EVENTS,
  UpcomingEvent,
} from '../data/foundationData';
import { haptic } from '../utils/haptics';
import { EDITORIAL_EASE, Reveal } from './MotionPrimitives';

interface UpcomingEventsSectionProps {
  onNavigate: (route: PageRoute, options?: { donationCategory?: DonationCategoryId }) => void;
  showSectionHeader?: boolean;
  isHomePreview?: boolean;
}

export const UpcomingEventsSection: React.FC<UpcomingEventsSectionProps> = ({
  onNavigate,
  showSectionHeader = true,
  isHomePreview = false,
}) => {
  const [activePoster, setActivePoster] = useState<UpcomingEvent | null>(null);

  return (
    <section
      id="upcoming-events"
      className="py-16 lg:py-24 bg-[#F2EDE0] border-b border-[#D9D0B8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showSectionHeader && (
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#124B35] mb-2.5">
                News &amp; Upcoming Programmes
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#124B35] leading-[1.12] tracking-[-0.03em]">
                Upcoming Gatherings
              </h2>
            </div>

            {isHomePreview && (
              <button
                type="button"
                onClick={() => onNavigate('/events')}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#124B35] border-b-2 border-[#C5A15B] pb-1 hover:text-[#176B4D] transition-colors self-start md:self-auto whitespace-nowrap"
              >
                <span>View All Events &amp; News</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </Reveal>
        )}

        <div className="space-y-8">
          {UPCOMING_EVENTS.map((event) => (
            <Reveal key={event.id}>
              <article className="rounded-3xl bg-[#FFFFFF] border border-[#D9D0B8] shadow-institutional overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                {/* Official Flyer Poster */}
                <div className="lg:col-span-5 bg-[#0A2B1D] relative flex items-center justify-center p-4 sm:p-6">
                  <button
                    type="button"
                    onClick={() => {
                      haptic.light();
                      setActivePoster(event);
                    }}
                    aria-label={`View full flyer for ${event.title}`}
                    className="group relative w-full max-w-sm rounded-2xl overflow-hidden border border-[#C5A15B]/50 shadow-institutional-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D594]"
                  >
                    <img
                      src={event.posterSrc}
                      alt={event.posterAlt}
                      className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#072017]/85 border border-[#C5A15B]/50 text-[#FAF8F1] text-xs font-bold opacity-90 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5 text-[#F0D594]" />
                      <span>Expand</span>
                    </span>
                  </button>
                </div>

                {/* Concise Event Details */}
                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#124B35] text-[#F0D594] text-[11px] font-mono font-bold uppercase tracking-[0.12em]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F0D594] animate-pulse" />
                        {event.tag}
                      </span>
                      {event.edition && (
                        <span className="text-xs font-mono font-bold text-[#8A6721]">
                          {event.edition}
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-[#124B35] tracking-[-0.025em] leading-tight mb-6">
                      {event.title}
                    </h3>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 border-b border-[#E6DFCE]">
                      <div className="flex items-start gap-3">
                        <UserCheck className="w-4 h-4 text-[#8A6721] mt-1 shrink-0" />
                        <div>
                          <dt className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#5A6760] font-bold">
                            Presenter
                          </dt>
                          <dd className="text-sm font-bold text-[#141D18] mt-0.5">
                            {event.speaker}
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Calendar className="w-4 h-4 text-[#8A6721] mt-1 shrink-0" />
                        <div>
                          <dt className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#5A6760] font-bold">
                            Date
                          </dt>
                          <dd className="text-sm font-bold text-[#141D18] mt-0.5">
                            {event.dateRange}
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className="w-4 h-4 text-[#8A6721] mt-1 shrink-0" />
                        <div>
                          <dt className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#5A6760] font-bold">
                            Time
                          </dt>
                          <dd className="text-sm font-bold text-[#141D18] mt-0.5">
                            {event.timeRange}
                          </dd>
                        </div>
                      </div>

                      {event.registrationFee && (
                        <div className="flex items-start gap-3">
                          <Ticket className="w-4 h-4 text-[#8A6721] mt-1 shrink-0" />
                          <div>
                            <dt className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#5A6760] font-bold">
                              Registration
                            </dt>
                            <dd className="text-sm font-mono font-bold text-[#124B35] mt-0.5">
                              {event.registrationFee}
                            </dd>
                          </div>
                        </div>
                      )}

                      <div className="sm:col-span-2 flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-[#8A6721] mt-1 shrink-0" />
                        <div>
                          <dt className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#5A6760] font-bold">
                            Venue
                          </dt>
                          <dd className="text-sm font-bold text-[#141D18] mt-0.5">
                            {event.venue}
                            <span className="block font-medium text-[#334139]">
                              {event.location}
                            </span>
                          </dd>
                        </div>
                      </div>
                    </dl>

                    {(event.arrivalDepartureNote || event.contactPhones.length > 0) && (
                      <div className="py-5 space-y-3 text-sm">
                        {event.arrivalDepartureNote && (
                          <p className="font-medium text-[#334139]">
                            <strong className="font-bold text-[#124B35]">Schedule Note:</strong>{' '}
                            {event.arrivalDepartureNote}
                          </p>
                        )}
                        {event.contactPhones.length > 0 && (
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-1.5 font-bold text-[#124B35]">
                              <Phone className="w-3.5 h-3.5 text-[#8A6721]" />
                              <span>Inquiries:</span>
                            </span>
                            {event.contactPhones.map((phone) => (
                              <a
                                key={phone}
                                href={`tel:${phone.replace(/\s+/g, '')}`}
                                className="font-mono text-xs sm:text-sm font-bold text-[#124B35] bg-[#FAF8F1] border border-[#D9D0B8] hover:border-[#124B35] px-3 py-1.5 rounded-lg transition-colors"
                              >
                                {phone}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="pt-5 border-t border-[#E6DFCE] flex flex-wrap items-center gap-3">
                    <motion.button
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={() => {
                        haptic.medium();
                        onNavigate('/donate', { donationCategory: 'direct-daurah' });
                      }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-waqf-gradient-gold text-[#0A2B1D] shadow-sm transition-all min-h-[44px]"
                    >
                      <span>Support This Daurah</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>

                    <button
                      type="button"
                      onClick={() => {
                        haptic.light();
                        setActivePoster(event);
                      }}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold border border-[#D9D0B8] text-[#124B35] hover:border-[#124B35] transition-colors min-h-[44px]"
                    >
                      <Maximize2 className="w-4 h-4" />
                      <span>View Flyer</span>
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Fullscreen Flyer Modal */}
      <AnimatePresence>
        {activePoster && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePoster.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            onClick={() => setActivePoster(null)}
            className="fixed inset-0 z-[100] bg-[#061811]/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setActivePoster(null)}
                aria-label="Close flyer"
                className="self-end mb-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#C5A15B]/45 bg-[#0B2A1E] hover:bg-[#124B35] text-[#FFFFFF] text-xs font-bold"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
              <img
                src={activePoster.posterSrc}
                alt={activePoster.posterAlt}
                className="max-h-[82vh] w-auto rounded-2xl border border-[#C5A15B]/45 shadow-2xl object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
