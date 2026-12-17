export type PageRoute =
  | '/'
  | '/about'
  | '/chairman'
  | '/programmes'
  | '/events'
  | '/gallery'
  | '/transparency'
  | '/contact'
  | '/donate';

export type DonationCategoryId =
  | 'general-waqf'
  | 'dedicated-waqf'
  | 'direct-daurah'
  | 'book-subsidy'
  | 'student-welfare';

export interface DonationCategory {
  id: DonationCategoryId;
  title: string;
  shortLabel: string;
  waqfPercent: number;
  immediatePercent: number;
  narrationCode: string;
  windowSummary: string;
  description: string;
}

export interface ProgrammePillar {
  id: string;
  number: string;
  title: string;
  arabicSubtitle: string;
  shortDescription: string;
  highlights: string[];
  objectives: string[];
  activities: string[];
  beneficiaries: string[];
  fundingAlignment: string;
  donationCategoryId: DonationCategoryId;
}

export interface StrategicTarget {
  id: string;
  metric: string;
  unit: string;
  horizon: string;
  title: string;
  detail: string;
}

export interface CoreValue {
  term: string;
  arabicTransliteration: string;
  englishTitle: string;
  description: string;
}

export interface UpcomingEvent {
  id: string;
  tag: string;
  title: string;
  edition?: string;
  speaker: string;
  dateRange: string;
  timeRange: string;
  venue: string;
  location: string;
  registrationFee?: string;
  arrivalDepartureNote?: string;
  contactPhones: string[];
  posterSrc: string;
  posterAlt: string;
  sneakPeekPhrases: string[];
}

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: 'daurar-jamiut-tirmizi-dec-2026',
    tag: 'Upcoming Daurah',
    title: "Daurar Littafin Jami'ut Tirmizi",
    edition: 'Zama na (4) Karshe · Final Session',
    speaker: 'Sheikh Muhammad Kabiru Umar Maru',
    dateRange: '24th – 26th December, 2026',
    timeRange: '09:00 AM – 09:00 PM',
    venue: 'Nurul Huda Islamic Centre (LASANCO)',
    location: 'Kano Road, Nguru, Yobe State, Nigeria',
    registrationFee: '₦2,000',
    arrivalDepartureNote: 'Arrival: 23rd Dec · Departure: 27th Dec, 2026',
    contactPhones: ['0813 8617762', '08069546833'],
    posterSrc: '/assets/events/daurah-jamiut-tirmizi-2026.jpg',
    posterAlt:
      "Official flyer for Daurar Littafin Jami'ut Tirmizi (zama na 4 karshe) presented by Sheikh Muhammad Kabiru Umar Maru, 24th–26th December 2026 at Nurul Huda Islamic Centre, Nguru, Yobe State",
    sneakPeekPhrases: [
      "Upcoming: Daurar Littafin Jami'ut Tirmizi",
      '24th – 26th December, 2026 · Nguru, Yobe State',
      'Sheikh Muhammad Kabiru Umar Maru · Final Session',
    ],
  },
];

export interface GovernanceBody {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  mandate: string;
  responsibilities: string[];
}

export interface TransparencyDocument {
  id: string;
  referenceCode: string;
  category:
    | 'Financial Reports'
    | 'Annual Waqf Reports'
    | 'Daurah Expenditure Reports'
    | 'Book Subsidy Distribution Reports'
    | 'Endowment Updates';
  title: string;
  cycle: string;
  status: 'published-charter' | 'forthcoming';
  statusLabel: string;
  summary: string;
  pdfBody?: string[];
}

export const MEDIA_ASSETS = {
  heroCourtyard: '/src/assets/images/hero_mosque_courtyard_1796486888269.jpg',
  hadithLibrary: '/src/assets/images/hadith_library_manuscripts_1796486890181.jpg',
  daurahColonnade: '/src/assets/images/daurah_courtyard_archway_1796486889619.jpg',
  chairmanPortrait: '/assets/aistudio/Nigerian_Elder_in_Ornate_Blue_Agbada_65444fec.png',
} as const;

export const BANK_DETAILS = {
  bankName: 'JAIZ BANK',
  accountName: "AT-TA'LEEM WAQF FOUNDATION",
  accountNumber: '0030765502',
  currency: 'NGN (Nigerian Naira)',
  bankingStandard: 'Non-Interest (Islamic) Banking Account',
} as const;

