import { BUSINESS_CONFIG } from '../data/zentrixaData';
import { Link } from '../lib/router';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0B111E] text-slate-300 border-t border-slate-800">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/60 to-transparent"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-[-0.025em] text-white"
            >
              <svg
                width="20"
                height="20"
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
                  stroke="#FFFFFF"
                  strokeWidth="1.75"
                />
                <circle cx="12" cy="12" r="4.25" stroke="#F59E0B" strokeWidth="1.75" />
                <circle cx="12" cy="12" r="1.4" fill="#F59E0B" />
              </svg>
              <span>{BUSINESS_CONFIG.brandName}</span>
            </Link>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-md">
              {BUSINESS_CONFIG.experienceYears} years of master residential and commercial plumbing
              paired with specialized non-destructive infrared thermal imaging across{' '}
              {BUSINESS_CONFIG.city}.
            </p>
            <p className="mt-3 text-xs text-slate-500">{BUSINESS_CONFIG.serviceBase}</p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Pages</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/thermal-detection" className="hover:text-white transition-colors">
                  Thermal Detection
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services &amp; Track Record
                </Link>
              </li>
              <li>
                <Link to="/estimator" className="hover:text-white transition-colors">
                  Cost Estimator
                </Link>
              </li>
              <li>
                <Link to="/coverage" className="hover:text-white transition-colors">
                  Hyderabad Coverage
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-white transition-colors">
                  Book Inspection
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Hyderabad Dispatch Desk</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Phone &amp; WhatsApp</dt>
                <dd className="font-mono text-slate-100 tabular-nums mt-0.5">
                  <a
                    href={`tel:+${BUSINESS_CONFIG.whatsappNumber}`}
                    className="hover:text-amber-400 transition-colors"
                  >
                    {BUSINESS_CONFIG.displayPhone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Service Hours</dt>
                <dd className="text-slate-300 mt-0.5">{BUSINESS_CONFIG.operatingHours}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {year} {BUSINESS_CONFIG.brandName} Plumbing &amp; Thermal Diagnostics,{' '}
            {BUSINESS_CONFIG.city}. All rights reserved.
          </p>
          <p>Residential &amp; Commercial · Non-Destructive Leak Detection</p>
        </div>
      </div>
    </footer>
  );
}
