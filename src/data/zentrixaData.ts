export const BUSINESS_CONFIG = {
  brandName: 'Zentrixa',
  city: 'Hyderabad',
  experienceYears: '30+',
  // Update this single number (country code + 10 digits, no + or spaces) to route WhatsApp requests live
  whatsappNumber: '919700189654',
  displayPhone: '+91 97001 89654',
  operatingHours: '7:00 AM – 10:00 PM Daily · 24/7 Emergency Leak Dispatch',
  serviceBase: 'Jubilee Hills & Greater Hyderabad Metropolitan Area',
} as const;

export const MEDIA_ASSETS = {
  heroThermal: '/src/assets/images/hero_thermal_inspection_1796410278890.jpg',
  leakWallVisible: '/src/assets/images/leak_wall_visible_1796410279212.jpg',
  leakWallThermal: '/src/assets/images/leak_wall_thermal_1796410279944.jpg',
  leakCeilingVisible: '/src/assets/images/leak_ceiling_visible_1796410280851.jpg',
  leakCeilingThermal: '/src/assets/images/leak_ceiling_thermal_1796410282233.jpg',
  commercialManifoldVisible: '/src/assets/images/commercial_manifold_visible_1796410284040.jpg',
} as const;

export interface ThermalScenario {
  id: 'bathroom-wall' | 'ceiling-slab' | 'commercial-manifold';
  tabLabel: string;
  title: string;
  locationContext: string;
  visibleImage: string;
  thermalImage: string;
  useSyntheticThermalFilter?: boolean;
  ambientTempC: string;
  leakCoreTempC: string;
  deltaTempC: string;
  scanTime: string;
  findingSummary: string;
  tilesSaved: string;
}

export const THERMAL_SCENARIOS: ThermalScenario[] = [
  {
    id: 'bathroom-wall',
    tabLabel: 'Concealed Bathroom Wall',
    title: 'Concealed Shower Mixer & Riser Pipe Leak',
    locationContext: 'Residential Apartment · Matte Stone Tile Wall',
    visibleImage: MEDIA_ASSETS.leakWallVisible,
    thermalImage: MEDIA_ASSETS.leakWallThermal,
    ambientTempC: '31.4°C',
    leakCoreTempC: '23.1°C',
    deltaTempC: '-8.3°C',
    scanTime: '18 mins',
    findingSummary:
      'Infrared imaging reveals a distinct cool moisture plume spreading behind intact wall tiles from a hairline CPVC elbow joint—pinpointed to a 15 cm repair window.',
    tilesSaved: '14 intact tiles preserved',
  },
  {
    id: 'ceiling-slab',
    tabLabel: 'Ceiling & Slab Seepage',
    title: 'Inter-Floor Concrete Slab & Overhead Line Seepage',
    locationContext: 'Duplex Residence · Recessed Gypsum & RCC Slab',
    visibleImage: MEDIA_ASSETS.leakCeilingVisible,
    thermalImage: MEDIA_ASSETS.leakCeilingThermal,
    ambientTempC: '30.2°C',
    leakCoreTempC: '22.6°C',
    deltaTempC: '-7.6°C',
    scanTime: '24 mins',
    findingSummary:
      'Traces exact water travel along the RCC slab joint before dampness stains the plaster, isolating the true upstairs drain trap instead of guessing across the living room ceiling.',
    tilesSaved: 'Zero false-ceiling demolition',
  },
  {
    id: 'commercial-manifold',
    tabLabel: 'Commercial Pipe Network',
    title: 'Pressurized Booster Manifold & Isolation Flange Check',
    locationContext: 'Commercial Facility · Copper & Stainless Header',
    visibleImage: MEDIA_ASSETS.commercialManifoldVisible,
    thermalImage: MEDIA_ASSETS.commercialManifoldVisible,
    useSyntheticThermalFilter: true,
    ambientTempC: '29.8°C',
    leakCoreTempC: '19.4°C',
    deltaTempC: '-10.4°C',
    scanTime: '32 mins',
    findingSummary:
      'Pinpoints pressure-drop seepage and thermal loss along multi-line commercial distribution risers without shutting down water supply to active office floors.',
    tilesSaved: 'Zero operational downtime',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  sector: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
  image?: string;
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Non-Destructive Thermal Imaging Leak Detection',
    sector: 'Residential & Commercial',
    summary:
      'High-sensitivity infrared thermography detects temperature differentials behind marble, ceramic tiles, plaster, and RCC slabs so we locate the exact failure point before touching a chisel.',
    deliverables: [
      'Concealed hot and cold supply line tracing',
      'Bathroom, balcony, and terrace seepage mapping',
      'Underground sump-to-overhead pipeline pinpointing',
      'Digital thermal photo report for owners or society committees',
    ],
    featured: true,
  },
  {
    number: '02.',
    title: 'Targeted Concealed Pipe Repair & Repiping',
    sector: 'Residential & Commercial',
    summary:
      'Once isolated thermally, our 30+ year master plumbers open only the affected tile or chase, replace failed CPVC, UPVC, GI, or copper sections, and pressure-test before closing.',
    deliverables: [
      'Hydrostatic pressure testing after every joint repair',
      'Clean single-tile opening and waterproofing seal',
      'Legacy GI-to-CPVC vertical riser upgrades',
    ],
  },
  {
    number: '03.',
    title: 'Commercial Manifold, Pump & Pressure Systems',
    sector: 'Offices · Hotels · Hospitals',
    summary:
      'Engineered diagnostics and maintenance for high-demand commercial networks—booster pumps, hydro-pneumatic tanks, isolation headers, and multi-floor risers.',
    deliverables: [
      'Scheduled thermal audits for facility management teams',
      'Pressure balancing valves & PRV calibration',
      'After-hours isolation to prevent workplace disruption',
    ],
    image: MEDIA_ASSETS.commercialManifoldVisible,
  },
  {
    number: '04.',
    title: 'Residential Fixture, Bath & Core Plumbing Craft',
    sector: 'Apartments & Villas',
    summary:
      'Dependable everyday plumbing built to last decades: concealed diverters, wall-hung cisterns, solar water heater tie-ins, water softeners, and drain slope corrections.',
    deliverables: [
      'Grohe, Jaquar, and Kohler concealed body installations',
      'Overhead tank float valves, auto-controllers & booster pumps',
      'Kitchen grease trap & floor trap backflow remedies',
    ],
  },
  {
    number: '05.',
    title: 'Urgent Leak Isolation & Emergency Response',
    sector: 'Same-Day Hyderabad Dispatch',
    summary:
      'Rapid dispatch across Hyderabad when a hidden burst pipe, rising water bill, or ceiling drip threatens hardwood flooring, electrical panels, or tenant spaces.',
    deliverables: [
      'Immediate valve isolation and live thermal pinpointing',
      'Same-day containment and permanent line restoration',
      'Direct coordination via WhatsApp with photo updates',
    ],
  },
];

