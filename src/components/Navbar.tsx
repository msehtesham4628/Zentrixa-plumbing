import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/zentrixaData';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Thermal Scan', href: '#thermal-scan' },
  { label: 'Services', href: '#services' },
  { label: 'Track Record', href: '#track-record' },
  { label: 'Estimator', href: '#estimator' },
  { label: 'Coverage', href: '#coverage' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileBook = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F6F7F9]/92 backdrop-blur-md border-b border-slate-200/90 shadow-[0_1px_12px_rgba(11,17,30,0.04)]'
          : 'bg-[#F6F7F9]/95 border-b border-slate-200/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-[-0.025em] text-[#0B111E] whitespace-nowrap shrink-0"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="2.5"
              y="2.5"
              width="19"
              height="19"
              rx="4.5"
              stroke="#0B111E"
              strokeWidth="1.75"
            />
            <circle cx="12" cy="12" r="4.25" stroke="#D97706" strokeWidth="1.75" />
            <circle cx="12" cy="12" r="1.4" fill="#D97706" />
          </svg>
          <span>{BUSINESS_CONFIG.brandName}</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B111E] underline-offset-[6px] hover:underline decoration-amber-600 decoration-2 transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B111E] hover:bg-amber-700 rounded-lg shadow-[0_1px_2px_rgba(11,17,30,0.12)] transition-all duration-150 active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Inspection
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-[#0B111E] hover:bg-slate-50 rounded-lg"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleMobileBook}
              className="w-full px-5 py-3 text-sm font-semibold text-white bg-[#0B111E] hover:bg-amber-700 rounded-lg transition-colors cursor-pointer"
            >
              Book Inspection
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