export const SUGGESTED_AMOUNTS = [1000, 2000, 5000, 10000, 20000, 50000] as const;

export const DONATION_CATEGORIES: DonationCategory[] = [
  {
    id: 'general-waqf',
    title: 'General Waqf Contribution',
    shortLabel: 'General Waqf',
    waqfPercent: 60,
    immediatePercent: 40,
    narrationCode: 'ATW-GENERAL-WAQF',
    windowSummary: '60% Perpetual Waqf Corpus · 40% Immediate Termly Support',
    description:
      'Balanced institutional contribution building long-term endowment capital while sustaining active Daurat Al-Hadeeth gatherings and book subsidies.',
  },
  {
    id: 'dedicated-waqf',
    title: 'Dedicated Waqf Contribution',
    shortLabel: 'Dedicated Waqf',
    waqfPercent: 100,
    immediatePercent: 0,
    narrationCode: 'ATW-DEDICATED-WAQF',
    windowSummary: '100% Perpetual Waqf Corpus (Principal Preserved)',
    description:
      'Allocated entirely to the preserved Waqf principal. Capital is invested ethically in Shariah-compliant vehicles so eligible returns serve knowledge in perpetuity.',
  },
  {
    id: 'direct-daurah',
    title: 'Direct Daurah Support',
    shortLabel: 'Direct Daurah',
    waqfPercent: 0,
    immediatePercent: 100,
    narrationCode: 'ATW-DIRECT-DAURAH',
    windowSummary: '100% Immediate Termly Support',
    description:
      'Directed immediately to upcoming Daurat Al-Hadeeth sessions—supporting venue readiness, scholar hospitality, audio archiving, and logistics.',
  },
  {
    id: 'book-subsidy',
    title: 'Islamic Book Subsidy',
    shortLabel: 'Book Subsidy',
    waqfPercent: 0,
    immediatePercent: 100,
    narrationCode: 'ATW-BOOK-SUBSIDY',
    windowSummary: '100% Immediate Termly Book Support',
    description:
      'Makes authentic classical Hadith texts affordable through targeted subsidies, free book grants for indigent students, and Waqf lending collections.',
  },
  {
    id: 'student-welfare',
    title: 'Student Welfare',
    shortLabel: 'Student Welfare',
    waqfPercent: 0,
    immediatePercent: 100,
    narrationCode: 'ATW-STUDENT-WELFARE',
    windowSummary: '100% Immediate Talabatul Ilm Support',
    description:
      'Supports students of knowledge (Talabatul Ilm) attending termly gatherings with essential feeding, travel assistance, and dignified study conditions.',
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    term: 'Amanah',
    arabicTransliteration: 'Fiduciary Integrity',
    englishTitle: 'Sacred Trust & Stewardship',
    description:
      'Every contribution is guarded as a sacred trust with clear separation between endowment principal and operations.',
  },
  {
    term: "Khidmatul 'Ilm",
    arabicTransliteration: 'Service to Sacred Knowledge',
    englishTitle: 'Dedication to Prophetic Scholarship',
    description:
      'Honouring Hadith transmission, supporting scholars, and removing material barriers for students of knowledge.',
  },
  {
    term: 'Istidamah',
    arabicTransliteration: 'Perpetual Continuity',
    englishTitle: 'Intergenerational Sustainability',
    description:
      'Building a lasting Waqf architecture that sustains Islamic scholarship across Northern Nigeria for generations.',
  },
  {
    term: 'Shaffafiyyah',
    arabicTransliteration: 'Open Accountability',
    englishTitle: 'Transparent Institutional Reporting',
    description:
      'Disciplined financial reconciliations, post-Daurah accounting, and independent Shariah advisory oversight.',
  },
];

