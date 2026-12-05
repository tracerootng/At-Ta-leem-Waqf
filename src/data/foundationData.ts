export type PageRoute =
  | '/'
  | '/about'
  | '/chairman'
  | '/programmes'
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
      'Every contribution entrusted to the Foundation is guarded as a binding religious and institutional trust, governed by clear separation between endowment principal and operational funds.',
  },
  {
    term: "Khidmatul 'Ilm",
    arabicTransliteration: 'Service to Sacred Knowledge',
    englishTitle: 'Dedication to Prophetic Scholarship',
    description:
      'All programmes exist to honour the transmission of authentic Hadith sciences, uphold scholars, and remove material barriers facing sincere students of knowledge.',
  },
  {
    term: 'Istidamah',
    arabicTransliteration: 'Perpetual Continuity',
    englishTitle: 'Intergenerational Sustainability',
    description:
      'Moving beyond fragile seasonal appeals toward an enduring Waqf architecture designed to sustain Islamic scholarship across Northern Nigeria for decades to come.',
  },
  {
    term: 'Shaffafiyyah',
    arabicTransliteration: 'Open Accountability',
    englishTitle: 'Transparent Institutional Reporting',
    description:
      'Commitment to disciplined financial reconciliations, public post-Daurah accounting, annual Waqf reviews, and independent Shariah advisory oversight.',
  },
];

