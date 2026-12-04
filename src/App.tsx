import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ThermalComparisonSection } from './components/ThermalComparisonSection';
import { ServicesSection } from './components/ServicesSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import {
  CostEstimatorSection,
  type EstimateTransferPayload,
} from './components/CostEstimatorSection';
import { CoverageCheckerSection } from './components/CoverageCheckerSection';
import {
  BookingWhatsAppSection,
  type BookingDraftState,
} from './components/BookingWhatsAppSection';
import { Footer } from './components/Footer';
import { ISSUE_CATEGORIES, TIME_SLOTS } from './data/zentrixaData';

const INITIAL_DRAFT: BookingDraftState = {
  name: '',
  phone: '',
  locality: '',
  propertyType: 'apartment',
  urgency: 'routine',
  issueCategory: ISSUE_CATEGORIES[0],
  timeSlot: TIME_SLOTS[0],
  notes: '',
  attachedEstimate: null,
};

export default function App() {
  const [bookingDraft, setBookingDraft] = useState<BookingDraftState>(INITIAL_DRAFT);
  const [handoffNotice, setHandoffNotice] = useState<string | null>(null);

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const updateDraft = useCallback((patch: Partial<BookingDraftState>) => {
    setBookingDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleHeroBookThermal = useCallback(() => {
    updateDraft({
      urgency: 'routine',
      issueCategory: ISSUE_CATEGORIES[0],
    });
    setHandoffNotice('Selected Thermal Imaging Inspection — enter your Hyderabad site details below.');
    scrollToBooking();
  }, [scrollToBooking, updateDraft]);

  const handleEmergencyDispatch = useCallback(() => {
    updateDraft({
      urgency: 'emergency',
      issueCategory: ISSUE_CATEGORIES[2],
      timeSlot: TIME_SLOTS[0],
    });
    setHandoffNotice('Urgent Leak Emergency priority enabled — complete your details to message dispatch immediately.');
    scrollToBooking();
  }, [scrollToBooking, updateDraft]);

  const handleSelectThermalScenario = useCallback(
    (issueLabel: string) => {
      updateDraft({
        urgency: 'routine',
        issueCategory: issueLabel,
      });
      setHandoffNotice(`Selected "${issueLabel}" from the thermal comparison viewer.`);
      scrollToBooking();
    },
    [scrollToBooking, updateDraft]
  );

  const handleSelectService = useCallback(
    (issueLabel: string, isEmergency = false) => {
      updateDraft({
        urgency: isEmergency ? 'emergency' : 'routine',
        issueCategory: issueLabel,
        timeSlot: isEmergency ? TIME_SLOTS[0] : bookingDraft.timeSlot,
      });
      setHandoffNotice(
        isEmergency
          ? `Urgent priority enabled for "${issueLabel}".`
          : `Pre-selected "${issueLabel}" in your booking request.`
      );
      scrollToBooking();
    },
    [bookingDraft.timeSlot, scrollToBooking, updateDraft]
  );

  const handleCarryEstimate = useCallback(
    (payload: EstimateTransferPayload) => {
      updateDraft({
        propertyType: payload.propertyType,
        urgency: payload.isEmergency ? 'emergency' : 'routine',
        attachedEstimate: payload.summaryText,
      });
      setHandoffNotice('Cost estimate carried over into your WhatsApp booking request.');
      scrollToBooking();
    },
    [scrollToBooking, updateDraft]
  );

  const handleSelectLocality = useCallback(
    (localityName: string) => {
      updateDraft({ locality: localityName });
      setHandoffNotice(`Selected ${localityName} from the Hyderabad coverage directory.`);
      scrollToBooking();
    },
    [scrollToBooking, updateDraft]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onBookClick={scrollToBooking} />

      <main className="flex-1">
        <HeroSection
          onBookThermal={handleHeroBookThermal}
          onEmergencyDispatch={handleEmergencyDispatch}
        />

        <ThermalComparisonSection
          onSelectScenarioForBooking={handleSelectThermalScenario}
        />

        <ServicesSection onSelectService={handleSelectService} />

        <CaseStudiesSection />

        <CostEstimatorSection onCarryEstimateToBooking={handleCarryEstimate} />

        <CoverageCheckerSection
          selectedLocality={bookingDraft.locality}
          onSelectLocalityForBooking={handleSelectLocality}
        />

        <BookingWhatsAppSection
          draft={bookingDraft}
          onUpdateDraft={updateDraft}
          handoffNotice={handoffNotice}
          onDismissHandoffNotice={() => setHandoffNotice(null)}
        />
      </main>

      <Footer />
    </div>
  );
}