export const PROGRAMME_PILLARS: ProgrammePillar[] = [
  {
    id: 'book-subsidy',
    number: '01',
    title: 'Islamic Book Subsidy & Print Waqf',
    arabicSubtitle: 'Waqf al-Kutub & Literature Access',
    shortDescription:
      'Making authentic classical Hadith compilations affordable and accessible to committed students.',
    highlights: [
      'Subsidized classical Hadith books',
      'Free book grants for indigent students',
      'Waqf lending libraries',
    ],
    objectives: [
      'Reduce book costs for Talabatul Ilm attending termly Daurah sessions.',
      'Establish reusable Waqf lending collections at host mosques.',
      'Provide reliable textual editions endorsed by Hadith instructors.',
    ],
    activities: [
      'Bulk procurement and price subsidies before each Daurat Al-Hadeeth.',
      'Free book grants for indigent students via local liaison committees.',
      'Cataloguing and stewardship of Waqf lending copies.',
    ],
    beneficiaries: [
      'Indigent students of knowledge across pilot Northern states.',
      'Host mosques and regular Hadith study circles.',
      'Visiting and resident teachers leading textual commentary.',
    ],
    fundingAlignment:
      'Immediate Termly Support (40% of General Waqf & 100% of Book Subsidy donations) plus eligible Waqf returns.',
    donationCategoryId: 'book-subsidy',
  },
  {
    id: 'daurah-logistics',
    number: '02',
    title: 'Daurah Logistics & Venue Preparation',
    arabicSubtitle: 'Organisational Readiness for Daurat Al-Hadeeth',
    shortDescription:
      'Equipping dignified Daurat Al-Hadeeth gatherings so scholars and students can focus on sacred knowledge.',
    highlights: [
      'Venue preparation and equipment',
      'Scholar accommodation and hospitality',
      'Student feeding and travel support',
      'Audio recording and archiving',
    ],
    objectives: [
      'Standardise venue readiness across host communities.',
      'Provide dignified hospitality and lodging for teaching scholars.',
      'Record and archive Hadith lessons for broader access.',
    ],
    activities: [
      'Seating, sound systems, lighting, and venue coordination.',
      'Lodging and local transport for visiting scholars.',
      'Meal support and essential travel stipends for indigent students.',
      'Audio capture, indexing, and digital archiving of sessions.',
    ],
    beneficiaries: [
      'Host mosque and State Daurah Liaison Committees.',
      'Teaching scholars delivering classical Hadith commentary.',
      'Residential and commuting students attending each Daurah.',
    ],
    fundingAlignment:
      'Immediate Termly Support (100% of Direct Daurah & Student Welfare donations, plus 40% of General Contributions).',
    donationCategoryId: 'direct-daurah',
  },
  {
    id: 'philanthropic-contributions',
    number: '03',
    title: 'Student & Philanthropic Contributions',
    arabicSubtitle: 'Inclusive Collective Participation',
    shortDescription:
      'Inviting students, alumni, families, and benefactors to participate at any capacity.',
    highlights: [
      'Open-amount donations',
      'Student and alumni contributions',
      'Philanthropic partnerships',
    ],
    objectives: [
      'Enable broad Waqf participation with no minimum or maximum threshold.',
      'Encourage students and alumni to become lifelong stewards of learning.',
      'Partner with community philanthropists and Muslim professionals.',
    ],
    activities: [
      'Open-amount non-interest bank transfer channels.',
      'Student and alumni endowment drives around termly sessions.',
      'Consultations for family endowments and book print sponsorships.',
    ],
    beneficiaries: [
      'Community members seeking Shariah-governed Sadaqah Jariyah.',
      'Current and future cohorts of Talabatul Ilm.',
    ],
    fundingAlignment:
      'General Contributions follow the 60/40 split; Dedicated Waqf pledges enter the Perpetual Corpus at 100%.',
    donationCategoryId: 'general-waqf',
  },
  {
    id: 'perpetual-waqf',
    number: '04',
    title: 'Perpetual Waqf & Endowment',
    arabicSubtitle: 'Istidamah & Capital Preservation',
    shortDescription:
      'Preserving an inviolable endowment corpus under Fiqh al-Waqf for future generations.',
    highlights: [
      'Preservation of endowment capital',
      'Ethical, Shariah-compliant investments',
      'Sustainable funding for future generations',
    ],
    objectives: [
      'Ring-fence all Waqf corpus principal under classical Islamic endowment law.',
      'Invest strictly in ethical, Shariah-compliant income-generating assets.',
      'Build predictable endowment yield to sustain annual Daurah budgets.',
    ],
    activities: [
      'Strict ledger separation between Waqf Corpus and operational accounts.',
      'Shariah screening and periodic fiduciary asset reviews.',
      'Annual allocation of eligible net returns to core scholarship pillars.',
    ],
    beneficiaries: [
      'Future generations of scholars and students across Northern Nigeria.',
      'Endowers (Waqifs) seeking lasting institutional Sadaqah Jariyah.',
    ],
    fundingAlignment:
      '100% of Dedicated Waqf Pledges and 60% of General Contributions; principal is never consumed.',
    donationCategoryId: 'dedicated-waqf',
  },
];