export const PROGRAMME_PILLARS: ProgrammePillar[] = [
  {
    id: 'book-subsidy',
    number: '01',
    title: 'Islamic Book Subsidy & Print Waqf',
    arabicSubtitle: 'Waqf al-Kutub & Literature Access',
    shortDescription:
      'Ensuring authentic classical Hadith compilations and foundational scholarly texts remain within reach of every committed student.',
    highlights: [
      'Subsidized classical Hadith books',
      'Free book grants for indigent students',
      'Waqf lending libraries',
    ],
    objectives: [
      'Lower the financial barrier preventing Talabatul Ilm from owning reliable editions of classical Hadith texts studied at termly Daurah sessions.',
      'Establish reusable Waqf lending book collections anchored at host mosques and study centres.',
      'Preserve high-standard textual editions endorsed by participating Hadith instructors.',
    ],
    activities: [
      'Bulk procurement and targeted price subsidies for core Hadith curricula prior to each termly Daurat Al-Hadeeth.',
      'Means-tested free book distributions coordinated with local teachers and State Daurah Liaison Committees.',
      'Cataloguing, stamping, and stewardship of perpetual Waqf lending copies returned at the close of study circles.',
    ],
    beneficiaries: [
      'Indigent students of knowledge (Talabatul Ilm) across pilot Northern Nigerian states.',
      'Host mosques and regular study circles requiring reference Hadith collections.',
      'Visiting and resident teachers leading structured text-by-text commentary.',
    ],
    fundingAlignment:
      'Supported through Immediate Termly Support (40% of General Waqf Contributions & 100% of Islamic Book Subsidy donations) alongside eligible Waqf returns.',
    donationCategoryId: 'book-subsidy',
  },
  {
    id: 'daurah-logistics',
    number: '02',
    title: 'Daurah Logistics & Venue Preparation',
    arabicSubtitle: 'Organisational Readiness for Daurat Al-Hadeeth',
    shortDescription:
      'Providing dignified, well-equipped gatherings so scholars can teach without distraction and students can focus completely on sacred knowledge.',
    highlights: [
      'Venue preparation and equipment',
      'Scholar accommodation and hospitality',
      'Student feeding and travel support',
      'Audio recording and archiving',
    ],
    objectives: [
      'Standardise logistical readiness across host communities so termly Hadith gatherings operate smoothly and punctually.',
      'Honour visiting and resident scholars with appropriate hospitality and quiet accommodation.',
      'Preserve complete lesson recordings so lectures remain accessible to students unable to attend in person.',
    ],
    activities: [
      'Venue preparation, seating mats, sound reinforcement systems, lighting, and crowd coordination.',
      'Structured hospitality, lodging, and local transport arrangements for teaching scholars.',
      'Coordinated meal provisions and essential travel stipends for visiting indigent students.',
      'High-clarity audio capture, indexing, and long-term digital archiving of completed Hadith lessons.',
    ],
    beneficiaries: [
      'Host mosque committees and State Daurah Liaison Committees.',
      'Teaching scholars delivering classical Hadith and foundational Islamic sciences.',
      'Hundreds of residential and commuting students attending each Daurah session.',
    ],
    fundingAlignment:
      'Funded primarily via Immediate Termly Support (100% of Direct Daurah Support, Student Welfare donations, and the 40% immediate share of General Contributions).',
    donationCategoryId: 'direct-daurah',
  },
  {
    id: 'philanthropic-contributions',
    number: '03',
    title: 'Student & Philanthropic Contributions',
    arabicSubtitle: 'Inclusive Collective Participation',
    shortDescription:
      'Cultivating a culture of shared ownership where students, alumni, families, and institutional benefactors participate according to their capacity.',
    highlights: [
      'Open-amount donations',
      'Student and alumni contributions',
      'Philanthropic partnerships',
    ],
    objectives: [
      'Democratise participation in Waqf building by removing minimum or maximum giving thresholds.',
      'Encourage students and former Daurah attendees to become lifelong stewards of the knowledge they received.',
      'Forge structured, transparent partnerships with community philanthropists and Muslim professionals.',
    ],
    activities: [
      'Open-amount bank transfer channels via non-interest banking with clear contribution categorisation.',
      'Alumni and student micro-endowment drives aligned with termly study calendars.',
      'Dedicated philanthropic consultations for family endowments, book print sponsorships, and state pilot expansions.',
    ],
    beneficiaries: [
      'The wider Muslim community seeking verified, Shariah-governed Sadaqah Jariyah pathways.',
      'Current and future cohorts of Talabatul Ilm benefiting from broadened community ownership.',
    ],
    fundingAlignment:
      'Feeds both funding windows according to donor designation: General Contributions follow the 60/40 split; Dedicated Waqf pledges enter the Perpetual Corpus at 100%.',
    donationCategoryId: 'general-waqf',
  },
  {
    id: 'perpetual-waqf',
    number: '04',
    title: 'Perpetual Waqf & Endowment',
    arabicSubtitle: 'Istidamah & Capital Preservation',
    shortDescription:
      'Building an inviolable endowment corpus governed by Fiqh al-Waqf so future generations inherit an established institution of learning.',
    highlights: [
      'Preservation of endowment capital',
      'Ethical, Shariah-compliant investments',
      'Sustainable funding for future generations',
    ],
    objectives: [
      'Ring-fence and permanently preserve all Waqf corpus principal in strict accordance with classical Islamic endowment law.',
      'Deploy preserved capital strictly into Shariah-compliant, ethical, low-risk income-generating assets reviewed by the Shariah Advisory Council.',
      'Transition annual Daurah and book subsidy budgets from ad-hoc appeals toward predictable endowment yield.',
    ],
    activities: [
      'Strict ledger segregation of the Perpetual Waqf Corpus from immediate operational accounts.',
      'Shariah screening, periodic fiduciary evaluation, and capital-preservation asset oversight.',
      'Annual calculation and allocation of eligible net investment returns strictly to approved scholarship pillars.',
    ],
    beneficiaries: [
      'Generations of future Islamic scholars, teachers, and students across all 19 Northern Nigerian states.',
      'Endowers (Waqifs) seeking lasting Sadaqah Jariyah governed with institutional longevity.',
    ],
    fundingAlignment:
      'Capitalised by 100% of Dedicated Waqf Pledges and 60% of General Contributions; principal is never consumed for routine operational expenses.',
    donationCategoryId: 'dedicated-waqf',
  },
];

