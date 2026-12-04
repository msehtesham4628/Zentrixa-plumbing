import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal, ArrowRight } from 'lucide-react';
import { THERMAL_SCENARIOS, type ThermalScenario } from '../data/zentrixaData';
import { ResilientImage } from './ResilientImage';

interface ThermalComparisonSectionProps {
  onSelectScenarioForBooking: (issueLabel: string) => void;
}

export function ThermalComparisonSection({
  onSelectScenarioForBooking,
}: ThermalComparisonSectionProps) {
  const [activeScenarioId, setActiveScenarioId] = useState<ThermalScenario['id']>('bathroom-wall');
  const [splitPercent, setSplitPercent] = useState<number>(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeScenario =
    THERMAL_SCENARIOS.find((scenario) => scenario.id === activeScenarioId) ?? THERMAL_SCENARIOS[0];

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(95, Math.max(5, rawPercent));
    setSplitPercent(Math.round(clamped));
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateSplitFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSplitFromClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  const handleSliderKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSplitPercent((prev) => Math.max(5, prev - 5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSplitPercent((prev) => Math.min(95, prev + 5));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setSplitPercent(5);
    } else if (event.key === 'End') {
      event.preventDefault();
      setSplitPercent(95);
    }
  };

  const mapScenarioToIssue = (id: ThermalScenario['id']) => {
    if (id === 'ceiling-slab') return 'Ceiling / Inter-Floor Slab Seepage';
    if (id === 'commercial-manifold') return 'Commercial Pump, Manifold, or Riser Issue';
    return 'Hidden Wall / Tile Dampness (Thermal Scan)';
  };

  return (
    <section id="thermal-scan" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Scenario Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-700 mb-2">
              Specialized Thermal Imaging Diagnostics
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              See what hides behind intact tiles and concrete.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Drag the divider across real inspection scenarios to compare what looks dry to the
              naked eye against the live infrared thermal signature we capture on site.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Thermal inspection scenarios"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start lg:self-auto"
          >
            {THERMAL_SCENARIOS.map((scenario) => {
              const isActive = scenario.id === activeScenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveScenarioId(scenario.id);
                    setSplitPercent(52);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {scenario.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hidden SVG Ironbow Filter for Commercial Manifold Thermal View */}
        <svg className="sr-only" aria-hidden="true">
          <defs>
            <filter id="zentrixa-ironbow-filter" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="
                  1.35 0.45 -0.15 0 0.12
                  0.65 0.25 -0.25 0 -0.05
                  -0.20 -0.15 0.55 0 0.08
                  0 0 0 1 0
                "
              />
            </filter>
          </defs>
        </svg>

        {/* Interactive Split Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Viewer Viewport */}
          <div className="lg:col-span-8 flex flex-col">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-900 select-none touch-none cursor-ew-resize"
            >
              {/* Base Layer: Thermal Infrared View (Right Side Revealed) */}
              <div className="absolute inset-0">
                <ResilientImage
                  src={activeScenario.thermalImage}
                  alt={`Infrared thermal imaging scan showing ${activeScenario.title}`}
                  fallbackTitle={`Infrared Thermogram — ${activeScenario.title}`}
                  className="w-full h-full object-cover"
                  imgStyle={
                    activeScenario.useSyntheticThermalFilter
                      ? { filter: 'url(#zentrixa-ironbow-filter) contrast(1.22) saturate(1.45)' }
                      : undefined
                  }
                />
                {activeScenario.useSyntheticThermalFilter && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(ellipse 22% 36% at 39% 56%, rgba(45, 22, 168, 0.88) 0%, rgba(109, 28, 179, 0.62) 42%, rgba(217, 119, 6, 0.14) 75%, transparent 100%), radial-gradient(ellipse 14% 24% at 43% 70%, rgba(29, 78, 216, 0.82) 0%, rgba(91, 33, 182, 0.45) 55%, transparent 100%)',
                      mixBlendMode: 'multiply',
                    }}
                  />
                )}
              </div>

              {/* Clipped Top Layer: Normal Visible Light View (Left Side) */}
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
              >
                <ResilientImage
                  src={activeScenario.visibleImage}
                  alt={`Visible light inspection view of ${activeScenario.title}`}
                  fallbackTitle={`Visible Light View — ${activeScenario.title}`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Crisp Corner View Labels */}
              <div className="pointer-events-none absolute top-4 left-4 bg-slate-950/80 text-white text-xs font-medium px-3 py-1.5 rounded-md">
                Visible Light View
              </div>
              <div className="pointer-events-none absolute top-4 right-4 bg-amber-600/95 text-white text-xs font-medium px-3 py-1.5 rounded-md">
                Thermal Infrared Scan
              </div>

              {/* Vertical Split Divider & Interactive Handle */}
              <div
                className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(15,23,42,0.35)] pointer-events-none"
                style={{ left: `${splitPercent}%` }}
              />

              <div
                role="slider"
                tabIndex={0}
                aria-label="Comparison split position between visible light and thermal infrared view"
                aria-valuemin={5}
                aria-valuemax={95}
                aria-valuenow={splitPercent}
                onKeyDown={handleSliderKeyDown}
                style={{ left: `${splitPercent}%` }}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-slate-950 border-2 border-amber-600 shadow-md flex items-center justify-center focus-visible:ring-2 focus-visible:ring-amber-600"
              >
                <MoveHorizontal className="w-5 h-5 text-amber-700" aria-hidden="true" />
              </div>

              {/* Bottom Thermal Scale Strip */}
              <div className="pointer-events-none absolute bottom-3 right-4 hidden sm:flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-md text-[11px] font-mono text-slate-100 tabular-nums">
                <span>{activeScenario.leakCoreTempC}</span>
                <span
                  className="w-24 h-2 rounded-sm"
                  style={{
                    background:
                      'linear-gradient(90deg, #1e1b4b 0%, #4338ca 25%, #9333ea 50%, #ea580c 78%, #facc15 100%)',
                  }}
                />
                <span>{activeScenario.ambientTempC}</span>
              </div>
            </div>

            {/* Quick Split Preset Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSplitPercent(90)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Visible View
                </button>
                <button
                  type="button"
                  onClick={() => setSplitPercent(50)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  50 / 50 Split
                </button>
                <button
                  type="button"
                  onClick={() => setSplitPercent(12)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Full Thermal
                </button>
              </div>
              <p className="text-xs font-mono text-slate-500 tabular-nums">
                Split position: {splitPercent}% visible · {100 - splitPercent}% thermal
              </p>
            </div>
          </div>

          {/* Diagnostic Readout Panel */}
          <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">{activeScenario.locationContext}</p>
              <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-950 leading-snug">
                {activeScenario.title}
              </h3>

              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                {activeScenario.findingSummary}
              </p>

              {/* Tabular Diagnostic Readings */}
              <dl className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-2 gap-y-5 gap-x-4">
                <div>
                  <dt className="text-xs text-slate-500">Dry Surface Temp</dt>
                  <dd className="mt-1 font-mono text-lg font-semibold text-slate-950 tabular-nums">
                    {activeScenario.ambientTempC}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Leak Plume Core</dt>
                  <dd className="mt-1 font-mono text-lg font-semibold text-amber-700 tabular-nums">
                    {activeScenario.leakCoreTempC}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Thermal Delta</dt>
                  <dd className="mt-1 font-mono text-lg font-semibold text-slate-950 tabular-nums">
                    {activeScenario.deltaTempC}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">On-Site Scan Time</dt>
                  <dd className="mt-1 font-mono text-lg font-semibold text-slate-950 tabular-nums">
                    {activeScenario.scanTime}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <p className="text-xs text-slate-500">Non-Destructive Impact</p>
                <p className="mt-1 text-sm font-semibold text-emerald-800">
                  {activeScenario.tilesSaved}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectScenarioForBooking(mapScenarioToIssue(activeScenario.id))}
              className="mt-7 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-slate-950 hover:bg-amber-700 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <span>Book Scan for This Issue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