export interface CaseStudy {
  id: string;
  locality: string;
  propertyCategory: string;
  headlineMetric: string;
  metricContext: string;
  title: string;
  before: string;
  outcome: string;
  clientAttribution: string;
}

export const HYDERABAD_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'jubilee-hills-duplex',
    locality: 'Jubilee Hills Road No. 36',
    propertyCategory: 'Independent Duplex Villa',
    headlineMetric: '₹1.8L Saved',
    metricContext: 'Avoided full Italian marble bathroom strip-out',
    title: 'Hidden hot-water elbow leak pinpointed behind book-matched marble',
    before:
      'Two contractors had recommended breaking an entire 110 sq ft shower wall to locate dampness seeping into the master wardrobe.',
    outcome:
      'Zentrixa completed a 22-minute thermal scan, isolated a 4 cm hairline crack at the diverter hot inlet, accessed from the rear utility shaft, and restored full line pressure the same afternoon.',
    clientAttribution: 'Raghavendra Rao · Homeowner, Jubilee Hills',
  },
  {
    id: 'gachibowli-it-floor',
    locality: 'Gachibowli Financial District',
    propertyCategory: 'Commercial Tech Office (3rd Floor)',
    headlineMetric: '35 Mins',
    metricContext: 'Full slab seepage mapped with zero floor shutdown',
    title: 'Ceiling drip above server corridor traced to pantry drain line 9 meters away',
    before:
      'Water was dripping above a critical office corridor with no visible pipe overhead, risking electrical conduit damage.',
    outcome:
      'Infrared thermography tracked the cold water channel traveling across the concrete slab beam back to a fractured pantry trap 9 meters away. Repaired after business hours with zero tenant downtime.',
    clientAttribution: 'Meenakshi Deshmukh · Facility Head, Gachibowli',
  },
  {
    id: 'banjara-hills-hospitality',
    locality: 'Banjara Hills Road No. 12',
    propertyCategory: 'Boutique Restaurant & Kitchen',
    headlineMetric: '-42% Water Loss',
    metricContext: 'Verified on municipal meter within 14 days',
    title: 'Under-floor kitchen supply leak detected beneath commercial kota stone',
    before:
      'Unexplained monthly tanker refills and soft floor mortar pointed to a concealed sub-slab leak threatening kitchen operations.',
    outcome:
      'Zentrixa mapped the pressurized line overnight using thermal imaging, lifted two exact floor slabs before morning prep, replaced the corroded union, and cut monthly water spend immediately.',
    clientAttribution: 'Syed Farhan Ali · Managing Partner, Banjara Hills',
  },
];