export const STRATEGIC_TARGETS: StrategicTarget[] = [
  {
    id: 'year-1-texts',
    metric: '1,500+',
    unit: 'Texts',
    horizon: 'Year 1 Target',
    title: 'Inaugural Book Subsidy Target',
    detail:
      'Classical Hadith volumes targeted for subsidised distribution and indigent student grants during the first operational year.',
  },
  {
    id: 'year-3-texts',
    metric: '5,000+',
    unit: 'Annual Texts',
    horizon: 'Year 3 Target',
    title: 'Scaled Annual Print & Subsidy Reach',
    detail:
      'Projected annual volume of authentic Islamic texts made accessible as Waqf lending libraries and endowment returns mature.',
  },
  {
    id: 'pilot-states',
    metric: '3',
    unit: 'Northern States',
    horizon: 'Initial Pilot Phase',
    title: 'Focused Pilot State Deployment',
    detail:
      'Initial pilot states targeted for structured Daurat Al-Hadeeth logistics, liaison committees, and book subsidy testing.',
  },
  {
    id: 'expansion-horizon',
    metric: '19',
    unit: 'Northern States',
    horizon: 'Long-Term Horizon',
    title: 'Pan-Northern Scholarship Coverage',
    detail:
      'Phased institutional expansion towards supporting Hadith scholarship and students across all 19 Northern Nigerian states.',
  },
];