export const STRATEGIC_TARGETS: StrategicTarget[] = [
  {
    id: 'year-1-texts',
    metric: '1,500+',
    unit: 'Texts',
    horizon: 'Year 1 Target',
    title: 'Inaugural Book Subsidy',
    detail: 'Classical Hadith texts targeted for subsidies and indigent student grants in Year 1.',
  },
  {
    id: 'year-3-texts',
    metric: '5,000+',
    unit: 'Annual Texts',
    horizon: 'Year 3 Target',
    title: 'Scaled Annual Print Reach',
    detail: 'Projected annual Hadith texts distributed as Waqf libraries and returns grow.',
  },
  {
    id: 'pilot-states',
    metric: '3',
    unit: 'Northern States',
    horizon: 'Initial Pilot',
    title: 'Pilot State Deployment',
    detail: 'Initial Northern states for Daurah logistics, liaison committees, and book subsidies.',
  },
  {
    id: 'expansion-horizon',
    metric: '19',
    unit: 'Northern States',
    horizon: 'Long-Term Horizon',
    title: 'Pan-Northern Coverage',
    detail: 'Phased expansion to sustain Hadith scholarship across all 19 Northern Nigerian states.',
  },
];

export const GOVERNANCE_BODIES: GovernanceBody[] = [
  {
    id: 'board-of-custodians',
    index: '01',
    title: 'Board of Custodians (Nazirs)',
    subtitle: 'Fiduciary Stewardship & Board of Trustees',
    mandate:
      'Supreme fiduciary guardian of the Foundation, chaired by Sheikh Dr. Muhammad Kabir Umar Maru, protecting the Waqf principal and setting strategy.',
    responsibilities: [
      'Safeguard endowment principal and separate Waqf vs. operational funds.',
      'Approve annual budgets, pilot expansions, and policies.',
      'Review post-Daurah reconciliations and annual disclosures.',
    ],
  },
  {
    id: 'shariah-advisory-council',
    index: '02',
    title: 'Shariah Advisory Council',
    subtitle: 'Jurisprudential Oversight (Fiqh al-Waqf)',
    mandate:
      'Independent scholarly review ensuring every investment, allocation rule, and beneficiary criterion adheres strictly to Fiqh al-Waqf.',
    responsibilities: [
      'Certify Shariah compliance of Waqf investments.',
      'Verify adherence to donor stipulations (Shart al-Waqif).',
      'Advise on classical curriculum texts for book subsidies.',
    ],
  },
  {
    id: 'state-liaison-committees',
    index: '03',
    title: 'State Daurah Liaison Committees',
    subtitle: 'Local Execution & Accountability',
    mandate:
      'Coordinates with host mosques, local scholars, and student communities across participating states for dignified local delivery.',
    responsibilities: [
      'Verify indigent student eligibility for book grants and welfare.',
      'Manage venue readiness, hospitality, and audio archiving.',
      'Submit itemized receipts and distribution logs for reconciliation.',
    ],
  },
];

