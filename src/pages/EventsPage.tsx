import React from 'react';
import { DonationCategoryId, PageRoute } from '../data/foundationData';
import { UpcomingEventsSection } from '../components/UpcomingEventsSection';

interface EventsPageProps {
  onNavigate: (route: PageRoute, options?: { donationCategory?: DonationCategoryId }) => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#FAF8F1] text-[#141D18]">
      {/* Masthead */}
      <section className="relative overflow-hidden bg-waqf-gradient-dark text-[#FFFFFF] border-b border-[#C5A15B]/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-islamic-lattice-dark opacity-70"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#F0D594] mb-3">
            Announcements &amp; Schedule
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#FFFFFF] leading-[1.08] tracking-[-0.03em] max-w-3xl mb-3">
            News &amp; Upcoming Programmes
          </h1>
          <p className="text-base sm:text-lg text-[#F3EFE4] font-medium leading-relaxed max-w-2xl">
            Upcoming Daurat Al-Hadeeth gatherings and foundation announcements.
          </p>
        </div>
      </section>

      <UpcomingEventsSection onNavigate={onNavigate} showSectionHeader={false} />
    </div>
  );
};