export type PropertyTypeId = 'apartment' | 'villa' | 'commercial_office' | 'hospitality_industrial';
export type ScopeSizeId = 'single_zone' | 'multi_zone' | 'full_property';
export type ServiceTierId = 'thermal_only' | 'thermal_and_repair' | 'preventive_audit' | 'emergency_dispatch';

export interface EstimatorOption<T extends string> {
  id: T;
  label: string;
  detail: string;
}

export const PROPERTY_TYPES: EstimatorOption<PropertyTypeId>[] = [
  { id: 'apartment', label: 'Apartment / Flat', detail: '2–4 BHK residential unit' },
  { id: 'villa', label: 'Independent Villa', detail: 'Duplex, bungalow, or gated villa' },
  { id: 'commercial_office', label: 'Commercial Office / Retail', detail: 'Offices, clinics, showrooms' },
  { id: 'hospitality_industrial', label: 'Hotel / Hospital / Facility', detail: 'Multi-floor risers & pump rooms' },
];

export const SCOPE_SIZES: EstimatorOption<ScopeSizeId>[] = [
  { id: 'single_zone', label: 'Single Zone / 1 Room', detail: 'One bathroom, kitchen, or ceiling patch' },
  { id: 'multi_zone', label: 'Multi-Zone / 1 Floor', detail: '2–3 wet areas or interconnected slab' },
  { id: 'full_property', label: 'Full Property Audit', detail: 'Entire residence, terrace, or commercial floor' },
];

export const SERVICE_TIERS: EstimatorOption<ServiceTierId>[] = [
  { id: 'thermal_only', label: 'Thermal Leak Scan Only', detail: 'Pinpoint mapping + thermal photos' },
  { id: 'thermal_and_repair', label: 'Thermal Scan + Targeted Repair', detail: 'Pinpointing plus standard concealed fix' },
  { id: 'preventive_audit', label: 'Plumbing & Pressure Health Audit', detail: 'Valves, risers, seepage & pressure check' },
  { id: 'emergency_dispatch', label: 'Urgent Same-Day Dispatch', detail: 'Priority isolation & thermal detection' },
];

export interface EstimateResult {
  minInr: number;
  maxInr: number;
  durationLabel: string;
  summaryText: string;
  includedNotes: string[];
}

export function calculateEstimate(
  property: PropertyTypeId,
  scope: ScopeSizeId,
  tier: ServiceTierId
): EstimateResult {
  const baseByProperty: Record<PropertyTypeId, number> = {
    apartment: 1600,
    villa: 2400,
    commercial_office: 3400,
    hospitality_industrial: 5200,
  };

  const scopeMultiplier: Record<ScopeSizeId, number> = {
    single_zone: 1,
    multi_zone: 1.55,
    full_property: 2.3,
  };

  const tierAddition: Record<ServiceTierId, { mult: number; flatMin: number; flatMax: number; duration: string }> = {
    thermal_only: { mult: 1.0, flatMin: 0, flatMax: 450, duration: '30 – 45 mins' },
    thermal_and_repair: { mult: 1.15, flatMin: 1800, flatMax: 4200, duration: '2 – 4 hours' },
    preventive_audit: { mult: 1.1, flatMin: 700, flatMax: 1500, duration: '60 – 90 mins' },
    emergency_dispatch: { mult: 1.25, flatMin: 900, flatMax: 1800, duration: 'Priority 45 – 90 mins' },
  };

  const base = baseByProperty[property] * scopeMultiplier[scope];
  const tierConfig = tierAddition[tier];

  const rawMin = base * tierConfig.mult + tierConfig.flatMin;
  const rawMax = base * tierConfig.mult * 1.22 + tierConfig.flatMax;

  const minInr = Math.round(rawMin / 100) * 100;
  const maxInr = Math.round(rawMax / 100) * 100;

  const propertyLabel = PROPERTY_TYPES.find((p) => p.id === property)?.label ?? property;
  const scopeLabel = SCOPE_SIZES.find((s) => s.id === scope)?.label ?? scope;
  const tierLabel = SERVICE_TIERS.find((t) => t.id === tier)?.label ?? tier;

  const includedNotes = [
    'Calibrated handheld infrared thermal camera inspection',
    'Master plumber diagnostic assessment (30+ years field expertise)',
    tier === 'thermal_and_repair'
      ? 'Includes standard targeted pipe opening & joint repair labor (specialized fittings billed at actuals)'
      : 'Inspection fee is credited if you proceed with Zentrixa full repair on the same visit',
  ];

  return {
    minInr,
    maxInr,
    durationLabel: tierConfig.duration,
    summaryText: `${propertyLabel} · ${scopeLabel} · ${tierLabel} (Est. ₹${minInr.toLocaleString('en-IN')} – ₹${maxInr.toLocaleString('en-IN')})`,
    includedNotes,
  };
}