export const GOVERNANCE_BODIES: GovernanceBody[] = [
  {
    id: 'board-of-custodians',
    index: '01',
    title: 'Board of Custodians (Nazirs)',
    subtitle: 'Fiduciary Stewardship & Board of Trustees',
    mandate:
      'Serves as the supreme fiduciary guardian of At-Ta’leem Waqf Foundation, chaired by Sheikh Dr. Muhammad Kabir Umar Maru. The Board protects the inviolability of the Waqf principal and sets long-term institutional strategy.',
    responsibilities: [
      'Safeguarding endowment assets and enforcing strict separation of Waqf corpus and operational windows.',
      'Approving annual strategic budgets, pilot state expansions, and institutional policies.',
      'Reviewing post-Daurah financial reconciliations and authorizing public annual Waqf disclosures.',
    ],
  },
  {
    id: 'shariah-advisory-council',
    index: '02',
    title: 'Shariah Advisory Council',
    subtitle: 'Jurisprudential Oversight (Fiqh al-Waqf)',
    mandate:
      'Provides independent scholarly review to ensure every endowment instrument, investment vehicle, fund allocation rule, and beneficiary criterion adheres rigorously to authentic Islamic jurisprudence.',
    responsibilities: [
      'Certifying Shariah compliance of all ethical investment placements for the Perpetual Waqf Corpus.',
      'Advising on donor stipulation compliance (Shart al-Waqif) between dedicated Waqf and direct Daurah funds.',
      'Reviewing curriculum text selection and scholarly standards for book subsidies.',
    ],
  },
  {
    id: 'state-liaison-committees',
    index: '03',
    title: 'State Daurah Liaison Committees',
    subtitle: 'Local Execution & Community Accountability',
    mandate:
      'Coordinates directly with host mosques, local Hadith scholars, and student communities across participating Northern states to ensure practical, dignified delivery on the ground.',
    responsibilities: [
      'Verifying indigent student eligibility for free book grants and welfare assistance.',
      'Managing local venue readiness, scholar hospitality, and audio archiving at each Daurah gathering.',
      'Submitting itemized post-Daurah expenditure receipts and distribution logs for central reconciliation.',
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
    'A distinguished Nigerian Islamic scholar, educator, and public administrator renowned for his dedication to classical Hadith scholarship, institutional development, and community service. As Chairman of the Board of Trustees, he anchors the Foundation’s commitment to Amanah, Khidmatul ’Ilm, and Istidamah across Northern Nigeria.',
  overviewParagraph:
    "Sheikh Dr. Muhammad Kabir Umar Maru is a distinguished Nigerian Islamic scholar, educator, and public administrator renowned for his dedication to classical Hadith scholarship, institutional development, and community service. As Chairman of the Board of Trustees of At-Ta'leem Waqf Foundation, he provides strategic leadership, scholarly oversight, and fiduciary guidance toward building a perpetual endowment that sustains termly Daurat Al-Hadeeth gatherings, subsidizes authentic Islamic literature, and supports students of knowledge (Talabatul 'Ilm) across Northern Nigeria.",
  scholarlyLeadership: [
    "Rooted in the Ahlus-Sunnah tradition, Sheikh Dr. Maru has spent decades teaching classical Islamic sciences, with a particular emphasis on Hadith, Qur'anic exegesis (Tafsir), jurisprudence (Fiqh), and Islamic creed (Aqeedah). From his primary teaching base at Al-Uthaimin Juma'at Mosque in Gusau, Zamfara State, he conducts regular study circles, Friday sermons (Khutbah), and annual Ramadan Tafsir sessions.",
    'His curriculum spans foundational texts such as Tafsir Ibn Kathir, Sahih Ibn Khuzaymah, Al-Adab Al-Mufrad, and Al-Aqeedah Al-Tahawiyyah—making deep, structured Islamic knowledge accessible to both aspiring students and the wider public through live gatherings and widely archived digital broadcasts.',
  ],
  coreTexts: [
    'Tafsir Ibn Kathir',
    'Sahih Ibn Khuzaymah',
    'Al-Adab Al-Mufrad',
    'Al-Aqeedah Al-Tahawiyyah',
  ],
  publicServiceIntro:
    'Alongside his scholarly work, Sheikh Dr. Maru brings extensive experience in public administration, institutional reform, and Shariah governance. His notable public and institutional appointments include:',
  publicAppointments: [
    {
      title: "Chairman, Zamfara State Shari'ah Research and Development Commission",
      period: '2019–2023',
      detail:
        'Led research, policy advisory, and institutional initiatives focused on Islamic legal scholarship and community development.',
    },
    {
      title: 'Chairman, Committee for the Establishment of an Islamic University in Zamfara State',
      period: 'Institutional Appointment',
      detail:
        'Appointed to spearhead the structural and academic planning for higher Islamic education in the state.',
    },
    {
      title: 'Public & Community Advisory Roles',
      period: 'Regional Service',
      detail:
        'Served on standing committees for the Zamfara State Hajj Commission and contributed to public accountability and social welfare initiatives across the region.',
    },
  ],
  foundationRole: [
    "In his capacity as Chairman of the Board of Trustees, Sheikh Dr. Maru anchors the Foundation's commitment to Amanah (fiduciary integrity), Khidmatul 'Ilm (service to sacred knowledge), and Istidamah (perpetual continuity).",
    'His dual background in classical Hadith instruction and institutional governance ensures that the Foundation remains faithfully aligned with authentic Islamic endowment principles (Fiqh al-Waqf) while delivering measurable, long-term support to Hadith teachers, host communities, and indigent students across Northern Nigeria.',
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
      'Establishes the binding 60/40 allocation rule for General Contributions, 100% ring-fencing for Dedicated Waqf pledges, and 100% direct deployment for Direct Daurah donations.',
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
      'Outlines the responsibilities of the Board of Custodians (Nazirs), Shariah Advisory Council, and annual public Waqf reporting commitments.',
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
      'Defines itemized receipt verification, liaison committee sign-off, and post-gathering financial disclosure procedures following every Daurat Al-Hadeeth.',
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
      'To be published upon completion and independent reconciliation of the Foundation’s inaugural operational year. No unaudited or estimated figures are displayed in advance.',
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
      'Will document verified Waqf capital accumulated, Shariah compliance certification, and capital preservation status for the inaugural endowment period.',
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
      'Itemized post-Daurah reconciliation report to be published following completion of the inaugural pilot Daurah sessions across the 3 target Northern states.',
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
      'Will record verified titles procured, subsidies applied, indigent student grants issued, and Waqf lending library inventories against the Year 1 target of 1,500+ texts.',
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
      'Periodic briefing from the Board of Custodians and Shariah Advisory Council once endowment corpus capital is formally deployed into approved Shariah-compliant vehicles.',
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

