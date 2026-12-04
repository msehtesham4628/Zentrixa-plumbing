import { useMemo, useState } from 'react';
import { Search, ArrowRight, Check } from 'lucide-react';
import {
  HYDERABAD_LOCALITIES,
  type HyderabadLocality,
  type HyderabadZone,
} from '../data/zentrixaData';

interface CoverageCheckerSectionProps {
  selectedLocality: string;
  onSelectLocalityForBooking: (localityName: string) => void;
}

const ZONES: HyderabadZone[] = [
  'All Zones',
  'Central',
  'West / IT Corridor',
  'North & Secunderabad',
  'South & East',
];

export function CoverageCheckerSection({
  selectedLocality,
  onSelectLocalityForBooking,
}: CoverageCheckerSectionProps) {
  const [query, setQuery] = useState('');
  const [activeZone, setActiveZone] = useState<HyderabadZone>('All Zones');

  const filteredLocalities = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return HYDERABAD_LOCALITIES.filter((loc) => {
      const matchesZone = activeZone === 'All Zones' || loc.zone === activeZone;
      if (!matchesZone) return false;
      if (!normalized) return true;
      return (
        loc.name.toLowerCase().includes(normalized) ||
        loc.pincode.includes(normalized) ||
        loc.landmarks.toLowerCase().includes(normalized) ||
        loc.zone.toLowerCase().includes(normalized)
      );
    });
  }, [query, activeZone]);

  const handleSelect = (locality: HyderabadLocality) => {
    onSelectLocalityForBooking(locality.name);
  };

  return (
    <section id="coverage" className="py-20 sm:py-24 lg:py-28 bg-white border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-amber-800 mb-3">
              <span className="w-7 h-px bg-amber-600 shrink-0" aria-hidden="true" />
              <span>Greater Hyderabad Service Coverage</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#0B111E] leading-[1.08]">
              Check dispatch timing in your Hyderabad neighborhood.
            </h2>
            <p className="mt-3.5 text-base text-slate-600 leading-relaxed">
              Search by locality, landmark, or pincode to see estimated arrival windows and
              select your area directly for thermal inspection or plumbing repair.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
            Showing {filteredLocalities.length} of {HYDERABAD_LOCALITIES.length} core zones
          </div>
        </div>

        {/* Search Input + Zone Segmented Filter */}
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between mb-8">
          <div className="relative w-full lg:max-w-md">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="hyderabad-locality-search" className="sr-only">
              Search Hyderabad locality, landmark, or pincode
            </label>
            <input
              id="hyderabad-locality-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search e.g. Jubilee Hills, Gachibowli, 500033, Mindspace..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0B111E] placeholder:text-slate-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15 focus:outline-none transition-shadow"
            />
          </div>

          <div
            role="group"
            aria-label="Filter Hyderabad zones"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F6F7F9] rounded-xl border border-slate-200/90"
          >
            {ZONES.map((zone) => {
              const active = activeZone === zone;
              return (
                <button
                  key={zone}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveZone(zone)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0B111E] text-white'
                      : 'text-slate-600 hover:text-[#0B111E]'
                  }`}
                >
                  {zone}
                </button>
              );
            })}
          </div>
        </div>

        {/* Locality Directory Grid */}
        {filteredLocalities.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLocalities.map((locality) => {
              const isSelected =
                Boolean(selectedLocality) &&
                selectedLocality
                  .toLowerCase()
                  .includes(locality.name.split('&')[0].trim().toLowerCase());

              return (
                <div
                  key={locality.name}
                  className={`rounded-xl border p-5 flex flex-col justify-between transition-colors duration-150 ${
                    isSelected
                      ? 'border-amber-600 ring-1 ring-amber-600/35 bg-amber-50/35'
                      : 'border-slate-200/90 bg-[#F6F7F9] hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-bold text-[#0B111E]">
                        {locality.name}
                      </h3>
                      <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                        {locality.pincode}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-slate-500">
                      {locality.zone} · {locality.sectors}
                    </p>

                    <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                      Covers {locality.landmarks}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-200/90 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-mono text-xs font-semibold text-[#0B111E] tabular-nums">
                        ETA: {locality.etaWindow}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {locality.emergencyReady
                          ? 'Same-day & emergency ready'
                          : 'Scheduled & same-day slots'}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelect(locality)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-amber-600 text-white'
                          : 'bg-white text-[#0B111E] border border-slate-300 hover:border-[#0B111E]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Selected</span>
                        </>
                      ) : (
                        <>
                          <span>Select Area</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200/90 bg-[#F6F7F9] p-8 text-center">
            <p className="text-base font-semibold text-[#0B111E]">
              Don&apos;t see &ldquo;{query.trim()}&rdquo; listed above?
            </p>
            <p className="mt-2 text-sm text-slate-600 max-w-lg mx-auto">
              Zentrixa services outer ORR corridors and Greater Hyderabad neighborhoods by
              appointment. Send your locality directly in the booking form and we will confirm
              arrival time on WhatsApp.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onSelectLocalityForBooking(query.trim() || 'Greater Hyderabad')}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0B111E] hover:bg-amber-700 rounded-lg transition-colors cursor-pointer"
              >
                Use &ldquo;{query.trim() || 'Greater Hyderabad'}&rdquo; in Booking
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveZone('All Zones');
                }}
                className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
