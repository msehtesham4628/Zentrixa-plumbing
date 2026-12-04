import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BUSINESS_CONFIG, MEDIA_ASSETS } from '../data/zentrixaData';
import { Link } from '../lib/router';
import { ResilientImage } from './ResilientImage';

export function HomeOverviewSection() {
  return (
    <>
      {/* Focused Executive Pillars — Direct pathways to dedicated pages */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-amber-800 mb-3">
                <span className="w-7 h-px bg-amber-600 shrink-0" aria-hidden="true" />
                <span>Precision Plumbing &amp; Diagnostics</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0B111E] leading-[1.08]">
                Every diagnostic tool and service, organized clearly.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-sm leading-relaxed">
              Explore our thermal imaging process, full residential &amp; commercial capabilities,
              and transparent Hyderabad pricing on dedicated pages.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Pillar 1: Thermal Imaging */}
            <article className="lg:col-span-6 rounded-2xl border border-slate-200/90 bg-[#0B111E] text-white overflow-hidden flex flex-col justify-between">
              <div className="aspect-[16/9] bg-slate-900 overflow-hidden relative">
                <ResilientImage
                  src={MEDIA_ASSETS.leakWallThermal}
                  alt="Infrared thermal imaging scan showing concealed bathroom wall pipe leak"
                  fallbackTitle="Infrared Thermal Leak Scan"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B111E] via-[#0B111E]/25 to-transparent" />
              </div>

              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-semibold text-amber-400">01.</span>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-white">
                    Interactive Thermal Imaging Comparison
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    Compare visible light against live infrared thermograms across bathroom walls,
                    concrete ceilings, and commercial pressurized manifolds.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10">
                  <Link
                    to="/thermal-detection"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    <span>Explore Thermal Detection</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Pillars 2 & 3 Stacked Right */}
            <div className="lg:col-span-6 grid grid-cols-1 gap-6">
              <article className="rounded-2xl border border-slate-200/90 bg-[#F6F7F9] hover:border-slate-300 transition-colors p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-semibold text-amber-700">02.</span>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#0B111E]">
                    Residential &amp; Commercial Plumbing Services
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    Backed by 30+ years of master field work—concealed pipe repairs, commercial
                    booster manifolds, bathroom installations, and verified Hyderabad case studies.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200/90">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B111E] hover:text-amber-700 transition-colors"
                  >
                    <span>View Services &amp; Track Record</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <article className="rounded-2xl border border-slate-200/90 bg-[#F6F7F9] hover:border-slate-300 transition-colors p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-semibold text-amber-700">03.</span>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#0B111E]">
                      Cost Estimator
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      Calculate transparent INR inspection and repair ranges by property type.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200/90">
                    <Link
                      to="/estimator"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B111E] hover:text-amber-700 transition-colors"
                    >
                      <span>Open Estimator</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>

                <article className="rounded-2xl border border-slate-200/90 bg-[#F6F7F9] hover:border-slate-300 transition-colors p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-semibold text-amber-700">04.</span>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#0B111E]">
                      Hyderabad Coverage
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      Check same-day arrival windows across Banjara Hills, Jubilee Hills,
                      Gachibowli &amp; more.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200/90">
                    <Link
                      to="/coverage"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B111E] hover:text-amber-700 transition-colors"
                    >
                      <span>Check Service Areas</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Focused Closing CTA Strip */}
      <section className="py-16 sm:py-20 bg-[#F6F7F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#0B111E] text-white border border-slate-800 px-7 py-10 sm:px-12 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/80 to-transparent"
            />
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wide text-amber-400">
                Direct Hyderabad Dispatch
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white">
                Need a thermal leak inspection or reliable plumbing repair?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Submit your Hyderabad locality and issue details to connect directly with our
                30+ year master plumbing team on WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/book"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Book Inspection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={`tel:+${BUSINESS_CONFIG.whatsappNumber}`}
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-mono font-medium text-white bg-white/8 hover:bg-white/15 border border-white/15 rounded-lg transition-colors whitespace-nowrap tabular-nums"
              >
                {BUSINESS_CONFIG.displayPhone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
