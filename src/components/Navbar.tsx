import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/zentrixaData';
import { Link, useRouter } from '../lib/router';

const NAV_LINKS = [
  { label: 'Thermal Scan', to: '/thermal-detection' },
  { label: 'Services', to: '/services' },
  { label: 'Estimator', to: '/estimator' },
  { label: 'Coverage', to: '/coverage' },
];

export function Navbar() {
  const { pathname, navigate } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBookClick = () => {
    setMobileMenuOpen(false);
    navigate('/book');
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
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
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
        </Link>

        {/* Zone 2: Concise single-line page navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 underline-offset-[6px] decoration-amber-600 decoration-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0B111E] font-semibold underline'
                    : 'hover:text-[#0B111E] hover:underline'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleBookClick}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-lg shadow-[0_1px_2px_rgba(11,17,30,0.12)] transition-all duration-150 active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer ${
              pathname === '/book'
                ? 'bg-amber-600 text-white hover:bg-amber-700'
                : 'bg-[#0B111E] text-white hover:bg-amber-700'
            }`}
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
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2.5 text-sm font-medium rounded-lg ${
                pathname === '/'
                  ? 'bg-slate-100 text-[#0B111E] font-semibold'
                  : 'text-slate-700 hover:text-[#0B111E] hover:bg-slate-50'
              }`}
            >
              Home
            </Link>
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2.5 text-sm font-medium rounded-lg ${
                    isActive
                      ? 'bg-slate-100 text-[#0B111E] font-semibold'
                      : 'text-slate-700 hover:text-[#0B111E] hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleBookClick}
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
