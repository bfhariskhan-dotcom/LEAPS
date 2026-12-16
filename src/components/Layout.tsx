import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  CalendarCheck,
  HeartHandshake,
  Phone,
  Mail,
  MapPin,
  ArrowUp,
  ExternalLink,
  Linkedin,
} from 'lucide-react';
import { LEAPS_CONTACT, LEAPS_IMAGES, PageRoute } from '../data/leapsData';
import { SmartImage } from './SmartImage';
import { EASE_OUT_EXPO, ScrollProgressBar } from './MotionPrimitives';
import { CursorGlow } from './CursorGlow';

interface LayoutProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About LEAPS', route: 'about' },
  { label: 'Services', route: 'services' },
  { label: 'Insights & Work', route: 'insights' },
  { label: 'Work With Us', route: 'careers' },
  { label: 'Contact', route: 'contact' },
];

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.004 3C8.832 3 3 8.832 3 16.004c0 2.55.736 4.926 2.008 6.935L3.694 28.5l5.714-1.498A12.946 12.946 0 0016.004 29C23.176 29 29 23.168 29 16.004 29 8.832 23.176 3 16.004 3zm0 23.595a10.57 10.57 0 01-5.388-1.473l-.386-.23-3.39.888.905-3.304-.252-.4a10.556 10.556 0 01-1.622-5.672c0-5.845 4.756-10.6 10.604-10.6 5.844 0 10.6 4.755 10.6 10.6 0 5.846-4.756 10.6-10.6 10.6zm5.814-7.943c-.318-.16-1.883-.93-2.175-1.036-.292-.106-.504-.16-.716.16-.212.318-.822 1.036-1.008 1.248-.186.212-.372.239-.69.08-.318-.16-1.344-.495-2.56-1.579-.946-.844-1.585-1.886-1.77-2.204-.186-.318-.02-.49.14-.649.143-.143.318-.372.478-.558.159-.186.212-.318.318-.53.106-.213.053-.398-.027-.558-.08-.159-.716-1.726-.982-2.364-.258-.621-.521-.537-.716-.547-.185-.01-.398-.011-.61-.011-.212 0-.557.08-.849.398-.292.318-1.114 1.089-1.114 2.656s1.14 3.081 1.3 3.294c.159.212 2.244 3.427 5.436 4.805.76.328 1.352.524 1.814.67.762.243 1.456.208 2.004.126.612-.091 1.883-.77 2.148-1.513.265-.744.265-1.381.186-1.514-.08-.132-.292-.212-.61-.371z"
      fill="currentColor"
    />
  </svg>
);

