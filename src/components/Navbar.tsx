import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface NavbarProps {
  onBookCall: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onBookCall }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onBookCall();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#091426]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#091426]/70 backdrop-blur-sm border-b border-white/[0.06]'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand mark & wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded-md"
          aria-label="PIPENEED Home"
        >
          {!logoError ? (
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-white overflow-hidden shrink-0">
              <img
                src={SITE_CONFIG.assets.logoMark}
                alt="PIPENEED logo mark"
                className="h-7 w-7 object-contain"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
              />
            </span>
          ) : (
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#1B84E1] text-white font-display font-bold text-sm shrink-0">
              P
            </span>
          )}
          <span className="font-display text-[19px] font-bold tracking-[0.06em] text-white">
            PIPENEED
          </span>
        </a>

        {/* Zone 2: Primary navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[14px] font-medium text-[#E9EDF3]/85 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded-sm"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#D6B46A] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-[13px] font-semibold text-[#091426] bg-gradient-to-r from-[#E8D097] via-[#D6B46A] to-[#C69F4E] hover:brightness-105 rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D097] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091426]"
          >
            Book a Strategy Call
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-white/10 bg-[#091426]/98 px-5 py-5"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 px-2 text-[15px] font-medium text-[#E9EDF3] hover:text-[#D6B46A] border-b border-white/[0.06] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={handleCtaClick}
              className="w-full py-3 px-4 text-[14px] font-semibold text-[#091426] bg-gradient-to-r from-[#E8D097] via-[#D6B46A] to-[#C69F4E] rounded-md cursor-pointer"
            >
              Book a Strategy Call
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
