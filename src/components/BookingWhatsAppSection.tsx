import { useState } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  HYDERABAD_DROPDOWN_GROUPS,
  ISSUE_CATEGORIES,
  PROPERTY_TYPES,
  TIME_SLOTS,
  type PropertyTypeId,
} from '../data/zentrixaData';

export interface BookingDraftState {
  name: string;
  phone: string;
  locality: string;
  customLocality: string;
  propertyType: PropertyTypeId;
  urgency: 'routine' | 'emergency';
  issueCategory: string;
  timeSlot: string;
  notes: string;
  attachedEstimate: string | null;
}

interface BookingWhatsAppSectionProps {
  draft: BookingDraftState;
  onUpdateDraft: (patch: Partial<BookingDraftState>) => void;
  handoffNotice: string | null;
  onDismissHandoffNotice: () => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  locality?: string;
  customLocality?: string;
}

function normalizeIndianPhone(raw: string): string {
  const digitsOnly = raw.replace(/\D/g, '');
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    return digitsOnly.slice(2);
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

export function BookingWhatsAppSection({
  draft,
  onUpdateDraft,
  handoffNotice,
  onDismissHandoffNotice,
}: BookingWhatsAppSectionProps) {
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const propertyLabel =
    PROPERTY_TYPES.find((p) => p.id === draft.propertyType)?.label ?? 'Residential Property';

  const handleFieldChange = (patch: Partial<BookingDraftState>) => {
    onUpdateDraft(patch);
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (draft.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }

    const cleanedPhone = normalizeIndianPhone(draft.phone);
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }

    if (!draft.locality) {
      nextErrors.locality = 'Please select your Hyderabad area from the dropdown.';
    }

    if (draft.locality === 'Other Hyderabad Area' && draft.customLocality.trim().length < 2) {
      nextErrors.customLocality = 'Please enter your locality or street name.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const resolvedLocality =
      draft.locality === 'Other Hyderabad Area' ? draft.customLocality.trim() : draft.locality;

    const urgencyLabel =
      draft.urgency === 'emergency'
        ? 'URGENT LEAK EMERGENCY — Priority Dispatch'
        : 'Scheduled Inspection / Repair';

    const lines = [
      `Hello ${BUSINESS_CONFIG.brandName} Hyderabad,`,
      '',
      `Request Type: ${urgencyLabel}`,
      `Name: ${draft.name.trim()}`,
      `Phone: +91 ${cleanedPhone}`,
      `Area: ${resolvedLocality}`,
      `Property Type: ${propertyLabel}`,
      `Issue: ${draft.issueCategory}`,
      `Preferred Timing: ${draft.timeSlot}`,
    ];

    if (draft.attachedEstimate) {
      lines.push(`Estimator Reference: ${draft.attachedEstimate}`);
    }

    if (draft.notes.trim()) {
      lines.push(`Site Notes: ${draft.notes.trim()}`);
    }

    lines.push('', 'Please confirm technician availability and arrival window.');

    const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;

    setSubmittedUrl(whatsappUrl);

    // Programmatic anchor click preserves user gesture cleanly without calling window.open
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#F6F7F9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-amber-800 mb-3">
            <span className="w-7 h-px bg-amber-600 shrink-0" aria-hidden="true" />
            <span>Book an Inspection</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#0B111E] leading-[1.08]">
            Schedule a thermal scan or plumbing visit in Hyderabad.
          </h1>
          <p className="mt-3.5 text-base text-slate-600 leading-relaxed">
            Select your Hyderabad locality and issue details below. Submitting redirects straight to
            our WhatsApp dispatch desk with your details ready to send.
          </p>
        </div>

        {handoffNotice && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3.5 flex items-center justify-between gap-4 text-sm text-amber-950"
          >
            <span>{handoffNotice}</span>
            <button
              type="button"
              onClick={onDismissHandoffNotice}
              aria-label="Dismiss notice"
              className="p-1 text-amber-800 hover:text-amber-950 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Clean Booking Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-9 space-y-6"
          >
            {/* Urgency Mode Switch */}
            <div>
              <span className="block text-sm font-semibold text-[#0B111E] mb-2.5">
                Dispatch Priority
              </span>
              <div
                role="group"
                aria-label="Dispatch priority"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                <button
                  type="button"
                  aria-pressed={draft.urgency === 'routine'}
                  onClick={() => handleFieldChange({ urgency: 'routine' })}
                  className={`text-left px-4 py-3.5 rounded-xl border transition-colors cursor-pointer ${
                    draft.urgency === 'routine'
                      ? 'border-[#0B111E] bg-[#0B111E] text-white'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="text-sm font-semibold">Scheduled Inspection</div>
                  <div
                    className={`text-xs mt-0.5 ${
                      draft.urgency === 'routine' ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    Same-day or preferred time slot
                  </div>
                </button>

                <button
                  type="button"
                  aria-pressed={draft.urgency === 'emergency'}
                  onClick={() =>
                    handleFieldChange({
                      urgency: 'emergency',
                      timeSlot: 'Earliest Available Today',
                    })
                  }
                  className={`text-left px-4 py-3.5 rounded-xl border transition-colors cursor-pointer ${
                    draft.urgency === 'emergency'
                      ? 'border-amber-600 bg-amber-600 text-white'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-amber-300'
                  }`}
                >
                  <div className="text-sm font-semibold">Urgent Leak Emergency</div>
                  <div
                    className={`text-xs mt-0.5 ${
                      draft.urgency === 'emergency' ? 'text-amber-50' : 'text-slate-500'
                    }`}
                  >
                    Active burst, slab drip, or shutoff needed
                  </div>
                </button>
              </div>
            </div>

            {/* Attached Estimate Reference */}
            {draft.attachedEstimate && (
              <div className="rounded-xl border border-slate-200 bg-[#F6F7F9] px-4 py-3.5 flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    Attached Cost Estimator Reference
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-[#0B111E]">
                    {draft.attachedEstimate}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleFieldChange({ attachedEstimate: null })}
                  className="text-xs font-medium text-slate-500 hover:text-[#0B111E] underline underline-offset-2 shrink-0 cursor-pointer"
                >
                  Remove
                </button>
              </div>
            )}

            {/* Contact Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Your Name <span className="text-amber-700">*</span>
                </label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  value={draft.name}
                  onChange={(e) => {
                    handleFieldChange({ name: e.target.value });
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="e.g. Karthik Reddy"
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0B111E] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
                    errors.name
                      ? 'border-red-500 focus:border-red-600 focus:ring-red-600/15'
                      : 'border-slate-300 focus:border-amber-600 focus:ring-amber-600/15'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Mobile Number <span className="text-amber-700">*</span>
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 text-sm font-mono text-slate-600 bg-slate-100 border border-r-0 border-slate-300 rounded-l-lg">
                    +91
                  </span>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    value={draft.phone}
                    onChange={(e) => {
                      handleFieldChange({ phone: e.target.value });
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="97001 XXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full px-3.5 py-2.5 text-sm font-mono rounded-r-lg border bg-white text-[#0B111E] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
                      errors.phone
                        ? 'border-red-500 focus:border-red-600 focus:ring-red-600/15'
                        : 'border-slate-300 focus:border-amber-600 focus:ring-amber-600/15'
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Hyderabad Locality Dropdown & Property Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="booking-locality"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Hyderabad Locality <span className="text-amber-700">*</span>
                </label>
                <select
                  id="booking-locality"
                  value={draft.locality}
                  onChange={(e) => {
                    handleFieldChange({ locality: e.target.value });
                    if (errors.locality) setErrors((prev) => ({ ...prev, locality: undefined }));
                  }}
                  aria-invalid={Boolean(errors.locality)}
                  className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0B111E] focus:outline-none focus:ring-2 transition-shadow ${
                    errors.locality
                      ? 'border-red-500 focus:border-red-600 focus:ring-red-600/15'
                      : 'border-slate-300 focus:border-amber-600 focus:ring-amber-600/15'
                  }`}
                >
                  <option value="">Select your Hyderabad area</option>
                  {HYDERABAD_DROPDOWN_GROUPS.map((group) => (
                    <optgroup key={group.zone} label={group.zone}>
                      {group.areas.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                {errors.locality && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.locality}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-property-type"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Property Type
                </label>
                <select
                  id="booking-property-type"
                  value={draft.propertyType}
                  onChange={(e) =>
                    handleFieldChange({ propertyType: e.target.value as PropertyTypeId })
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0B111E] focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15 focus:outline-none"
                >
                  {PROPERTY_TYPES.map((prop) => (
                    <option key={prop.id} value={prop.id}>
                      {prop.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Conditional Custom Area Input when "Other Hyderabad Area" is chosen */}
            {draft.locality === 'Other Hyderabad Area' && (
              <div>
                <label
                  htmlFor="booking-custom-locality"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Specify Your Area / Street <span className="text-amber-700">*</span>
                </label>
                <input
                  id="booking-custom-locality"
                  type="text"
                  value={draft.customLocality}
                  onChange={(e) => {
                    handleFieldChange({ customLocality: e.target.value });
                    if (errors.customLocality) {
                      setErrors((prev) => ({ ...prev, customLocality: undefined }));
                    }
                  }}
                  placeholder="Enter your neighborhood, colony, or landmark"
                  aria-invalid={Boolean(errors.customLocality)}
                  className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0B111E] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
                    errors.customLocality
                      ? 'border-red-500 focus:border-red-600 focus:ring-red-600/15'
                      : 'border-slate-300 focus:border-amber-600 focus:ring-amber-600/15'
                  }`}
                />
                {errors.customLocality && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.customLocality}
                  </p>
                )}
              </div>
            )}

            {/* Issue & Time Slot Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="booking-issue"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Primary Issue
                </label>
                <select
                  id="booking-issue"
                  value={draft.issueCategory}
                  onChange={(e) => handleFieldChange({ issueCategory: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0B111E] focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15 focus:outline-none"
                >
                  {ISSUE_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-slot"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Preferred Time Window
                </label>
                <select
                  id="booking-slot"
                  value={draft.timeSlot}
                  onChange={(e) => handleFieldChange({ timeSlot: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0B111E] focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15 focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Optional Notes */}
            <div>
              <label
                htmlFor="booking-notes"
                className="block text-sm font-semibold text-slate-900 mb-1.5"
              >
                Brief Site Details <span className="font-normal text-slate-500">(optional)</span>
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={draft.notes}
                onChange={(e) => handleFieldChange({ notes: e.target.value })}
                placeholder="e.g. Damp patch on bedroom wall behind master bathroom tiles; no visible leak at taps."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0B111E] placeholder:text-slate-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15 focus:outline-none resize-y"
              />
            </div>

            {/* Direct Submit & Redirect to WhatsApp */}
            <div className="pt-2 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg shadow-[0_6px_20px_-6px_rgba(21,128,61,0.45)] transition-all duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Submit &amp; Redirect to WhatsApp</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <p className="text-xs text-slate-500">
                  No advance payment required to confirm an inspection.
                </p>
              </div>

              {submittedUrl && (
                <div
                  role="status"
                  className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-950"
                >
                  <span>Redirecting to WhatsApp with your booking details.</span>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-2 whitespace-nowrap"
                  >
                    <span>Open WhatsApp manually</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </form>

          {/* Clean Direct Dispatch Information Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#0B111E] text-white rounded-2xl border border-slate-800 p-7">
              <p className="text-xs font-semibold tracking-wide text-amber-400">
                Direct Hyderabad Desk
              </p>
              <a
                href={`tel:+${BUSINESS_CONFIG.whatsappNumber}`}
                className="mt-2 block font-mono text-2xl font-semibold text-white hover:text-amber-400 transition-colors tabular-nums"
              >
                {BUSINESS_CONFIG.displayPhone}
              </a>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                {BUSINESS_CONFIG.operatingHours}
              </p>

              <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
                <p className="text-xs font-semibold text-slate-300">What happens next</p>
                <ol className="space-y-3 text-sm text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-amber-400 mt-0.5">01.</span>
                    <span>Your request opens directly in WhatsApp for immediate confirmation.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-amber-400 mt-0.5">02.</span>
                    <span>
                      Our senior plumber arrives equipped with calibrated thermal imaging gear.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-amber-400 mt-0.5">03.</span>
                    <span>
                      Exact leak location and transparent quote shared before any repair work starts.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