export const Layout: React.FC<LayoutProps> = ({
  currentPage,
  onNavigate,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      setShowScrollTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917] relative overflow-x-clip w-full">
      <ScrollProgressBar />
      <CursorGlow />

      {/* Top Navigation Bar:
          Mobile (<lg): ONLY Logo on left + 3-line Menu button on right.
          Desktop (>=lg): Logo — 6 single-line links — Book a Consultation CTA. */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 border-b w-full ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-[#E5DFD5] shadow-[0_1px_12px_rgba(28,25,23,0.05)]'
            : 'bg-white border-[#E5DFD5]/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Logo Image Only — Zero adjacent text or heading */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6F1D24] rounded-md cursor-pointer"
            aria-label="LEAPS Home"
          >
            <SmartImage
              src={LEAPS_IMAGES.logo.src}
              fallback={LEAPS_IMAGES.logo.fallback}
              alt={LEAPS_IMAGES.logo.alt}
              loading="eager"
              className="h-10 sm:h-12 w-auto max-w-[175px] sm:max-w-none object-contain"
              containerClassName="h-10 sm:h-12 w-36 rounded"
            />
          </button>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`relative py-1.5 text-[14px] xl:text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6F1D24] ${
                    isActive
                      ? 'text-[#6F1D24] font-semibold'
                      : 'text-[#44403C] hover:text-[#6F1D24]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#6F1D24]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Desktop Primary Action + Mobile/Tablet 3-Line Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden lg:inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 text-sm font-semibold text-white bg-[#6F1D24] hover:bg-[#54141A] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F1D24]"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" />
              <span>Book Consultation</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5DFD5] text-[#1C1917] hover:bg-[#F2EDE6] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer containing Nav Links + Consultation & Endowment actions */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="lg:hidden border-t border-[#E5DFD5] bg-white px-4 py-4 shadow-lg"
            >
              <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNavClick(item.route)}
                    className={`w-full text-left px-3.5 py-3 rounded-lg text-base font-medium transition-colors ${
                      currentPage === item.route
                        ? 'bg-[#F7ECEE] text-[#6F1D24] font-semibold'
                        : 'text-[#1C1917] hover:bg-[#F2EDE6]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-3 mt-2 border-t border-[#E5DFD5] space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleNavClick('contact')}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-semibold text-white bg-[#6F1D24] hover:bg-[#54141A] rounded-xl transition-colors cursor-pointer"
                  >
                    <CalendarCheck className="w-5 h-5 shrink-0" />
                    <span>Book a Consultation</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('donate')}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#4F6A44] bg-[#EFF4EC] hover:bg-[#E1ECE0] rounded-xl transition-colors cursor-pointer"
                  >
                    <HeartHandshake className="w-4 h-4 shrink-0" />
                    <span>Support &amp; Donate (Endowments)</span>
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 w-full overflow-x-clip">{children}</main>

      {/* Light-Theme Institutional Footer: Logo Image ONLY in brand column */}
      <footer className="bg-white text-[#1C1917] border-t border-[#E5DFD5] relative z-10 w-full overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            <div className="lg:col-span-4 space-y-5">
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                className="inline-block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6F1D24] rounded"
                aria-label="LEAPS Home"
              >
                <SmartImage
                  src={LEAPS_IMAGES.logo.src}
                  fallback={LEAPS_IMAGES.logo.fallback}
                  alt={LEAPS_IMAGES.logo.alt}
                  className="h-12 w-auto object-contain"
                  containerClassName="h-12 w-40 rounded"
                />
              </button>

              <p className="text-sm sm:text-[15px] text-[#44403C] leading-relaxed max-w-sm">
                Advisory and implementation partner helping schools, colleges, hospital groups, and development programmes grow, comply, and deliver across Pakistan.
              </p>

              <p className="text-sm italic text-[#6F1D24] font-display">
                “{LEAPS_CONTACT.motto}”
              </p>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#6F1D24]">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-[#44403C]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.route}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.route)}
                      className="hover:text-[#6F1D24] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('donate')}
                    className="font-semibold text-[#4F6A44] hover:text-[#3A5031] transition-colors cursor-pointer"
                  >
                    Endowments &amp; Donate
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#6F1D24]">
                Work &amp; Governance
              </h3>
              <ul className="space-y-2.5 text-sm text-[#44403C]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('insights', 'case-studies')}
                    className="hover:text-[#6F1D24] transition-colors cursor-pointer"
                  >
                    Selected Case Studies
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('insights', 'articles')}
                    className="hover:text-[#6F1D24] transition-colors cursor-pointer"
                  >
                    Policy &amp; Advisory Insights
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('insights', 'faqs')}
                    className="hover:text-[#6F1D24] transition-colors cursor-pointer"
                  >
                    Consulting FAQs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('privacy')}
                    className="hover:text-[#6F1D24] transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavClick('terms')}
                    className="hover:text-[#6F1D24] transition-colors cursor-pointer"
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#6F1D24]">
                Peshawar Secretariat
              </h3>
              <div className="space-y-3 text-sm text-[#44403C]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#6F1D24] shrink-0 mt-0.5" />
                  <span>{LEAPS_CONTACT.address}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#6F1D24] shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5 break-all">
                    <a
                      href={`mailto:${LEAPS_CONTACT.emailOfficial}`}
                      className="hover:text-[#6F1D24] transition-colors"
                    >
                      {LEAPS_CONTACT.emailOfficial}
                    </a>
                    <a
                      href={`mailto:${LEAPS_CONTACT.emailPrimary}`}
                      className="hover:text-[#6F1D24] transition-colors"
                    >
                      {LEAPS_CONTACT.emailPrimary}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#6F1D24] shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1 tabular-nums text-xs sm:text-sm">
                    <span>
                      Dr. Nasir Azam ·{' '}
                      <a
                        href="tel:+923249835152"
                        className="hover:text-[#6F1D24] underline decoration-[#D8D0C3]"
                      >
                        0324-9835152
                      </a>
                    </span>
                    <span>
                      Atal Rehman Sahibzada ·{' '}
                      <a
                        href="tel:+923325521018"
                        className="hover:text-[#6F1D24] underline decoration-[#D8D0C3]"
                      >
                        0332-5521018
                      </a>
                    </span>
                  </div>
                </div>
                <div className="pt-1">
                  <a
                    href={LEAPS_CONTACT.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#4F6A44] hover:text-[#6F1D24] transition-colors"
                  >
                    <Linkedin className="w-4 h-4 shrink-0" />
                    <span>LEAPS on LinkedIn</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-[#E5DFD5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#57534E]">
            <p>
              &copy; {new Date().getFullYear()} {LEAPS_CONTACT.organisationName}.{' '}
              <span className="font-medium text-[#1C1917]">{LEAPS_CONTACT.domain}</span>
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleNavClick('privacy')}
                className="hover:text-[#6F1D24] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => handleNavClick('terms')}
                className="hover:text-[#6F1D24] transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Fixed WhatsApp Icon-Only Green Circle + Scroll-to-Top Helper */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5">
        <AnimatePresence>
          {whatsappOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
              className="w-72 bg-white border border-[#E5DFD5] rounded-xl shadow-xl overflow-hidden"
            >
              <div className="bg-[#25D366] text-white px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">Consult on WhatsApp</p>
                  <p className="text-xs text-white/90">Direct Principal &amp; Operations Desk</p>
                </div>
                <button
                  type="button"
                  onClick={() => setWhatsappOpen(false)}
                  className="p-1 rounded hover:bg-black/10 transition-colors cursor-pointer"
                  aria-label="Close WhatsApp options"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-3 space-y-2">
                {LEAPS_CONTACT.leaders.map((leader) => (
                  <a
                    key={leader.phoneIntl}
                    href={`https://wa.me/${leader.phoneIntl}?text=${encodeURIComponent(
                      'Assalam-o-Alaikum, I would like to schedule a consulting discussion with LEAPS.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-lg border border-[#E5DFD5] hover:border-[#25D366] hover:bg-[#EFF4EC] transition-colors"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#1C1917]">
                        {leader.name}
                      </p>
                      <p className="text-[11px] text-[#57534E]">
                        {leader.role} · {leader.phoneDisplay}
                      </p>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-[#4F6A44] shrink-0" />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2.5">
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.18 }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="w-11 h-11 rounded-full bg-white border border-[#E5DFD5] text-[#1C1917] shadow-md hover:bg-[#F2EDE6] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6F1D24]"
                aria-label="Scroll to top"
              >
                <ArrowUp className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setWhatsappOpen((prev) => !prev)}
            className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
            aria-label="WhatsApp"
            aria-expanded={whatsappOpen}
          >
            <WhatsAppGlyph className="w-7 h-7" />
          </button>
        </div>
      </div>
    </div>
  );
};
