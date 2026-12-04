import { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, RotateCcw, X } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  HYDERABAD_LOCALITIES,
  ISSUE_CATEGORIES,
  PROPERTY_TYPES,
  TIME_SLOTS,
  type PropertyTypeId,
} from '../data/zentrixaData';

export interface BookingDraftState {
  name: string;
  phone: string;
  locality: string;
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
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);

  const propertyLabel =
    PROPERTY_TYPES.find((p) => p.id === draft.propertyType)?.label ?? 'Residential Property';

  const formattedMessage = useMemo(() => {
    const urgencyLabel =
      draft.urgency === 'emergency'
        ? 'URGENT LEAK EMERGENCY — Priority Dispatch'
        : 'Scheduled Inspection / Repair';

    const lines = [
      `Hello ${BUSINESS_CONFIG.brandName} Hyderabad,`,
      '',
      `Request Type: ${urgencyLabel}`,
      `Name: ${draft.name.trim() || '[Your Name]'}`,
      `Phone: +91 ${normalizeIndianPhone(draft.phone) || '[10-digit Mobile]'}`,
      `Locality: ${draft.locality.trim() || '[Hyderabad Area]'}`,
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
    return lines.join('\n');
  }, [draft, propertyLabel]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;
  }, [formattedMessage]);

  const validateAndSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (draft.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name so our plumber knows who to ask for.';
    }

    const cleanedPhone = normalizeIndianPhone(draft.phone);
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number (starting with 6–9).';
    }

    if (draft.locality.trim().length < 2) {
      nextErrors.locality = 'Enter your Hyderabad locality or pincode.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setIsConfirmed(true);
    } else {
      setIsConfirmed(false);
    }
  };

  const handleFieldChange = (patch: Partial<BookingDraftState>) => {
    onUpdateDraft(patch);
    if (isConfirmed) {
      setIsConfirmed(false);
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="booking" className="py-20 sm:py-24 lg:py-28 bg-[#F6F7F9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-amber-800 mb-3">
            <span className="w-7 h-px bg-amber-600 shrink-0" aria-hidden="true" />
            <span>Direct WhatsApp Inspection Dispatch</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#0B111E] leading-[1.08]">
            Book a thermal scan or plumbing visit.
          </h2>
          <p className="mt-3.5 text-base text-slate-600 leading-relaxed">
            Enter your site details below. We validate your request and prepare a structured
            WhatsApp message routed straight to Zentrixa&apos;s Hyderabad dispatch desk.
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
          {/* Booking Form */}
          <form
            onSubmit={validateAndSubmit}
            noValidate
            className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-9 space-y-6"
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
                  Mobile Number (WhatsApp) <span className="text-amber-700">*</span>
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
                    placeholder="98480 XXXXX"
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

            {/* Locality & Property Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="booking-locality"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Hyderabad Locality <span className="text-amber-700">*</span>
                </label>
                <input
                  id="booking-locality"
                  type="text"
                  list="hyderabad-locality-options"
                  value={draft.locality}
                  onChange={(e) => {
                    handleFieldChange({ locality: e.target.value });
                    if (errors.locality) setErrors((prev) => ({ ...prev, locality: undefined }));
                  }}
                  placeholder="e.g. Jubilee Hills, Gachibowli..."
                  aria-invalid={Boolean(errors.locality)}
                  className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0B111E] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-shadow ${
                    errors.locality
                      ? 'border-red-500 focus:border-red-600 focus:ring-red-600/15'
                      : 'border-slate-300 focus:border-amber-600 focus:ring-amber-600/15'
                  }`}
                />
                <datalist id="hyderabad-locality-options">
                  {HYDERABAD_LOCALITIES.map((loc) => (
                    <option key={loc.name} value={`${loc.name} (${loc.pincode})`} />
                  ))}
                </datalist>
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
                placeholder="e.g. Damp patch on 2nd-floor bedroom wall behind master bathroom tiles; no visible leak at taps."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0B111E] placeholder:text-slate-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15 focus:outline-none resize-y"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="px-6 py-3.5 text-sm font-semibold text-white bg-[#0B111E] hover:bg-amber-700 rounded-lg shadow-[0_6px_20px_-6px_rgba(11,17,30,0.3)] transition-all duration-150 cursor-pointer whitespace-nowrap"
              >
                Validate &amp; Prepare WhatsApp Dispatch
              </button>

              <p className="text-xs text-slate-500">
                No advance payment required to request an inspection slot.
              </p>
            </div>
          </form>

          {/* Live WhatsApp Message Preview & Action Panel */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col justify-between">
            <div className="px-7 py-5 bg-[#0B111E] text-white flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  WhatsApp Dispatch Summary
                </h3>
                <p className="text-xs text-slate-400 font-mono tabular-nums mt-0.5">
                  {BUSINESS_CONFIG.brandName} · {BUSINESS_CONFIG.displayPhone}
                </p>
              </div>
              <span
                className={`text-xs font-semibold ${
                  isConfirmed ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {isConfirmed ? 'Verified & Ready' : 'Live Draft'}
              </span>
            </div>

            <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
              <pre className="p-4 rounded-xl bg-[#F6F7F9] border border-slate-200/90 font-mono text-xs text-slate-800 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {formattedMessage}
              </pre>

              <div className="mt-6 pt-5 border-t border-slate-200/90 space-y-3">
                {isConfirmed ? (
                  <>
                    <div
                      role="status"
                      className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs text-emerald-900"
                    >
                      Booking details verified. Click below to open WhatsApp with your message
                      pre-filled, or copy the text directly.
                    </div>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>Send Pre-Filled WhatsApp Message</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                            <span>Copied Text</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsConfirmed(false)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Edit Details</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Complete your name, 10-digit mobile number, and Hyderabad locality on the
                      left, then click <strong>Validate &amp; Prepare WhatsApp Dispatch</strong> to
                      unlock your one-tap WhatsApp link.
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Draft Copied to Clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Current Draft</span>
                        </>
                      )}
                    </button>
                  </>
                )}

                <div className="pt-3 text-xs text-slate-500">
                  {BUSINESS_CONFIG.operatingHours}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
