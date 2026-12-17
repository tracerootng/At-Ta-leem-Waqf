import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../data/foundationData';
import { haptic } from '../utils/haptics';
import { WaqfEmblem } from './GeometricMotif';
import { PWAInstallButton } from './PWAInstallButton';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Programmes', route: '/programmes' },
  { label: 'Events', route: '/events' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Transparency', route: '/transparency' },
  { label: 'Contact', route: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (event: React.MouseEvent, route: PageRoute) => {
    event.preventDefault();
    haptic.selection();
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full overflow-x-clip transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[#FAF8F1]/92 backdrop-blur-md border-[#E2DAC6] shadow-[0_6px_24px_-12px_rgba(18,75,53,0.12)]'
          : 'bg-[#FAF8F1]/95 backdrop-blur-sm border-[#E2DAC6]/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center gap-2 sm:gap-2.5 text-[#124B35] min-w-0 group"
          aria-label="At-Ta'leem Waqf Foundation Home"
        >
          <WaqfEmblem className="w-5 h-5 sm:w-6 sm:h-6 text-[#C5A15B] shrink-0 transition-transform duration-300 group-hover:rotate-45" />
          <span className="font-bold text-[15px] sm:text-lg tracking-[-0.02em] text-[#124B35] whitespace-nowrap truncate">
            At-Ta&rsquo;leem Waqf
          </span>
        </a>

        {/* Zone 2: Concise single-line text links with sliding motion underline */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-semibold text-[#141D18] shrink-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === '/about' && currentRoute === '/chairman');
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#124B35] font-bold'
                    : 'text-[#334139] hover:text-[#124B35]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] bg-[#C5A15B] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <motion.a
            whileTap={{ scale: 0.98 }}
            href="/donate"
            onClick={(e) => {
              e.preventDefault();
              haptic.medium();
              onNavigate('/donate');
              setMobileOpen(false);
            }}
            className="inline-flex items-center justify-center px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold tracking-[-0.01em] rounded-xl bg-waqf-gradient-btn text-[#FAF8F1] border border-[#C5A15B]/45 shadow-sm transition-all duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Donate Now
          </motion.a>

          <button
            type="button"
            onClick={() => {
              haptic.light();
              setMobileOpen((prev) => !prev);
            }}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileOpen ? 'Close menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl text-[#124B35] border border-[#E2DAC6] hover:bg-[#F2EDE0] transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-panel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="lg:hidden bg-[#FAF8F1] border-t border-[#E2DAC6] px-5 py-4 shadow-institutional"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#E2DAC6]/70">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  currentRoute === item.route ||
                  (item.route === '/about' && currentRoute === '/chairman');
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`py-3.5 text-[15px] flex items-center justify-between min-h-[46px] ${
                      isActive ? 'text-[#124B35] font-bold' : 'text-[#141D18] font-semibold'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-xs font-mono font-semibold text-[#8C6D2E]">Active</span>
                    )}
                  </a>
                );
              })}
              <a
                href="/chairman"
                onClick={(e) => handleLinkClick(e, '/chairman')}
                aria-current={currentRoute === '/chairman' ? 'page' : undefined}
                className={`py-3.5 text-[15px] flex items-center justify-between min-h-[46px] ${
                  currentRoute === '/chairman' ? 'text-[#124B35] font-bold' : 'text-[#141D18] font-semibold'
                }`}
              >
                <span>Chairman&rsquo;s Profile</span>
              </a>
            </nav>

            <div className="pt-3 mt-2 border-t border-[#E2DAC6]/70">
              <PWAInstallButton variant="light" className="w-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
