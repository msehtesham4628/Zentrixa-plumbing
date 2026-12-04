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
    onSelectLocalityForBooking(`${locality.name} (${locality.pincode})`);
  };

  return (
    <section id="coverage" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-700 mb-2">
              Greater Hyderabad Service Coverage
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Check dispatch timing in your Hyderabad neighborhood.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Search by locality, landmark, or pincode to see estimated arrival windows and
              select your area directly for thermal inspection or plumbing repair.
            </p>
          </div>

          <div className="text-sm font-mono text-slate-500 tabular-nums shrink-0">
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
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-950 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none"
            />
          </div>

          <div
            role="group"
            aria-label="Filter Hyderabad zones"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200"
          >
            {ZONES.map((zone) => {
              const active = activeZone === zone;
              return (
                <button
                  key={zone}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveZone(zone)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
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
              const formattedValue = `${locality.name} (${locality.pincode})`;
              const isSelected = selectedLocality === formattedValue;

              return (
                <div
                  key={locality.name}
                  className={`rounded-xl border p-5 flex flex-col justify-between transition-colors duration-150 ${
                    isSelected
                      ? 'border-amber-600 bg-amber-50/40'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-bold text-slate-950">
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

                  <div className="mt-4 pt-3.5 border-t border-slate-200 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-mono text-xs font-semibold text-slate-950 tabular-nums">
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
                          : 'bg-white text-slate-900 border border-slate-300 hover:border-slate-900'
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
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-8 text-center">
            <p className="text-base font-semibold text-slate-950">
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
                className="px-4 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-amber-700 rounded-lg transition-colors cursor-pointer"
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
