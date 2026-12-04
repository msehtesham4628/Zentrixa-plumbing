import { HYDERABAD_CASE_STUDIES } from '../data/zentrixaData';

export function CaseStudiesSection() {
  return (
    <section id="track-record" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-700 mb-2">
              Verified Hyderabad Outcomes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              How thermal pinpointing saves marble, ceilings, and business hours.
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm">
            Real inspection outcomes from homes, commercial offices, and kitchens across Hyderabad.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {HYDERABAD_CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">{study.locality}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.propertyCategory}</span>
                </div>

                <div className="mt-5 pb-5 border-b border-slate-200">
                  <div className="font-display text-3xl font-bold tracking-tight text-amber-700 tabular-nums">
                    {study.headlineMetric}
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-600">{study.metricContext}</p>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-slate-950 leading-snug">
                  {study.title}
                </h3>

                <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
                  <p>
                    <span className="font-semibold text-slate-900">Before: </span>
                    {study.before}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">Resolution: </span>
                    {study.outcome}
                  </p>
                </div>
              </div>

              <footer className="mt-6 pt-4 border-t border-slate-200 text-xs font-medium text-slate-700">
                {study.clientAttribution}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
