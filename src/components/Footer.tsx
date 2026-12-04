import { BUSINESS_CONFIG } from '../data/zentrixaData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-white"
            >
              {BUSINESS_CONFIG.brandName}
            </a>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-md">
              {BUSINESS_CONFIG.experienceYears} years of master residential and commercial plumbing
              paired with specialized non-destructive infrared thermal imaging across{' '}
              {BUSINESS_CONFIG.city}.
            </p>
            <p className="mt-3 text-xs text-slate-500">{BUSINESS_CONFIG.serviceBase}</p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <a href="#thermal-scan" className="hover:text-white transition-colors">
                  Thermal Comparison
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Plumbing Services
                </a>
              </li>
              <li>
                <a href="#track-record" className="hover:text-white transition-colors">
                  Hyderabad Track Record
                </a>
              </li>
              <li>
                <a href="#estimator" className="hover:text-white transition-colors">
                  Cost Estimator
                </a>
              </li>
              <li>
                <a href="#coverage" className="hover:text-white transition-colors">
                  Coverage Checker
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Hyderabad Dispatch Desk</h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Phone &amp; WhatsApp</dt>
                <dd className="font-mono text-slate-200 tabular-nums mt-0.5">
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

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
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