export const CHAIRMAN_PROFILE = {
  name: 'Sheikh Dr. Muhammad Kabir Umar Maru',
  role: 'Chairman, Board of Trustees',
  organization: "At-Ta'leem Waqf Foundation",
  teachingBase: "Al-Uthaimin Juma'at Mosque, Gusau, Zamfara State",
  portrait: MEDIA_ASSETS.chairmanPortrait,
  shortSummary:
    'A distinguished Nigerian Islamic scholar, educator, and public administrator anchoring the Foundation’s commitment to Amanah, Khidmatul ’Ilm, and Istidamah across Northern Nigeria.',
  overviewParagraph:
    "Sheikh Dr. Muhammad Kabir Umar Maru is a distinguished Nigerian Islamic scholar, educator, and public administrator. As Chairman of the Board of Trustees, he leads the Foundation's strategic governance and scholarly oversight—building a perpetual Waqf that sustains Daurat Al-Hadeeth gatherings, book subsidies, and student welfare across Northern Nigeria.",
  scholarlyLeadership: [
    "Rooted in the Ahlus-Sunnah tradition, Sheikh Dr. Maru has spent decades teaching Hadith, Tafsir, Fiqh, and Aqeedah. From his primary base at Al-Uthaimin Juma'at Mosque in Gusau, Zamfara State, he leads regular study circles, Friday Khutbahs, and annual Ramadan Tafsir.",
    'His lessons cover Tafsir Ibn Kathir, Sahih Ibn Khuzaymah, Al-Adab Al-Mufrad, and Al-Aqeedah Al-Tahawiyyah—reaching students in person and through archived broadcasts.',
  ],
  coreTexts: [
    'Tafsir Ibn Kathir',
    'Sahih Ibn Khuzaymah',
    'Al-Adab Al-Mufrad',
    'Al-Aqeedah Al-Tahawiyyah',
  ],
  publicServiceIntro:
    'Alongside his scholarly teaching, Sheikh Dr. Maru brings extensive experience in public administration and Shariah governance:',
  publicAppointments: [
    {
      title: "Chairman, Zamfara State Shari'ah Research and Development Commission",
      period: '2019–2023',
      detail:
        'Led Islamic legal research, policy advisory, and community development initiatives.',
    },
    {
      title: 'Chairman, Committee for the Establishment of an Islamic University in Zamfara State',
      period: 'Institutional Appointment',
      detail:
        'Spearheaded structural and academic planning for higher Islamic education in the state.',
    },
    {
      title: 'Public & Community Advisory Roles',
      period: 'Regional Service',
      detail:
        'Served on Zamfara State Hajj Commission standing committees and regional accountability initiatives.',
    },
  ],
  foundationRole: [
    "As Chairman of the Board of Trustees, Sheikh Dr. Maru upholds Amanah (fiduciary integrity), Khidmatul 'Ilm (service to knowledge), and Istidamah (perpetual continuity), keeping all Foundation programmes aligned with Fiqh al-Waqf.",
  ],
};

