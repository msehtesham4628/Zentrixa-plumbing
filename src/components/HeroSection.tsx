import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_CONFIG, MEDIA_ASSETS } from '../data/zentrixaData';
import { Link } from '../lib/router';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookThermal: () => void;
  onEmergencyDispatch: () => void;
}

const PROOF_METRICS = [
  {
    value: '30+ yrs',
    label: 'Master Plumbing Craft',
    detail: 'Three decades of residential & commercial field mastery',
  },
  {
    value: '< 0.05°C',
    label: 'Thermal Pinpointing',
    detail: 'Infrared imaging isolates concealed leaks behind intact tiles',
  },
  {
    value: 'Dual Sector',
    label: 'Homes & Commercial',
    detail: 'Villas, high-rise flats, offices, hotels & pump rooms',
  },
  {
    value: '30–60 min',
    label: 'Hyderabad Dispatch',
    detail: 'Same-day diagnostic response across core city corridors',
  },
];

export function HeroSection({ onBookThermal, onEmergencyDispatch }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-slate-200/90 bg-[#F6F7F9] bg-architectural-grid">
      {/* Subtle warm top-right atmospheric radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[640px] h-[520px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(217,119,6,0.14) 0%, rgba(246,247,249,0) 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric 2-Column Hero Split with Equal Vertical Stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-1"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-slate-600 mb-6">
                <span className="w-7 h-px bg-amber-600 shrink-0" aria-hidden="true" />
                <span className="text-amber-800 font-semibold">{BUSINESS_CONFIG.city}</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>{BUSINESS_CONFIG.experienceYears} Years Experience</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Residential &amp; Commercial</span>
              </div>

              <h1
                className="font-display font-bold tracking-[-0.03em] text-[#0B111E] leading-[1.04]"
                style={{ fontSize: 'clamp(2.4rem, 4.3vw, 3.85rem)' }}
              >
                Pinpoint hidden leaks without breaking walls.
              </h1>

              <p className="mt-6 text-base sm:text-[17px] text-slate-600 leading-[1.65] max-w-[56ch]">
                Zentrixa pairs over three decades of master plumbing workmanship with specialized
                infrared thermal imaging to trace concealed leaks behind Italian marble, ceramic
                tiles, and RCC slabs—delivering clean, lasting repairs across Hyderabad.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookThermal}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white bg-[#0B111E] hover:bg-amber-700 rounded-lg shadow-[0_6px_20px_-6px_rgba(11,17,30,0.35)] transition-all duration-150 active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book Thermal Inspection</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <Link
                  to="/estimator"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-[#0B111E] bg-white border border-slate-300/90 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Estimate Inspection Cost
                </Link>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200/90 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-600">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>Active ceiling drip or sudden burst line?</span>
                <button
                  type="button"
                  onClick={onEmergencyDispatch}
                  className="font-semibold text-amber-800 hover:text-amber-900 underline underline-offset-4 decoration-amber-600/60 cursor-pointer whitespace-nowrap"
                >
                  Request urgent dispatch
                </button>
              </div>
              <a
                href={`tel:+${BUSINESS_CONFIG.whatsappNumber}`}
                className="font-mono text-xs font-medium text-slate-700 hover:text-amber-700 transition-colors tabular-nums"
              >
                {BUSINESS_CONFIG.displayPhone}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[340px] sm:min-h-[440px] lg:min-h-[510px] rounded-2xl overflow-hidden border border-slate-900/10 bg-[#0B111E] shadow-[0_24px_60px_-24px_rgba(11,17,30,0.28)]">
              <ResilientImage
                src={MEDIA_ASSETS.heroThermal}
                alt="Zentrixa master plumber using a handheld infrared thermal imaging camera to inspect a tiled Hyderabad bathroom wall for hidden pipe leaks"
                fallbackTitle="Thermal Imaging Leak Inspection in Hyderabad"
                className="w-full h-full object-cover object-center"
              />

              {/* Subtle thermal calibration corner registration hairlines */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-4">
                <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/45" />
                <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/45" />
              </div>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B111E]/92 via-[#0B111E]/55 to-transparent p-6 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-amber-300">
                      Calibrated Infrared Diagnostics
                    </p>
                    <p className="mt-1.5 text-sm sm:text-[15px] font-medium text-slate-100 max-w-md leading-snug">
                      Traces concealed moisture plumes and pressurized hot/cold pipe faults behind
                      intact marble, ceramic tiles, and concrete slabs.
                    </p>
                  </div>
                  <div className="text-right font-mono tabular-nums shrink-0 pl-4 border-l border-white/15">
                    <div className="text-[11px] text-slate-300">Thermal Resolution</div>
                    <div className="text-sm font-semibold text-white">&lt; 0.05°C NETD</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Architectural Specification Proof Bar */}
        <div className="mt-14 lg:mt-16 pt-9 border-t border-slate-200/90 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-slate-200/90">
          {PROOF_METRICS.map((item, idx) => (
            <div
              key={item.label}
              className={`space-y-1.5 ${
                idx === 0 ? 'lg:pr-8' : idx === PROOF_METRICS.length - 1 ? 'lg:pl-8' : 'lg:px-8'
              }`}
            >
              <div className="font-display text-3xl sm:text-[34px] font-bold tracking-[-0.025em] text-[#0B111E] tabular-nums">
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
