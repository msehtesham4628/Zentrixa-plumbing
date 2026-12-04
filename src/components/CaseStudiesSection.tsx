import { motion } from 'motion/react';
import { HYDERABAD_CASE_STUDIES } from '../data/zentrixaData';

export function CaseStudiesSection() {
  return (
    <section id="track-record" className="py-20 sm:py-24 lg:py-28 bg-white border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-amber-800 mb-3">
              <span className="w-7 h-px bg-amber-600 shrink-0" aria-hidden="true" />
              <span>Verified Hyderabad Outcomes</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#0B111E] leading-[1.08]">
              How thermal pinpointing saves marble, ceilings, and business hours.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-sm leading-relaxed">
            Documented inspection results from residences, commercial offices, and kitchens across
            Hyderabad.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {HYDERABAD_CASE_STUDIES.map((study, index) => (
            <article
              key={study.id}
              className="rounded-2xl border border-slate-200/90 bg-[#F6F7F9] hover:border-slate-300 transition-colors duration-200 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">{study.locality}</span>
                  <span className="font-mono text-slate-400">0{index + 1}</span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500">{study.propertyCategory}</p>

                <div className="mt-6 pb-6 border-b border-slate-200/90">
                  <div className="font-display text-4xl font-bold tracking-[-0.03em] text-amber-700 tabular-nums">
                    {study.headlineMetric}
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-slate-600">
                    {study.metricContext}
                  </p>
                </div>

                <h3 className="mt-6 font-display text-[19px] font-bold text-[#0B111E] leading-snug tracking-[-0.015em]">
                  {study.title}
                </h3>

                <div className="mt-4 space-y-3.5 text-sm text-slate-600 leading-relaxed">
                  <p>
                    <span className="font-semibold text-[#0B111E]">Before: </span>
                    {study.before}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0B111E]">Resolution: </span>
                    {study.outcome}
                  </p>
                </div>
              </div>

              <footer className="mt-7 pt-4 border-t border-slate-200/90 text-xs font-semibold text-slate-800">
                {study.clientAttribution}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
