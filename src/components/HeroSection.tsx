import { ArrowRight } from 'lucide-react';
import { BUSINESS_CONFIG, MEDIA_ASSETS } from '../data/zentrixaData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookThermal: () => void;
  onEmergencyDispatch: () => void;
}

const PROOF_METRICS = [
  {
    value: '30+ Years',
    label: 'Hands-On Plumbing Mastery',
    detail: 'Three decades solving residential & commercial systems',
  },
  {
    value: 'Zero Breakage',
    label: 'Thermal Pinpoint Accuracy',
    detail: 'Infrared cameras trace hidden leaks behind intact tiles',
  },
  {
    value: 'Dual Sector',
    label: 'Residential & Commercial',
    detail: 'Apartments, villas, offices, hotels & pump rooms',
  },
  {
    value: 'Same-Day',
    label: 'Hyderabad Dispatch',
    detail: '30–60 min rapid reach across core city corridors',
  },
];

export function HeroSection({ onBookThermal, onEmergencyDispatch }: HeroSectionProps) {
  return (
    <section id="top" className="pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-slate-200 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric 2-Column Hero Split with Equal Vertical Stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1 mb-5">
                <span className="text-amber-700 font-semibold">{BUSINESS_CONFIG.city}</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>{BUSINESS_CONFIG.experienceYears} Years Plumbing Experience</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Residential &amp; Commercial</span>
              </p>

              <h1
                className="font-display font-bold tracking-tight text-slate-950 leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                Pinpoint hidden leaks without breaking walls.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[60ch]">
                Zentrixa combines over 30 years of master plumbing craftsmanship with specialized
                infrared thermal imaging to locate concealed pipe leaks behind marble, tiles, and
                concrete slabs—delivering clean, permanent repairs across Hyderabad.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookThermal}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book Thermal Inspection</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#estimator"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Estimate Inspection Cost
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-600">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>Active leak or sudden water loss?</span>
                <button
                  type="button"
                  onClick={onEmergencyDispatch}
                  className="font-semibold text-amber-700 hover:text-amber-800 underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  Request urgent Hyderabad dispatch
                </button>
              </div>
              <a
                href={`tel:+${BUSINESS_CONFIG.whatsappNumber}`}
                className="font-mono text-xs text-slate-600 hover:text-amber-700 transition-colors tabular-nums"
              >
                {BUSINESS_CONFIG.displayPhone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] sm:min-h-[420px] lg:min-h-[480px] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
              <ResilientImage
                src={MEDIA_ASSETS.heroThermal}
                alt="Zentrixa master plumber using a handheld infrared thermal imaging camera to inspect a tiled Hyderabad bathroom wall for hidden pipe leaks"
                fallbackTitle="Thermal Imaging Leak Inspection in Hyderabad"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-6 sm:p-7">
                <div className="flex flex-wrap items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xs font-medium text-amber-300">
                      Calibrated Infrared Diagnostics
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-medium text-slate-100 max-w-md">
                      Detects concealed moisture plumes and hot/cold line failures behind marble,
                      ceramic tiles, and RCC slabs.
                    </p>
                  </div>
                  <div className="text-right font-mono tabular-nums shrink-0">
                    <div className="text-xs text-slate-300">Thermal sensitivity</div>
                    <div className="text-sm font-semibold text-white">&lt; 0.05°C NETD</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-12 lg:mt-14 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PROOF_METRICS.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 tabular-nums">
                {item.value}
              </div>
              <div className="text-sm font-semibold text-slate-900">{item.label}</div>
              <p className="text-sm text-slate-600 leading-snug">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
