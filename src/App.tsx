import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HomeOverviewSection } from './components/HomeOverviewSection';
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
import { WhatsAppFloatButton } from './components/WhatsAppFloatButton';
import {
  HYDERABAD_DROPDOWN_GROUPS,
  ISSUE_CATEGORIES,
  TIME_SLOTS,
} from './data/zentrixaData';
import { RouterProvider, useRouter } from './lib/router';

const INITIAL_DRAFT: BookingDraftState = {
  name: '',
  phone: '',
  locality: '',
  customLocality: '',
  propertyType: 'apartment',
  urgency: 'routine',
  issueCategory: ISSUE_CATEGORIES[0],
  timeSlot: TIME_SLOTS[0],
  notes: '',
  attachedEstimate: null,
};

const ALL_DROPDOWN_AREAS = HYDERABAD_DROPDOWN_GROUPS.flatMap((group) => group.areas);

function resolveDropdownLocality(rawLocality: string): {
  locality: string;
  customLocality: string;
} {
  const trimmed = rawLocality.trim();
  const exact = ALL_DROPDOWN_AREAS.find(
    (area) => area.toLowerCase() === trimmed.toLowerCase()
  );
  if (exact) {
    return { locality: exact, customLocality: '' };
  }
  const partial = ALL_DROPDOWN_AREAS.find((area) =>
    area.toLowerCase().includes(trimmed.split('&')[0].trim().toLowerCase())
  );
  if (partial && partial !== 'Other Hyderabad Area') {
    return { locality: partial, customLocality: '' };
  }
  return { locality: 'Other Hyderabad Area', customLocality: trimmed };
}

function ZentrixaPages() {
  const { pathname, navigate } = useRouter();
  const [bookingDraft, setBookingDraft] = useState<BookingDraftState>(INITIAL_DRAFT);
  const [handoffNotice, setHandoffNotice] = useState<string | null>(null);

  const updateDraft = useCallback((patch: Partial<BookingDraftState>) => {
    setBookingDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleHeroBookThermal = useCallback(() => {
    updateDraft({
      urgency: 'routine',
      issueCategory: ISSUE_CATEGORIES[0],
    });
    setHandoffNotice('Selected Thermal Imaging Inspection — complete your Hyderabad site details below.');
    navigate('/book');
  }, [navigate, updateDraft]);

  const handleEmergencyDispatch = useCallback(() => {
    updateDraft({
      urgency: 'emergency',
      issueCategory: ISSUE_CATEGORIES[2],
      timeSlot: TIME_SLOTS[0],
    });
    setHandoffNotice('Urgent Leak Emergency priority enabled — submit to connect on WhatsApp immediately.');
    navigate('/book');
  }, [navigate, updateDraft]);

  const handleSelectThermalScenario = useCallback(
    (issueLabel: string) => {
      updateDraft({
        urgency: 'routine',
        issueCategory: issueLabel,
      });
      setHandoffNotice(`Selected "${issueLabel}" from Thermal Detection.`);
      navigate('/book');
    },
    [navigate, updateDraft]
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
          : `Selected "${issueLabel}" for your inspection.`
      );
      navigate('/book');
    },
    [bookingDraft.timeSlot, navigate, updateDraft]
  );

  const handleCarryEstimate = useCallback(
    (payload: EstimateTransferPayload) => {
      updateDraft({
        propertyType: payload.propertyType,
        urgency: payload.isEmergency ? 'emergency' : 'routine',
        attachedEstimate: payload.summaryText,
      });
      setHandoffNotice('Cost estimate carried over into your booking request.');
      navigate('/book');
    },
    [navigate, updateDraft]
  );

  const handleSelectLocality = useCallback(
    (localityName: string) => {
      const resolved = resolveDropdownLocality(localityName);
      updateDraft({
        locality: resolved.locality,
        customLocality: resolved.customLocality,
      });
      setHandoffNotice(`Selected ${localityName} from Hyderabad Service Areas.`);
      navigate('/book');
    },
    [navigate, updateDraft]
  );

  const renderActivePage = () => {
    switch (pathname) {
      case '/thermal-detection':
        return (
          <ThermalComparisonSection
            onSelectScenarioForBooking={handleSelectThermalScenario}
          />
        );
      case '/services':
        return (
          <>
            <ServicesSection onSelectService={handleSelectService} />
            <CaseStudiesSection />
          </>
        );
      case '/estimator':
        return <CostEstimatorSection onCarryEstimateToBooking={handleCarryEstimate} />;
      case '/coverage':
        return (
          <CoverageCheckerSection
            selectedLocality={bookingDraft.locality}
            onSelectLocalityForBooking={handleSelectLocality}
          />
        );
      case '/book':
        return (
          <BookingWhatsAppSection
            draft={bookingDraft}
            onUpdateDraft={updateDraft}
            handoffNotice={handoffNotice}
            onDismissHandoffNotice={() => setHandoffNotice(null)}
          />
        );
      case '/':
      default:
        return (
          <>
            <HeroSection
              onBookThermal={handleHeroBookThermal}
              onEmergencyDispatch={handleEmergencyDispatch}
            />
            <HomeOverviewSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-[#0B111E]">
      <Navbar />
      <main className="flex-1">{renderActivePage()}</main>
      <Footer />
      <WhatsAppFloatButton />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <ZentrixaPages />
    </RouterProvider>
  );
}
