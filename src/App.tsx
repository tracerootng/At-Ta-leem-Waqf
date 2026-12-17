import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DonationCategoryId, PageRoute } from './data/foundationData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { EDITORIAL_EASE, ScrollProgressBar } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ChairmanProfilePage } from './pages/ChairmanProfilePage';
import { ProgrammesPage } from './pages/ProgrammesPage';
import { EventsPage } from './pages/EventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { TransparencyPage } from './pages/TransparencyPage';
import { ContactPage } from './pages/ContactPage';
import { DonatePage } from './pages/DonatePage';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/chairman',
  '/programmes',
  '/events',
  '/gallery',
  '/transparency',
  '/contact',
  '/donate',
];

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': "At-Ta'leem Waqf Foundation — Preserving Knowledge & Sustaining Scholarship",
  '/about': "About Us & Governance — At-Ta'leem Waqf Foundation",
  '/chairman': "Sheikh Dr. Muhammad Kabir Umar Maru — Chairman, At-Ta'leem Waqf Foundation",
  '/programmes': "Our Programmes — At-Ta'leem Waqf Foundation",
  '/events': "News & Upcoming Programmes — At-Ta'leem Waqf Foundation",
  '/gallery': "Photo Gallery — At-Ta'leem Waqf Foundation",
  '/transparency': "Transparency & Accountability — At-Ta'leem Waqf Foundation",
  '/contact': "Contact Secretariat — At-Ta'leem Waqf Foundation",
  '/donate': "Donate Now (Jaiz Bank) — At-Ta'leem Waqf Foundation",
};

function parseRouteFromLocation(): PageRoute {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  return (VALID_ROUTES.includes(pathname as PageRoute) ? pathname : '/') as PageRoute;
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => parseRouteFromLocation());
  const [selectedDonationCategory, setSelectedDonationCategory] =
    useState<DonationCategoryId>('general-waqf');
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseRouteFromLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback(
    (route: PageRoute, options?: { donationCategory?: DonationCategoryId }) => {
      if (options?.donationCategory) {
        setSelectedDonationCategory(options.donationCategory);
      }

      if (window.location.pathname !== route) {
        try {
          window.history.pushState({}, '', route);
        } catch {
          // Ignore pushState restrictions in sandboxed contexts
        }
      }

      setCurrentRoute(route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const renderPage = () => {
    switch (currentRoute) {
      case '/about':
        return <AboutPage onNavigate={handleNavigate} />;
      case '/chairman':
        return <ChairmanProfilePage onNavigate={handleNavigate} />;
      case '/programmes':
        return <ProgrammesPage onNavigate={handleNavigate} />;
      case '/events':
        return <EventsPage onNavigate={handleNavigate} />;
      case '/gallery':
        return <GalleryPage onNavigate={handleNavigate} />;
      case '/transparency':
        return <TransparencyPage onNavigate={handleNavigate} />;
      case '/contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case '/donate':
        return <DonatePage initialCategory={selectedDonationCategory} />;
      case '/':
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F1] text-[#1C2520] overflow-x-clip">
      <ScrollProgressBar />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#124B35] focus:text-[#FAF8F1] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar currentRoute={currentRoute} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />
      <OfflineIndicator />
    </div>
  );
}