export const TRANSPARENCY_DOCUMENTS: TransparencyDocument[] = [
  {
    id: 'charter-financial-model',
    referenceCode: 'ATW-POL-01',
    category: 'Financial Reports',
    title: 'Dual-Window Fund Allocation & Accounting Policy',
    cycle: 'Institutional Charter',
    status: 'published-charter',
    statusLabel: 'Published Policy PDF',
    summary:
      'Establishes the 60/40 General Contribution split, 100% Waqf ring-fencing, and 100% Direct Daurah deployment.',
    pdfBody: [
      '1. PURPOSE OF THIS POLICY',
      'At-Ta’leem Waqf Foundation operates a strict dual-window financial structure designed to protect perpetual endowment capital while meeting urgent termly scholarship needs.',
      '',
      '2. FUNDING WINDOWS',
      '- Window I (Perpetual Waqf Corpus): Receives 60% of all general contributions and 100% of dedicated Waqf pledges. Principal is permanently preserved and invested exclusively in Shariah-compliant vehicles.',
      '- Window II (Immediate Termly Support): Receives 40% of all general contributions and 100% of direct Daurah, book subsidy, and student welfare donations.',
      '',
      '3. BANKING & RECONCILIATION STANDARD',
      'All public transfers are received through the Foundation non-interest account at Jaiz Bank (Account Name: AT-TA’LEEM WAQF FOUNDATION, Account Number: 0030765502).',
      'No financial totals or audited figures are projected as achieved results prior to formal cycle closure and Board verification.',
    ],
  },
  {
    id: 'charter-waqf-governance',
    referenceCode: 'ATW-POL-02',
    category: 'Annual Waqf Reports',
    title: 'Waqf Governance, Shariah Oversight & Reporting Framework',
    cycle: 'Institutional Charter',
    status: 'published-charter',
    statusLabel: 'Published Policy PDF',
    summary:
      'Outlines duties of the Board of Custodians, Shariah Advisory Council, and annual reporting commitments.',
    pdfBody: [
      '1. FIDUCIARY STEWARDSHIP (AMANAH)',
      'The Board of Custodians (Nazirs), chaired by Sheikh Dr. Muhammad Kabir Umar Maru, bears fiduciary duty over the preservation and lawful administration of endowment assets.',
      '',
      '2. SHARIAH ADVISORY OVERSIGHT',
      'Every investment vehicle and endowment stipulation (Shart al-Waqif) is subject to Shariah Advisory Council clearance in accordance with Fiqh al-Waqf.',
      '',
      '3. ANNUAL WAQF DISCLOSURE COMMITMENT',
      'At the close of each operational year, the Foundation will publish a complete Annual Waqf Report detailing capital preservation status, eligible returns generated, and programme disbursements.',
    ],
  },
  {
    id: 'charter-daurah-reconciliation',
    referenceCode: 'ATW-POL-03',
    category: 'Daurah Expenditure Reports',
    title: 'Post-Daurah Expenditure Reconciliation Standard',
    cycle: 'Operational Standard',
    status: 'published-charter',
    statusLabel: 'Published Policy PDF',
    summary:
      'Defines receipt verification, liaison committee sign-off, and post-gathering disclosure procedures.',
    pdfBody: [
      '1. POST-DAURAH ACCOUNTABILITY',
      'Following each supported Daurat Al-Hadeeth session, the respective State Daurah Liaison Committee compiles itemized documentation covering venue preparation, scholar hospitality, student feeding, travel support, and audio archiving.',
      '',
      '2. VERIFICATION & PUBLICATION',
      'All expenditure vouchers are reconciled against bank disbursements prior to publishing the Post-Daurah Expenditure Report in the public Transparency Archive.',
    ],
  },
  {
    id: 'forthcoming-annual-financial',
    referenceCode: 'ATW-FIN-Y1',
    category: 'Financial Reports',
    title: 'Inaugural Annual Financial Statement & Audit Summary',
    cycle: 'Year 1 Cycle',
    status: 'forthcoming',
    statusLabel: 'Forthcoming · Year 1 Close',
    summary:
      'To be published upon completion and independent reconciliation of Year 1 operations.',
  },
  {
    id: 'forthcoming-annual-waqf',
    referenceCode: 'ATW-WQF-Y1',
    category: 'Annual Waqf Reports',
    title: 'Inaugural Annual Waqf Corpus & Stewardship Report',
    cycle: 'Year 1 Cycle',
    status: 'forthcoming',
    statusLabel: 'Forthcoming · Year 1 Close',
    summary:
      'Will record verified Waqf capital accumulated and Shariah compliance certification for Year 1.',
  },
  {
    id: 'forthcoming-daurah-exp',
    referenceCode: 'ATW-DRH-P1',
    category: 'Daurah Expenditure Reports',
    title: 'Pilot Termly Daurat Al-Hadeeth Expenditure Reconciliation',
    cycle: 'Pilot Phase (3 States)',
    status: 'forthcoming',
    statusLabel: 'Forthcoming · Post-Daurah',
    summary:
      'Itemized reconciliation report to be published following completion of the 3-state pilot Daurah sessions.',
  },
  {
    id: 'forthcoming-book-subsidy',
    referenceCode: 'ATW-BKS-Y1',
    category: 'Book Subsidy Distribution Reports',
    title: 'Year 1 Islamic Book Subsidy & Lending Library Register',
    cycle: 'Year 1 Cycle',
    status: 'forthcoming',
    statusLabel: 'Forthcoming · Post-Distribution',
    summary:
      'Will record texts procured, subsidies applied, student grants issued, and Waqf lending inventories.',
  },
  {
    id: 'forthcoming-endowment-update',
    referenceCode: 'ATW-END-Q1',
    category: 'Endowment Updates',
    title: 'Shariah-Compliant Investment & Endowment Allocation Update',
    cycle: 'Periodic Disclosure',
    status: 'forthcoming',
    statusLabel: 'Forthcoming · Following Deployment',
    summary:
      'Periodic update from the Board and Shariah Advisory Council once corpus capital is deployed.',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Daurah Gatherings'
  | 'Scholars & Teaching'
  | 'Students & Texts';

export interface GalleryItem {
  id: string;
  plateNumber: string;
  src: string;
  alt: string;
  title?: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption?: string;
  orientation: 'landscape' | 'portrait';
  focalClass: string;
  featuredOnHome?: boolean;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Daurah Gatherings',
  'Scholars & Teaching',
  'Students & Texts',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'daurah-grand-assembly',
    plateNumber: '01',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.08.46_PM__2__b66cfe4c.jpeg',
    alt: 'Grand mosque hall filled with students of knowledge seated on carpets following classical Hadith books during a Daurat Al-Hadeeth session',
    title: 'Grand Mosque Assembly in Session',
    category: 'Daurah Gatherings',
    caption:
      'A sweeping view across the main mosque sanctuary filled with seekers of sacred knowledge following the systematic reading of classical Prophetic traditions.',
    orientation: 'landscape',
    focalClass: 'object-center',
    featuredOnHome: true,
  },
  {
    id: 'chairman-hadith-majlis',
    plateNumber: '02',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.08.45_PM__1__83707f0d.jpeg',
    alt: 'Sheikh Dr. Muhammad Kabir Umar Maru seated before open Hadith volumes and a microphone presiding over a Daurat Al-Hadeeth sitting',
    title: 'Presiding Over the Hadith Majlis',
    category: 'Scholars & Teaching',
    caption:
      'Sheikh Dr. Muhammad Kabir Umar Maru, Chairman of the Board of Trustees, guiding the assembly through classical Hadith instruction from open canonical texts.',
    orientation: 'portrait',
    focalClass: 'object-top',
    featuredOnHome: true,
  },
  {
    id: 'chairman-scholars-review',
    plateNumber: '03',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.08.47_PM__1__59b39ab8.jpeg',
    alt: 'Sheikh Dr. Muhammad Kabir Umar Maru alongside two scholars verifying classical Hadith texts together during a Daurah sitting',
    title: 'Classical Hadith Review with the Chairman',
    category: 'Scholars & Teaching',
    caption:
      'Sheikh Dr. Muhammad Kabir Umar Maru seated beside fellow scholars and reciters cross-checking chains of narration and textual readings during a sitting.',
    orientation: 'landscape',
    focalClass: 'object-top',
    featuredOnHome: true,
  },
  {
    id: 'packed-gathering-archiving',
    plateNumber: '04',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.08.47_PM_010b4cff.jpeg',
    alt: 'Students of knowledge seated in a Daurat Al-Hadeeth gathering',
    category: 'Daurah Gatherings',
    orientation: 'landscape',
    focalClass: 'object-center',
    featuredOnHome: true,
  },
  {
    id: 'council-visiting-scholars',
    plateNumber: '05',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.08.44_PM_ca71a410.jpeg',
    alt: 'Row of senior Islamic scholars seated together reviewing classical bound Hadith volumes while a camera records the gathering',
    title: 'Council of Senior Scholars & Documentation',
    category: 'Scholars & Teaching',
    caption:
      'Senior scholars seated shoulder to shoulder reviewing open classical editions while media documentation preserves the scholarly transmission for posterity.',
    orientation: 'landscape',
    focalClass: 'object-top',
    featuredOnHome: true,
  },
  {
    id: 'chairman-exposition-moment',
    plateNumber: '06',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.08.45_PM__2__18a4c096.jpeg',
    alt: 'Sheikh Dr. Muhammad Kabir Umar Maru speaking during a Daurat Al-Hadeeth session',
    category: 'Scholars & Teaching',
    orientation: 'portrait',
    focalClass: 'object-top',
  },
  {
    id: 'students-focused-annotation',
    plateNumber: '07',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.08.46_PM_5e6027b6.jpeg',
    alt: 'Students of knowledge reading and annotating classical Hadith texts',
    category: 'Students & Texts',
    orientation: 'landscape',
    focalClass: 'object-center',
  },
  {
    id: 'sanctuary-columns-rows',
    plateNumber: '08',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.08.46_PM__1__d2d5c63a.jpeg',
    alt: 'Wide view across the mosque hall during a Daurat Al-Hadeeth gathering',
    category: 'Daurah Gatherings',
    orientation: 'landscape',
    focalClass: 'object-center',
  },
  {
    id: 'reciters-textual-verification',
    plateNumber: '09',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.08.45_PM__3__ef642de0.jpeg',
    alt: 'Scholars and reciters reading from bound classical Hadith volumes',
    category: 'Students & Texts',
    orientation: 'landscape',
    focalClass: 'object-top',
  },
  {
    id: 'chairman-listening-recitation',
    plateNumber: '10',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_7.08.45_PM_4f3c0e39.jpeg',
    alt: 'Sheikh Dr. Muhammad Kabir Umar Maru seated beside a reciter during a Daurah sitting',
    category: 'Scholars & Teaching',
    orientation: 'landscape',
    focalClass: 'object-top',
  },
];