export type HyderabadZone = 'All Zones' | 'Central' | 'West / IT Corridor' | 'North & Secunderabad' | 'South & East';

export interface HyderabadLocality {
  name: string;
  zone: Exclude<HyderabadZone, 'All Zones'>;
  pincode: string;
  etaWindow: string;
  emergencyReady: boolean;
  sectors: string;
  landmarks: string;
}

export const HYDERABAD_LOCALITIES: HyderabadLocality[] = [
  { name: 'Jubilee Hills', zone: 'Central', pincode: '500033', etaWindow: '30 – 45 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: 'Checkpost, Road No. 36, Film Nagar' },
  { name: 'Banjara Hills', zone: 'Central', pincode: '500034', etaWindow: '30 – 45 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: 'Road No. 1, Road No. 12, KBR Park' },
  { name: 'Somajiguda', zone: 'Central', pincode: '500082', etaWindow: '35 – 50 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: 'Raj Bhavan Rd, Panjagutta' },
  { name: 'Begumpet', zone: 'Central', pincode: '500016', etaWindow: '35 – 55 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: 'Prakash Nagar, Greenlands' },
  { name: 'Ameerpet & SR Nagar', zone: 'Central', pincode: '500038', etaWindow: '35 – 50 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: 'Mythrivanam, Balkampet' },
  { name: 'Himayatnagar & Abids', zone: 'Central', pincode: '500029', etaWindow: '45 – 65 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: 'Liberty, Basheerbagh, Narayanguda' },
  { name: 'Madhapur', zone: 'West / IT Corridor', pincode: '500081', etaWindow: '30 – 45 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: 'Ayyappa Society, Kavuri Hills, Inorbit' },
  { name: 'HITEC City', zone: 'West / IT Corridor', pincode: '500081', etaWindow: '30 – 45 mins', emergencyReady: true, sectors: 'Commercial & High-Rise', landmarks: 'Cyber Towers, Mindspace, Shilparamam' },
  { name: 'Gachibowli', zone: 'West / IT Corridor', pincode: '500032', etaWindow: '35 – 50 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: 'DLF, Telecom Nagar, IIIT Junction' },
  { name: 'Financial District & Nanakramguda', zone: 'West / IT Corridor', pincode: '500032', etaWindow: '40 – 55 mins', emergencyReady: true, sectors: 'Commercial & Gated Villas', landmarks: 'Waverock, Wipro Circle, Puppalguda' },
  { name: 'Kondapur', zone: 'West / IT Corridor', pincode: '500084', etaWindow: '35 – 50 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: 'Botanical Garden, Kothaguda, Whitefields' },
  { name: 'Kokapet & Narsingi', zone: 'West / IT Corridor', pincode: '500075', etaWindow: '45 – 60 mins', emergencyReady: true, sectors: 'Villas & High-Rise Towers', landmarks: 'Neopolis, Gandipet, ORR Exit 1' },
  { name: 'Manikonda', zone: 'West / IT Corridor', pincode: '500089', etaWindow: '35 – 50 mins', emergencyReady: true, sectors: 'Residential & Apartments', landmarks: 'Lanco Hills, Alkapoor Township' },
  { name: 'Miyapur', zone: 'West / IT Corridor', pincode: '500049', etaWindow: '45 – 65 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: 'Allwyn Cross Rd, Madeenaguda' },
  { name: 'Kukatpally & KPHB', zone: 'North & Secunderabad', pincode: '500072', etaWindow: '40 – 60 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: 'JNTU, Forum Mall, Nizampet Rd' },
  { name: 'Secunderabad', zone: 'North & Secunderabad', pincode: '500003', etaWindow: '45 – 65 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: 'Paradise, Marredpally, Trimulgherry' },
  { name: 'Sainikpuri & Yapral', zone: 'North & Secunderabad', pincode: '500094', etaWindow: '55 – 75 mins', emergencyReady: false, sectors: 'Independent Homes & Villas', landmarks: 'AS Rao Nagar, Defence Colony' },
  { name: 'Kompally & Bowenpally', zone: 'North & Secunderabad', pincode: '500014', etaWindow: '50 – 70 mins', emergencyReady: false, sectors: 'Villas & Commercial', landmarks: 'Suchitra, NH-44 Corridor' },
  { name: 'Tolichowki & Shaikpet', zone: 'South & East', pincode: '500008', etaWindow: '30 – 45 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: '7 Tombs Rd, Paramount Colony' },
  { name: 'Mehdipatnam & Masab Tank', zone: 'South & East', pincode: '500028', etaWindow: '35 – 50 mins', emergencyReady: true, sectors: 'Residential & Commercial', landmarks: 'NMDC, Rethibowli, Humayun Nagar' },
  { name: 'Attapur & Rajendranagar', zone: 'South & East', pincode: '500048', etaWindow: '45 – 60 mins', emergencyReady: true, sectors: 'Residential & Villas', landmarks: 'PVNR Expressway, Pillar 143' },
  { name: 'Uppal & Habsiguda', zone: 'South & East', pincode: '500039', etaWindow: '55 – 75 mins', emergencyReady: false, sectors: 'Residential & Commercial', landmarks: 'Tarnaka, Nacharam, Ramanthapur' },
  { name: 'LB Nagar & Dilsukhnagar', zone: 'South & East', pincode: '500074', etaWindow: '55 – 75 mins', emergencyReady: false, sectors: 'Residential & Commercial', landmarks: 'Kothapet, Nagole, Vanasthalipuram' },
  { name: 'Shamshabad & Airport Corridor', zone: 'South & East', pincode: '501218', etaWindow: '60 – 80 mins', emergencyReady: false, sectors: 'Commercial & Hospitality', landmarks: 'RGIA, Pahadi Shareef, ORR' },
];

export interface HyderabadDropdownGroup {
  zone: string;
  areas: string[];
}

export const HYDERABAD_DROPDOWN_GROUPS: HyderabadDropdownGroup[] = [
  {
    zone: 'Banjara Hills & Jubilee Hills',
    areas: [
      'Banjara Hills Road No. 1',
      'Banjara Hills Road No. 2',
      'Banjara Hills Road No. 3',
      'Banjara Hills Road No. 10',
      'Banjara Hills Road No. 12',
      'Banjara Hills Road No. 14',
      'Jubilee Hills Checkpost',
      'Jubilee Hills Road No. 36',
      'Jubilee Hills Road No. 45',
      'Film Nagar',
    ],
  },
  {
    zone: 'West & IT Corridor',
    areas: [
      'Gachibowli',
      'Madhapur',
      'HITEC City',
      'Kondapur',
      'Financial District / Nanakramguda',
      'Manikonda',
      'Kokapet',
      'Narsingi',
      'Miyapur',
      'Hafeezpet',
      'Chandanagar',
    ],
  },
  {
    zone: 'Central Hyderabad',
    areas: [
      'Masab Tank',
      'Mehdipatnam',
      'Tolichowki',
      'Shaikpet',
      'Somajiguda',
      'Panjagutta',
      'Begumpet',
      'Ameerpet',
      'Khairatabad',
      'Lakdikapul',
      'Himayatnagar',
      'Abids',
    ],
  },
  {
    zone: 'North & Secunderabad',
    areas: [
      'Kukatpally / KPHB',
      'Secunderabad',
      'Marredpally',
      'Trimulgherry',
      'Sainikpuri / AS Rao Nagar',
      'Kompally',
      'Bowenpally',
    ],
  },
  {
    zone: 'South & East Hyderabad',
    areas: [
      'Attapur',
      'Rajendranagar',
      'Uppal',
      'Habsiguda',
      'Tarnaka',
      'LB Nagar',
      'Dilsukhnagar',
      'Shamshabad',
      'Other Hyderabad Area',
    ],
  },
];

export const ISSUE_CATEGORIES = [
  'Hidden Wall / Tile Dampness (Thermal Scan)',
  'Ceiling / Inter-Floor Slab Seepage',
  'Concealed Pipe Burst / Sudden High Water Bill',
  'Commercial Pump, Manifold, or Riser Issue',
  'Bathroom / Kitchen Fixture & Pipe Upgrade',
  'General Residential / Commercial Plumbing Repair',
] as const;

export const TIME_SLOTS = [
  'Earliest Available Today',
  'Morning (8:00 AM – 11:30 AM)',
  'Midday (12:00 PM – 3:30 PM)',
  'Evening (4:00 PM – 7:30 PM)',
  'After-Hours Commercial Slot',
] as const;
