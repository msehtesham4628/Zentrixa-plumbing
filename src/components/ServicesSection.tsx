import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CORE_SERVICES } from '../data/zentrixaData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string, isEmergency?: boolean) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [thermalService, repairService, commercialService, residentialService, emergencyService] =
    CORE_SERVICES;

  return (
    <section id="services" className="py-20 sm:py-24 lg:py-28 bg-[#F6F7F9] border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-amber-800 mb-3">
              <span className="w-7 h-px bg-amber-600 shrink-0" aria-hidden="true" />
              <span>30+ Years of Residential &amp; Commercial Craft</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#0B111E] leading-[1.08]">
              Diagnostic precision paired with plumbing built to last decades.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md">
            From isolating hairline seepage behind marble in Jubilee Hills villas to balancing
            high-pressure headers in Gachibowli towers, every repair is pressure-verified before
            closure.
          </p>
        </motion.div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 01. Flagship Thermal Detection — 7 columns */}
          <article className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 transition-colors duration-200 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs font-medium text-slate-500">
                <span className="font-mono text-sm text-amber-700 font-semibold">
                  {thermalService.number}
                </span>
                <span>{thermalService.sector}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-[#0B111E] leading-tight">
                {thermalService.title}
              </h3>

              <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {thermalService.summary}
              </p>

              <ul className="mt-7 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-slate-700">
                {thermalService.deliverables.map((item) => (
                  <li key={item} className="leading-snug flex items-start gap-2.5">
                    <span className="text-amber-600 font-mono text-xs mt-0.5" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                Zero guesswork · Digital thermal proof provided on site
              </span>
              <button
                type="button"
                onClick={() => onSelectService('Hidden Wall / Tile Dampness (Thermal Scan)', false)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B111E] hover:text-amber-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Schedule Thermal Scan</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 02. Targeted Concealed Repair — 5 columns */}
          <article className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 transition-colors duration-200 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs font-medium text-slate-500">
                <span className="font-mono text-sm text-amber-700 font-semibold">
                  {repairService.number}
                </span>
                <span>{repairService.sector}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-[#0B111E] leading-tight">
                {repairService.title}
              </h3>

              <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {repairService.summary}
              </p>

              <ul className="mt-7 pt-6 border-t border-slate-100 space-y-3 text-sm text-slate-700">
                {repairService.deliverables.map((item) => (
                  <li key={item} className="leading-snug flex items-start gap-2.5">
                    <span className="text-amber-600 font-mono text-xs mt-0.5" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onSelectService('Concealed Pipe Burst / Sudden High Water Bill', false)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B111E] hover:text-amber-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Book Concealed Repair</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* 03. Commercial Systems with Bespoke Media — 7 columns */}
          <article className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 transition-colors duration-200 overflow-hidden grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-5 min-h-[240px] bg-slate-100">
              <ResilientImage
                src={commercialService.image ?? ''}
                alt="Precision commercial copper and stainless steel pressurized water distribution manifold with isolation ball valves and pressure gauges"
                fallbackTitle="Commercial Pressurized Plumbing Manifold"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="sm:col-span-7 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 text-xs font-medium text-slate-500">
                  <span className="font-mono text-sm text-amber-700 font-semibold">
                    {commercialService.number}
                  </span>
                  <span>{commercialService.sector}</span>
                </div>

                <h3 className="mt-3.5 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0B111E] leading-tight">
                  {commercialService.title}
                </h3>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {commercialService.summary}
                </p>

                <ul className="mt-5 pt-5 border-t border-slate-100 space-y-2.5 text-sm text-slate-700">
                  {commercialService.deliverables.map((item) => (
                    <li key={item} className="leading-snug flex items-start gap-2.5">
                      <span className="text-amber-600 font-mono text-xs mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() =>
                    onSelectService('Commercial Pump, Manifold, or Riser Issue', false)
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B111E] hover:text-amber-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Request Commercial Audit</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* 04 & 05 Stacked Right Column — 5 columns */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            <article className="bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 transition-colors duration-200 p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 text-xs font-medium text-slate-500">
                  <span className="font-mono text-sm text-amber-700 font-semibold">
                    {residentialService.number}
                  </span>
                  <span>{residentialService.sector}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.015em] text-[#0B111E]">
                  {residentialService.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {residentialService.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() =>
                    onSelectService('Bathroom / Kitchen Fixture & Pipe Upgrade', false)
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B111E] hover:text-amber-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Book Residential Service</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            <article className="relative overflow-hidden bg-[#0B111E] text-white rounded-2xl border border-slate-800 p-7 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/80 to-transparent"
              />
              <div>
                <div className="flex items-center justify-between gap-4 text-xs font-medium text-slate-400">
                  <span className="font-mono text-sm text-amber-400 font-semibold">
                    {emergencyService.number}
                  </span>
                  <span>{emergencyService.sector}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.015em] text-white">
                  {emergencyService.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed tracking-[0.01em]">
                  {emergencyService.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() =>
                    onSelectService('Concealed Pipe Burst / Sudden High Water Bill', true)
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Dispatch Emergency Plumber</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
