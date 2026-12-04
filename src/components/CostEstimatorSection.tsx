import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  PROPERTY_TYPES,
  SCOPE_SIZES,
  SERVICE_TIERS,
  calculateEstimate,
  type PropertyTypeId,
  type ScopeSizeId,
  type ServiceTierId,
} from '../data/zentrixaData';

export interface EstimateTransferPayload {
  propertyType: PropertyTypeId;
  summaryText: string;
  isEmergency: boolean;
}

interface CostEstimatorSectionProps {
  onCarryEstimateToBooking: (payload: EstimateTransferPayload) => void;
}

export function CostEstimatorSection({ onCarryEstimateToBooking }: CostEstimatorSectionProps) {
  const [propertyType, setPropertyType] = useState<PropertyTypeId>('apartment');
  const [scopeSize, setScopeSize] = useState<ScopeSizeId>('single_zone');
  const [serviceTier, setServiceTier] = useState<ServiceTierId>('thermal_only');

  const estimate = useMemo(
    () => calculateEstimate(propertyType, scopeSize, serviceTier),
    [propertyType, scopeSize, serviceTier]
  );

  const handleCarryToBooking = () => {
    onCarryEstimateToBooking({
      propertyType,
      summaryText: estimate.summaryText,
      isEmergency: serviceTier === 'emergency_dispatch',
    });
  };

  return (
    <section id="estimator" className="py-20 sm:py-24 lg:py-28 bg-[#F6F7F9] border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-amber-800 mb-3">
            <span className="w-7 h-px bg-amber-600 shrink-0" aria-hidden="true" />
            <span>Transparent Hyderabad Pricing Guide</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#0B111E] leading-[1.08]">
            Quick inspection &amp; repair cost estimator.
          </h2>
          <p className="mt-3.5 text-base text-slate-600 leading-relaxed">
            Configure your property type, affected area, and diagnostic tier for a realistic INR
            estimate before booking. Final quotes are confirmed upfront on site with zero hidden
            demolition charges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Controls */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-9 space-y-8">
            {/* Step 1: Property Type */}
            <fieldset>
              <legend className="text-sm font-semibold text-[#0B111E] mb-3.5">
                01. Property Type
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROPERTY_TYPES.map((option) => {
                  const selected = propertyType === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setPropertyType(option.id)}
                      className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                        selected
                          ? 'border-amber-600 ring-1 ring-amber-600/40 bg-amber-50/50 text-[#0B111E]'
                          : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">{option.label}</span>
                        {selected && (
                          <Check className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{option.detail}</p>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 2: Affected Area Scope */}
            <fieldset>
              <legend className="text-sm font-semibold text-[#0B111E] mb-3.5">
                02. Affected Area Scope
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SCOPE_SIZES.map((option) => {
                  const selected = scopeSize === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setScopeSize(option.id)}
                      className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                        selected
                          ? 'border-amber-600 ring-1 ring-amber-600/40 bg-amber-50/50 text-[#0B111E]'
                          : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
                      }`}
                    >
                      <div className="text-sm font-semibold">{option.label}</div>
                      <p className="mt-1 text-xs text-slate-500 leading-snug">{option.detail}</p>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 3: Service Tier */}
            <fieldset>
              <legend className="text-sm font-semibold text-[#0B111E] mb-3.5">
                03. Diagnostic &amp; Service Tier
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICE_TIERS.map((option) => {
                  const selected = serviceTier === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setServiceTier(option.id)}
                      className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                        selected
                          ? 'border-amber-600 ring-1 ring-amber-600/40 bg-amber-50/50 text-[#0B111E]'
                          : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">{option.label}</span>
                        {selected && (
                          <Check className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{option.detail}</p>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Live Estimate Output Panel */}
          <div className="relative overflow-hidden lg:col-span-5 bg-[#0B111E] text-white rounded-2xl border border-slate-800 p-7 sm:p-9 shadow-[0_20px_50px_-24px_rgba(11,17,30,0.45)] flex flex-col justify-between">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/80 to-transparent"
            />

            <div>
              <p className="text-xs font-semibold tracking-wide text-amber-400">
                Estimated Hyderabad Service Range
              </p>

              <div className="mt-3.5 font-mono text-3xl sm:text-[38px] font-semibold tracking-tight text-white tabular-nums">
                ₹{estimate.minInr.toLocaleString('en-IN')} – ₹
                {estimate.maxInr.toLocaleString('en-IN')}
              </div>

              <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between text-sm">
                <span className="text-slate-400">Estimated On-Site Duration</span>
                <span className="font-mono font-medium text-slate-100 tabular-nums">
                  {estimate.durationLabel}
                </span>
              </div>

              <div className="mt-6 space-y-3">
                <p className="text-xs font-medium text-slate-400">Included in this estimate</p>
                <ul className="space-y-3 text-sm text-slate-200 tracking-[0.01em]">
                  {estimate.includedNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5 leading-snug">
                      <span className="text-amber-400 font-mono text-xs mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={handleCarryToBooking}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>Carry Estimate to Booking</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="mt-3 text-xs text-slate-400 text-center">
                Pre-fills your property type and price band into the WhatsApp booking request.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
