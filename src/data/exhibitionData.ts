export type SectionId = 'about-me' | 'my-work' | 'school' | 'sidequests' | 'contact';

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
}

export interface RoomExhibitMeta {
  id: SectionId;
  accession: string;
  label: string;
  subtitle: string; // Strictly crisp 3-word subtitle
  objectName: string;
  worldPosition: [number, number, number];
  rotationY: number;
  labelHeight: number;
  cameraPreset: CameraPreset;
}

export const PORTRAIT_IMAGE =
  '/src/assets/images/faye_editorial_portrait_1797591157460.jpg';

export const CV_PORTRAIT_STORAGE_KEY = 'faye_experience_cv_portrait';

export function getActivePortraitImage(): string {
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(CV_PORTRAIT_STORAGE_KEY);
      if (saved) return saved;
    } catch {
      // Fall back to bundled portrait asset
    }
  }
  return PORTRAIT_IMAGE;
}

export const ROOM_ESTABLISHING_CAMERA: CameraPreset = {
  position: [0, 3.85, 9.65],
  target: [0, 1.05, -0.35],
};

export type GalleryWallId = 'left' | 'back' | 'right' | 'rear-alcove';
export type GalleryFrameStyle =
  | 'gilded-ornate'
  | 'walnut-gold'
  | 'champagne-mat'
  | 'antique-bronze';

export type GalleryFallbackArtwork =
  | 'pastoral-figures'
  | 'countryside-landscape'
  | 'botanical-sketch'
  | 'architectural-study'
  | 'portrait-editorial'
  | 'still-life-vessel'
  | 'coastal-horizon'
  | 'monochrome-etching';

export interface GalleryWallFrame {
  /** Stable slot identifier so any photo can be swapped by frame ID */
  id: string;
  /** Human-readable slot name for easy reference when updating photos */
  slotLabel: string;
  wall: GalleryWallId;
  /** Local [x, y] position along the wall plane (y = height from floor) */
  wallPos: [number, number];
  /** Outer artwork opening width & height in world units */
  width: number;
  height: number;
  frameStyle: GalleryFrameStyle;
  /** Adds a wide warm-cream museum mat border inside the frame */
  hasMat?: boolean;
  /** Optional photo URL (e.g. '/assets/...' or imported image). Falls back to classical painted canvas when omitted. */
  imageUrl?: string;
  fallbackArt: GalleryFallbackArtwork;
}

/**
 * Curated museum salon wall frames across the Left, Back, Right, and Rear Alcove walls.
 * To swap any photo inside a frame, simply set its `imageUrl` (or ask to update a frame by ID).
 */
export const GALLERY_WALL_FRAMES: GalleryWallFrame[] = [
  // --- LEFT SALON WALL (3 framed works receding toward corner) ---
  {
    id: 'left-front',
    slotLabel: 'Left Wall — Front Matted Print',
    wall: 'left',
    wallPos: [-2.15, 2.55],
    width: 1.05,
    height: 1.28,
    frameStyle: 'champagne-mat',
    hasMat: true,
    fallbackArt: 'botanical-sketch',
  },
  {
    id: 'left-center-upper',
    slotLabel: 'Left Wall — Center Landscape',
    wall: 'left',
    wallPos: [0.05, 2.68],
    width: 1.38,
    height: 1.06,
    frameStyle: 'gilded-ornate',
    fallbackArt: 'pastoral-figures',
  },
  {
    id: 'left-back-lower',
    slotLabel: 'Left Wall — Corner Study',
    wall: 'left',
    wallPos: [2.05, 2.42],
    width: 1.02,
    height: 1.26,
    frameStyle: 'walnut-gold',
    hasMat: true,
    fallbackArt: 'architectural-study',
  },

  // --- BACK GALLERY WALL — LEFT BAY (Salon cluster flanking the pilaster) ---
  {
    id: 'back-left-top',
    slotLabel: 'Back Wall Left — Upper Horizontal Painting',
    wall: 'back',
    wallPos: [-4.55, 3.02],
    width: 1.48,
    height: 0.96,
    frameStyle: 'gilded-ornate',
    fallbackArt: 'pastoral-figures',
  },
  {
    id: 'back-left-bottom',
    slotLabel: 'Back Wall Left — Lower Landscape',
    wall: 'back',
    wallPos: [-4.55, 1.82],
    width: 1.44,
    height: 0.9,
    frameStyle: 'gilded-ornate',
    fallbackArt: 'countryside-landscape',
  },
  {
    id: 'back-left-upper-mini',
    slotLabel: 'Back Wall — Upper Matted Etching',
    wall: 'back',
    wallPos: [-3.04, 3.05],
    width: 0.84,
    height: 0.98,
    frameStyle: 'champagne-mat',
    hasMat: true,
    fallbackArt: 'monochrome-etching',
  },
  {
    id: 'back-left-lower-mini',
    slotLabel: 'Back Wall — Lower Matted Sketch',
    wall: 'back',
    wallPos: [-3.04, 1.92],
    width: 0.84,
    height: 0.82,
    frameStyle: 'champagne-mat',
    hasMat: true,
    fallbackArt: 'still-life-vessel',
  },

  // --- BACK GALLERY WALL — HERO CENTER PORTRAIT (Left of archway, defaults to Faye's portrait) ---
  {
    id: 'back-center-portrait',
    slotLabel: 'Back Wall — Hero Vertical Portrait',
    wall: 'back',
    wallPos: [-0.8, 2.52],
    width: 1.3,
    height: 2.04,
    frameStyle: 'walnut-gold',
    fallbackArt: 'portrait-editorial',
  },

  // --- REAR SUNLIT ALCOVE CHAMBER (Visible through the open gallery archway) ---
  {
    id: 'rear-alcove-center',
    slotLabel: 'Rear Gallery Room — Distant Framed Work',
    wall: 'rear-alcove',
    wallPos: [0, 2.45],
    width: 1.32,
    height: 1.62,
    frameStyle: 'gilded-ornate',
    fallbackArt: 'coastal-horizon',
  },

  // --- BACK GALLERY WALL — RIGHT BAY (Right of archway) ---
  {
    id: 'back-right-main',
    slotLabel: 'Back Wall Right — Main Landscape',
    wall: 'back',
    wallPos: [4.42, 2.86],
    width: 1.56,
    height: 1.08,
    frameStyle: 'gilded-ornate',
    fallbackArt: 'countryside-landscape',
  },
  {
    id: 'back-right-lower',
    slotLabel: 'Back Wall Right — Lower Matted Print',
    wall: 'back',
    wallPos: [4.42, 1.72],
    width: 0.96,
    height: 0.84,
    frameStyle: 'champagne-mat',
    hasMat: true,
    fallbackArt: 'botanical-sketch',
  },

  // --- RIGHT SALON WALL (3 framed works coming forward along right side) ---
  {
    id: 'right-back',
    slotLabel: 'Right Wall — Rear Study',
    wall: 'right',
    wallPos: [-2.15, 2.58],
    width: 1.12,
    height: 1.32,
    frameStyle: 'antique-bronze',
    hasMat: true,
    fallbackArt: 'still-life-vessel',
  },
  {
    id: 'right-center',
    slotLabel: 'Right Wall — Center Classical Painting',
    wall: 'right',
    wallPos: [-0.05, 2.66],
    width: 1.46,
    height: 1.12,
    frameStyle: 'gilded-ornate',
    fallbackArt: 'coastal-horizon',
  },
  {
    id: 'right-front',
    slotLabel: 'Right Wall — Front Matted Etching',
    wall: 'right',
    wallPos: [2.1, 2.52],
    width: 1.08,
    height: 1.28,
    frameStyle: 'walnut-gold',
    hasMat: true,
    fallbackArt: 'architectural-study',
  },
];

export const ROOM_EXHIBITS: RoomExhibitMeta[] = [
  {
    id: 'about-me',
    accession: '01',
    label: 'About Me',
    subtitle: 'CV, Portrait, Ethos',
    objectName: 'Brass-Bound Monograph Plinth',
    worldPosition: [-3.85, 0, 1.25],
    rotationY: 0.46,
    labelHeight: 2.1,
    cameraPreset: {
      position: [-2.45, 2.05, 4.15],
      target: [-3.85, 1.08, 1.25],
    },
  },
  {
    id: 'my-work',
    accession: '02',
    label: 'My Work',
    subtitle: 'Selected Case Studies',
    objectName: 'Architectural Case-Study Vitrine',
    worldPosition: [-1.85, 0, -1.65],
    rotationY: 0.2,
    labelHeight: 2.38,
    cameraPreset: {
      position: [-1.25, 2.05, 1.75],
      target: [-1.85, 1.2, -1.65],
    },
  },
  {
    id: 'school',
    accession: '03',
    label: 'School',
    subtitle: 'MMDC Academic Hub',
    objectName: 'MMDC Studio Model Desk',
    worldPosition: [0.35, 0, -2.55],
    rotationY: -0.05,
    labelHeight: 2.18,
    cameraPreset: {
      position: [0.55, 2.2, 0.95],
      target: [0.35, 1.05, -2.55],
    },
  },
  {
    id: 'sidequests',
    accession: '04',
    label: 'Sidequests',
    subtitle: 'Builds, Prose, Poetry',
    objectName: 'Cabinet of Curiosities',
    worldPosition: [2.55, 0, -1.15],
    rotationY: -0.34,
    labelHeight: 2.45,
    cameraPreset: {
      position: [1.55, 2.15, 2.15],
      target: [2.55, 1.25, -1.15],
    },
  },
  {
    id: 'contact',
    accession: '05',
    label: 'Contact',
    subtitle: 'Inquiries & Links',
    objectName: 'Brass Seal Reception Plinth',
    worldPosition: [3.85, 0, 1.5],
    rotationY: -0.56,
    labelHeight: 2.05,
    cameraPreset: {
      position: [2.25, 2.02, 4.25],
      target: [3.85, 1.08, 1.5],
    },
  },
];

// ---------------------------------------------------------------------------
// 1. ABOUT ME (Verified Editorial CV Data)
// Swap any `image` path below with final high-res certificate scans or role
// artifacts — zero layout edits required.
// ---------------------------------------------------------------------------

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  highlights: string[];
  tools?: string[];
  /** Optional artifact/workplace image URL; falls back cleanly to an editorial artifact plate */
  image?: string;
  imageAlt: string;
  artifactCaption: string;
}

export interface PreviousProjectItem {
  id: string;
  client: string;
  category?: string;
  detail: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  programs: string[];
  period?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuerGroup: 'Professional Certifications' | 'Smartsheet University';
  dateLabel?: string;
  /** Optional real certificate scan URL; falls back cleanly to an un-tinted archival plate */
  image?: string;
  imageAlt: string;
}

export interface UpskillingItem {
  id: string;
  provider: string;
  title: string;
}

export interface ToolProficiencyGroup {
  category: string;
  items: string[];
}

export const CERT_ISSUER_GROUPS = [
  'All',
  'Professional Certifications',
  'Smartsheet University',
] as const;

export type CertIssuerGroupFilter = (typeof CERT_ISSUER_GROUPS)[number];

export const ABOUT_ME_DATA = {
  fullName: 'Faye Bautista',
  legalName: 'Fae Mariam Cueto',
  positioning: 'Startup Operator | Fractional Strategist | Creative Generalist',
  location: 'Batangas, Philippines (Remote)',
  email: 'cuetofaemariam@gmail.com',
  secondaryEmail: 'faecueto@proton.me',
  portfolioLabel: 'faye-bautista.framer.website',
  portfolioUrl: 'https://faye-bautista.framer.website',
  calendlyUrl: 'https://calendly.com/fayebautistac/30-min-call',
  /** Optional direct PDF URL (e.g. '/Faye-Bautista-CV.pdf'). When empty, Download CV triggers clean print-to-PDF. */
  cvPdfUrl: '' as string,
  bio: "I'm a remote generalist with 5+ years supporting startups, agencies, and solo founders across operations, marketing, and content. I work across time zones, pick up tools fast, and I'm used to being the person who keeps things moving without needing constant direction.",
  positioningNoteTitle: 'A spiky, squiggly career',
  positioningNoteDetail:
    'Supporting founders putting roots into their work, with a knack for clear messaging, agency-style digital operations, and being a behind-the-scenes right-hand.',
  availabilitySummary: 'Open to full-time (Mon–Fri), part-time, and project-based work.',
  timezoneExperience: [
    'US MST (9am–5pm)',
    'MENA GMT+3 (9am–5pm)',
    'AU dayshift (9am–5pm)',
  ],

  experience: [
    {
      id: 'leansprintr-taotter',
      period: 'March – June 2026',
      role: 'Marketing & TOFU Engagements Lead',
      organization: 'Leansprintr (Taotter Corp.)',
      location: 'Wilmington, DE (Remote)',
      highlights: [
        'Led end-to-end organic marketing efforts for acquisition and top-of-funnel engagement strategy.',
        'Leveraged AI to create an end-to-end workflow for automated social media content production (ideation to publishing to engagement) using Claude MCP, Notion, Canva AI, Gamma, and Buffer with minimal oversight.',
      ],
      tools: ['Claude MCP', 'Notion', 'Canva AI', 'Gamma', 'Buffer'],
      image: '/assets/aistudio/for_contra_561deee0.png',
      imageAlt: 'Taotter Corp. & Leansprintr team, Web Summit, Zoom operations, and Miro roadmap collage',
      artifactCaption: 'Leansprintr (Taotter Corp.) · March – June 2026',
    },
    {
      id: 'sprint-milestone',
      period: 'Oct 2025 – Feb 2026',
      role: 'Marketing Operations Specialist',
      organization: 'Sprint Milestone Ltd.',
      location: 'Quarry Bay, Hong Kong (Remote, freelance)',
      highlights: [
        'Lead support for partner marketing campaign management and execution (SG/HK/MY), defining an 8-week campaign plan (timeline, scope, roles, tasks).',
        'Created a SIPOC to analyze process flow and helped develop the APAC partner campaign operations playbook.',
        'Owned data governance for email campaigns, marketing research, B2B strategy development, organic social media content, brand tone of voice, content pillars, templates, and email analytics.',
      ],
      tools: ['SIPOC', 'APAC Campaign Playbook', 'Data Governance', 'Email Analytics'],
      imageAlt: 'Artifact slot for Sprint Milestone Ltd. APAC partner campaign operations',
      artifactCaption: 'Sprint Milestone Ltd. · Oct 2025 – Feb 2026',
    },
    {
      id: 'bris-avrohom',
      period: 'March – June 2025',
      role: 'Operations Specialist',
      organization: 'Bris Avrohom of Fair Lawn',
      location: 'New Jersey, US (Remote, contract)',
      highlights: [
        'Managed backend operations via ShulCloud (SOPs, registration workflows, recurring reports) across preschool (Alef PreSchool), day camp (Fair Lawn Jewish Day Camp), and community events.',
        'Built semi-automated Google Sheets + Apps Script systems for payments, budgeting, data entry, governance, and staffing.',
        'Created marketing assets: flyers, HTML landing pages, Facebook events, email newsletter sequences, and multi-channel social campaigns.',
      ],
      tools: ['ShulCloud', 'Google Sheets', 'Apps Script', 'HTML'],
      imageAlt: 'Artifact slot for Bris Avrohom of Fair Lawn backend operations and marketing assets',
      artifactCaption: 'Bris Avrohom of Fair Lawn · March – June 2025',
    },
    {
      id: 'meaningful-travels-greenland',
      period: 'June 2024 – Feb 2025',
      role: 'Travel & Admin Operations Assistant',
      organization: 'Meaningful Travels Greenland',
      location: 'Nuuk, Greenland (Remote, contract)',
      highlights: [
        'Supported the managing partner 1-on-1 for seasonal cruise tour excursion operations, vendor/supplier communications, and logistics.',
        'Built a seasonal deployment mastersheet, internal operational trackers, SOPs, workflows, and a pitch deck for funding to a Greenland-based institution.',
      ],
      image: '/assets/aistudio/for_contra__3__006f9da7.png',
      imageAlt: 'Meaningful Travels Greenland operations manual, Notion Company OS, cruise schedule, and team photo collage',
      artifactCaption: 'Meaningful Travels Greenland · June 2024 – Feb 2025',
    },
    {
      id: 'eight-media-ph',
      period: 'July 2024 – Feb 2025',
      role: 'Creative Associate',
      organization: 'Eight Media Online Solutions PH',
      location: 'Laguna, Philippines (Remote, contract)',
      highlights: [
        'Delivered organic content and data-driven strategy for 10+ local and US-based brands alongside a cross-functional team.',
        'Wrote social media content calendars and ad copy for Facebook and Google ads; helped manage monthly ERR targets (4–12%) across the client pipeline.',
      ],
      tools: ['Facebook Ads', 'Google Ads'],
      image: '/assets/aistudio/for_contra__2__4a5bed81.png',
      imageAlt: 'Eight Media Online Solutions PH Meta Business portfolio, follower growth, reach metrics, and team collage',
      artifactCaption: 'Eight Media Online Solutions PH · July 2024 – Feb 2025',
    },
    {
      id: 'taotter-csm',
      period: 'June 2023 – May 2024',
      role: 'Client Success Manager',
      organization: 'Taotter Corp.',
      location: 'Wilmington, DE (Remote, full-time contract)',
      highlights: [
        "Co-led operations and client delivery across Taotter's concierge-style startup support model as they gathered $110k in pre-seed funding.",
        'Developed and refined operating systems to scale the concierge agency arm into a structured services hub.',
      ],
      image: '/assets/aistudio/for_contra_561deee0.png',
      imageAlt: 'Taotter Corp. team, pre-seed funding deck, Web Summit, and remote operations collage',
      artifactCaption: 'Taotter Corp. · June 2023 – May 2024',
    },
    {
      id: 'taotter-comms',
      period: 'Feb 2022 – May 2023',
      role: 'Communications Lead',
      organization: 'Taotter Corp.',
      location: 'Wilmington, DE (Remote, part-time contract)',
      highlights: [
        'Supported growth from $700 AOV to ~$5–10K MRR through high-touch strategic ops, proposal design, and customer factory verticals.',
        'Assisted startup clients across the US, UK, and MENA regions (including PlanMySupps, SamurAI Innovations, Foodster Qatar, Rivage Qatar, Bookandine Qatar).',
      ],
      image: '/assets/aistudio/for_contra_561deee0.png',
      imageAlt: 'Taotter Corp. team, Web Summit, Zoom operations, and Miro planning collage',
      artifactCaption: 'Taotter Corp. · Feb 2022 – May 2023',
    },
  ] as ExperienceItem[],

  previousProjects: [
    {
      id: 'luxury-leaf',
      client: 'Luxury Leaf LLC',
      category: 'e-commerce hemp apparel',
      detail:
        'Daily operational initiatives, Instagram content/reels (AI + OpusClip workflow), and SEO blog revamps (top post grew from ~5k to ~17k monthly traffic via Flesch readability cleanup, FAQs, backlinks, meta tags, and CTAs).',
    },
    {
      id: 'foreign-fork',
      client: 'Alexandria Ulmer (The Foreign Fork LLC)',
      detail: 'Designed sales course modules aligned to brand style and tonality.',
    },
  ] as PreviousProjectItem[],

  education: [
    {
      id: 'mmdc-bsba',
      institution: 'Mapúa Malayan Digital College (MMDC) under Mapúa Malayan College (MCL)',
      programs: ['BS in Business Administration (AI for Business Strategy & Operations)'],
      period: 'June 2026 – present (self-paced)',
    },
    {
      id: 'up-diliman',
      institution: 'University of the Philippines Diliman',
      programs: [
        'BA in Speech Communication (admitted 2021, opted out)',
        'BSc in Molecular Biology & Biotechnology (admitted 2019, shifted)',
      ],
    },
    {
      id: 'up-rural-hs',
      institution: 'University of the Philippines Rural High School',
      programs: ['Diploma in Senior High (2019)', 'Diploma in Junior High (2017)'],
    },
  ] as EducationItem[],

  certifications: [
    // Professional Certifications (10)
    {
      id: 'google-ai-professional',
      title: 'Google AI Professional Certificate',
      issuer: 'Coursera',
      issuerGroup: 'Professional Certifications',
      dateLabel: 'Aug 18, 2026',
      imageAlt: 'Certificate scan slot for Google AI Professional Certificate (Coursera)',
    },
    {
      id: 'databricks-genai',
      title: 'Generative AI Fundamentals',
      issuer: 'Databricks',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'Certificate scan slot for Databricks Generative AI Fundamentals',
    },
    {
      id: 'skillquest-genai-literacy',
      title: 'SkillQuest – Generative AI Literacy',
      issuer: 'SkillQuest',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'Certificate scan slot for SkillQuest Generative AI Literacy',
    },
    {
      id: 'aigpe-lss-white-belt',
      title: 'Lean Six Sigma White Belt',
      issuer: 'AIGPE',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'Certificate scan slot for AIGPE Lean Six Sigma White Belt',
    },
    {
      id: 'aigpe-lss-yellow-belt',
      title: 'Lean Six Sigma Yellow Belt',
      issuer: 'AIGPE',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'Certificate scan slot for AIGPE Lean Six Sigma Yellow Belt',
    },
    {
      id: 'aigpe-ai-prompting',
      title: 'AI-Powered Prompting Specialist',
      issuer: 'AIGPE',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'Certificate scan slot for AIGPE AI-Powered Prompting Specialist',
    },
    {
      id: 'hubspot-content-marketing',
      title: 'Content Marketing Certified',
      issuer: 'HubSpot',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'Certificate scan slot for HubSpot Content Marketing Certified',
    },
    {
      id: 'hubspot-inbound',
      title: 'Inbound Certified',
      issuer: 'HubSpot',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'Certificate scan slot for HubSpot Inbound Certified',
    },
    {
      id: 'hubspot-revops',
      title: 'Revenue Operations Certified',
      issuer: 'HubSpot',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'Certificate scan slot for HubSpot Revenue Operations Certified',
    },
    {
      id: 'hubspot-email-marketing',
      title: 'Email Marketing Certified',
      issuer: 'HubSpot',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'Certificate scan slot for HubSpot Email Marketing Certified',
    },

    // Smartsheet University (7 courses — Feb 2026, 2 PDUs each)
    {
      id: 'smartsheet-forms',
      title: 'Collecting Information with Forms',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Certificate scan slot for Smartsheet University Collecting Information with Forms',
    },
    {
      id: 'smartsheet-automating',
      title: 'Automating Your Workflows',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Certificate scan slot for Smartsheet University Automating Your Workflows',
    },
    {
      id: 'smartsheet-sheets',
      title: 'Managing Your Work with Sheets',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Certificate scan slot for Smartsheet University Managing Your Work with Sheets',
    },
    {
      id: 'smartsheet-dashboards',
      title: 'Communicating with Dashboards',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Certificate scan slot for Smartsheet University Communicating with Dashboards',
    },
    {
      id: 'smartsheet-collaborating',
      title: 'Collaborating in Smartsheet',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Certificate scan slot for Smartsheet University Collaborating in Smartsheet',
    },
    {
      id: 'smartsheet-reporting',
      title: 'Reporting on Your Work',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Certificate scan slot for Smartsheet University Reporting on Your Work',
    },
    {
      id: 'smartsheet-formulas',
      title: 'Writing Formulas in Smartsheet',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Certificate scan slot for Smartsheet University Writing Formulas in Smartsheet',
    },
  ] as CertificationItem[],

  completedUpskilling: [
    {
      id: 'yc-startup-school',
      provider: 'YCombinator',
      title: 'YCombinator Startup School',
    },
    {
      id: 'design-thinking-startups',
      provider: 'Josh Sadler',
      title: 'Design Thinking for Startups',
    },
    {
      id: 'founder-institute',
      provider: 'Founder Institute',
      title: '"Startup & Go" Crash Course',
    },
    {
      id: 'anthropic-claude-101',
      provider: 'Anthropic',
      title: 'Claude 101',
    },
    {
      id: 'anthropic-ai-fluency',
      provider: 'Anthropic',
      title: 'AI Fluency: Framework & Foundations',
    },
    {
      id: 'polisync-ai-ethics',
      provider: 'PoliSync / DisasterReady',
      title: 'AI Foundations: Ethics, Governance & Prompting',
    },
    {
      id: 'polisync-tech-writing',
      provider: 'PoliSync / DisasterReady',
      title: 'Improve Your Technical Writing Skills',
    },
  ] as UpskillingItem[],

  coreSkills: [
    'Lean, Agile & Six Sigma Operations',
    'Design Thinking',
    'Business Strategy',
    'AI in Business Operations',
    'Marketing & Content Operations',
    'Social Media & Ads Copywriting',
    'Client Success & Sales Enablement',
  ],

  toolProficiencies: [
    {
      category: 'Workspace & Project Ops',
      items: [
        'Microsoft Office Suite',
        'Google Workspace',
        'Todoist',
        'Notion',
        'Airtable',
        'Miro',
        'BaseCamp',
        'Nifty',
        'ClickUp',
        'Asana',
        'Jira',
        'Pumble',
        'Zoom',
      ],
    },
    {
      category: 'CRM, Marketing & Analytics',
      items: [
        'HubSpot',
        'Pipedrive',
        'SocialPilot',
        'Buffer',
        'Hootsuite',
        'Hotjar',
        'MailerLite',
        'SparkToro',
        'GA4',
        'GSC',
        'Mailchimp',
        'Tally.so',
        'Typeform',
        'Lu.ma',
      ],
    },
    {
      category: 'Web, Automation & Ops Systems',
      items: [
        'WordPress',
        'Wix',
        'Shopify',
        'Framer',
        'Webflow',
        'Base44',
        'Lovable Lite',
        'Replit',
        'Netlify',
        'Zapier',
        'n8n',
        'Make',
        'ShulCloud',
        'Tamigo',
      ],
    },
    {
      category: 'AI & Creative',
      items: [
        'ChatGPT',
        'Claude',
        'Manus',
        'Gemini',
        'DeepSeek',
        'Grok',
        'Google AI Studio',
        'Canva',
        'Figma',
        'FigJam',
        'Adobe Illustrator (basic)',
        'CapCut',
        'OpusClip',
      ],
    },
  ] as ToolProficiencyGroup[],
};


// ---------------------------------------------------------------------------
// 2. MY WORK (Zero-Horizontal-Scroll Contact Sheet, View Lenses & Reader)
// Swap any `image` path below with final high-res scans/screenshots —
// zero layout edits required.
// ---------------------------------------------------------------------------

export type WorkTag =
  | 'All'
  | 'Systems & Ops'
  | 'Growth & Copy'
  | 'Brand & Campaigns'
  | 'Founder Support';

export type WorkViewLens = 'Proof' | 'Systems' | 'Impact';

export interface WorkArtifactItem {
  id: string;
  title: string;
  type: string;
  caption: string;
  image?: string;
  imageAlt: string;
}

export interface WorkCaseStudy {
  id: string;
  accession: string;
  title: string;
  client: string;
  year: string;
  role: string;
  scope: string;
  tags: Exclude<WorkTag, 'All'>[];
  image?: string;
  imageAlt: string;
  context: string;
  systemExecution: string;
  impactSummary: string;
  impactHighlights: string[];
  workflows: string[];
  tools: string[];
  artifactsGallery: WorkArtifactItem[];
}

export const WORK_TAGS: WorkTag[] = [
  'All',
  'Systems & Ops',
  'Growth & Copy',
  'Brand & Campaigns',
  'Founder Support',
];

export const WORK_LENSES: { id: WorkViewLens; label: string; hint: string }[] = [
  { id: 'Proof', label: 'Proof', hint: 'Visual artifacts & exhibits' },
  { id: 'Systems', label: 'Systems', hint: 'Workflows, tools & SOPs' },
  { id: 'Impact', label: 'Impact', hint: 'Outcomes & engagement scope' },
];

export const WORK_CASE_STUDIES: WorkCaseStudy[] = [
  {
    id: 'leansprintr-taotter',
    accession: 'W-01',
    title: 'Organic Acquisition & AI-Automated Social Content Pipeline',
    client: 'Leansprintr (Taotter Corp.)',
    year: 'March – June 2026',
    role: 'Marketing & TOFU Engagements Lead',
    scope: 'End-to-end organic acquisition, top-of-funnel engagement strategy & AI social content automation (Wilmington, DE · Remote)',
    tags: ['Growth & Copy', 'Systems & Ops'],
    image: '/assets/aistudio/for_contra_561deee0.png',
    imageAlt: 'Taotter Corp. & Leansprintr team, Web Summit, Zoom operations, and Miro roadmap collage',
    context:
      'Leansprintr needed consistent top-of-funnel visibility and organic acquisition without requiring heavy manual oversight or fragmented content production handoffs.',
    systemExecution:
      'Led end-to-end organic marketing efforts for acquisition and TOFU engagement strategy, and built an AI-powered social media production workflow running from ideation through publishing to engagement with minimal oversight.',
    impactSummary:
      'Turned organic social content and top-of-funnel engagement into an autonomous, repeatable AI-assisted pipeline connecting ideation, design, decks, and scheduling.',
    impactHighlights: [
      'Owned end-to-end organic marketing for acquisition and top-of-funnel (TOFU) engagement strategy',
      'Built an automated AI content pipeline covering ideation, creation, publishing, and engagement',
      'Operated the full stack across Claude MCP, Notion, Canva AI, Gamma, and Buffer with minimal oversight',
    ],
    workflows: [
      'Claude MCP + Notion Ideation & Content Queue',
      'Canva AI & Gamma Visual / Carousel Asset Production',
      'Buffer Automated Publishing & TOFU Engagement Loop',
    ],
    tools: ['Claude MCP', 'Notion', 'Canva AI', 'Gamma', 'Buffer'],
    artifactsGallery: [
      {
        id: 'ls-os',
        title: 'Taotter & Leansprintr Proof Collage',
        type: 'Team & Operations Proof',
        caption: 'Remote team operations, Web Summit presence, Zoom syncs, and Miro roadmap planning across Taotter & Leansprintr.',
        image: '/assets/aistudio/for_contra_561deee0.png',
        imageAlt: 'Taotter Corp. & Leansprintr remote team, Miro strategy board, and Web Summit collage',
      },
      {
        id: 'ls-ai',
        title: 'AI Social Content Production Workflow',
        type: 'AI Marketing Pipeline',
        caption: 'End-to-end automated social media workflow (ideation to publishing to engagement) built with Claude MCP, Notion, Canva AI, Gamma, and Buffer.',
        imageAlt: 'Archival plate for Leansprintr AI social media workflow',
      },
    ],
  },
  {
    id: 'sprint-milestone',
    accession: 'W-02',
    title: 'APAC Partner Campaign Operations, SIPOC & Email Governance',
    client: 'Sprint Milestone Ltd.',
    year: 'Oct 2025 – Feb 2026',
    role: 'Marketing Operations Specialist',
    scope: 'SG/HK/MY partner campaign execution, 8-week campaign planning, SIPOC process analysis & B2B marketing governance (Quarry Bay, Hong Kong · Remote, freelance)',
    tags: ['Systems & Ops', 'Brand & Campaigns', 'Growth & Copy'],
    imageAlt: 'Archival plate for Sprint Milestone Ltd. APAC partner campaign operations and SIPOC playbook',
    context:
      'Running multi-market B2B partner campaigns across Singapore, Hong Kong, and Malaysia required structured execution timelines, documented operational flows, and reliable data governance.',
    systemExecution:
      'Served as lead support for SG/HK/MY partner marketing campaigns by defining an 8-week campaign plan (timeline, scope, roles, tasks), mapping process flow via SIPOC to co-develop the APAC partner campaign operations playbook, and owning email data governance, B2B strategy, content pillars, brand tone of voice, templates, and analytics.',
    impactSummary:
      'Brought clear operational governance and repeatable APAC campaign structure across partner execution, email data, organic social, and B2B content systems.',
    impactHighlights: [
      'Defined an 8-week SG/HK/MY partner campaign plan detailing timeline, scope, roles, and tasks',
      'Built a SIPOC process-flow analysis and helped develop the APAC partner campaign operations playbook',
      'Owned email campaign data governance, marketing research, B2B strategy, brand tone of voice, content pillars, templates, and email analytics',
    ],
    workflows: [
      '8-Week SG/HK/MY Partner Campaign Plan (Timeline, Scope, Roles & Tasks)',
      'SIPOC Process Analysis → APAC Partner Campaign Operations Playbook',
      'Email Campaign Data Governance, Content Pillars & Performance Analytics',
    ],
    tools: ['SIPOC', 'APAC Campaign Playbook', 'Data Governance', 'Email Analytics', 'B2B Strategy'],
    artifactsGallery: [
      {
        id: 'sm-roadmap',
        title: '8-Week SG/HK/MY Campaign Plan & SIPOC',
        type: 'Campaign Operations',
        caption: 'Partner campaign execution blueprint covering timeline, scope, roles, tasks, and SIPOC process flow for APAC.',
        imageAlt: 'Archival plate for Sprint Milestone 8-week campaign plan and SIPOC',
      },
      {
        id: 'sm-digest',
        title: 'B2B Voice, Content Pillars & Email Governance',
        type: 'Marketing Governance',
        caption: 'Email campaign data governance, marketing research, brand tone of voice, reusable templates, and email analytics.',
        imageAlt: 'Archival plate for Sprint Milestone email governance and B2B templates',
      },
    ],
  },
  {
    id: 'bris-avrohom',
    accession: 'W-03',
    title: 'ShulCloud Backend Operations, Apps Script Automation & Community Campaigns',
    client: 'Bris Avrohom of Fair Lawn',
    year: 'March – June 2025',
    role: 'Operations Specialist',
    scope: 'ShulCloud backend SOPs, Google Sheets + Apps Script automation & multi-channel community marketing (New Jersey, US · Remote, contract)',
    tags: ['Systems & Ops', 'Brand & Campaigns'],
    imageAlt: 'Archival plate for Bris Avrohom of Fair Lawn ShulCloud operations and marketing assets',
    context:
      'Coordinating registrations, staffing, budgeting, and event promotion across Alef PreSchool, Fair Lawn Jewish Day Camp, and community programs required tighter backend systems and timely marketing collateral.',
    systemExecution:
      'Managed backend operations in ShulCloud (SOPs, registration workflows, recurring reports), engineered semi-automated Google Sheets + Apps Script trackers for payments, budgeting, data entry, governance, and staffing, and produced multi-channel campaign collateral.',
    impactSummary:
      'Unified school, day camp, and community backend operations while automating administrative trackers and shipping ready-to-publish event marketing assets.',
    impactHighlights: [
      'Managed ShulCloud SOPs, registration workflows, and recurring reports across Alef PreSchool, Fair Lawn Jewish Day Camp, and community events',
      'Built semi-automated Google Sheets + Apps Script systems for payments, budgeting, data entry, governance, and staffing',
      'Produced flyers, HTML landing pages, Facebook events, email newsletter sequences, and multi-channel social campaigns',
    ],
    workflows: [
      'ShulCloud Registration Workflows, SOPs & Recurring Reports',
      'Google Sheets + Apps Script Trackers (Payments, Budgeting, Governance & Staffing)',
      'Multi-Channel Event Collateral (Flyers, HTML Landing Pages, Facebook Events & Newsletters)',
    ],
    tools: ['ShulCloud', 'Google Sheets', 'Apps Script', 'HTML', 'Facebook Events', 'Email Newsletters'],
    artifactsGallery: [
      {
        id: 'ba-calendar',
        title: 'ShulCloud Ops & Apps Script Trackers',
        type: 'Backend & Automation',
        caption: 'Registration workflows, SOPs, and semi-automated Google Sheets + Apps Script systems for payments, budgeting, and staffing.',
        imageAlt: 'Archival plate for Bris Avrohom ShulCloud and Apps Script systems',
      },
      {
        id: 'ba-checklist',
        title: 'Community Flyers, HTML Pages & Campaigns',
        type: 'Campaign Collateral',
        caption: 'Flyers, HTML landing pages, Facebook events, email newsletter sequences, and social campaigns across preschool, day camp, and community programs.',
        imageAlt: 'Archival plate for Bris Avrohom HTML landing pages and marketing collateral',
      },
    ],
  },
  {
    id: 'meaningful-travels-greenland',
    accession: 'W-04',
    title: 'Seasonal Cruise Operations, Company OS & Institutional Pitch Deck',
    client: 'Meaningful Travels Greenland',
    year: 'June 2024 – Feb 2025',
    role: 'Travel & Admin Operations Assistant',
    scope: '1-on-1 managing partner ops support, seasonal cruise excursion deployment, SOP manuals & institutional funding pitch deck (Nuuk, Greenland · Remote, contract)',
    tags: ['Founder Support', 'Systems & Ops'],
    image: '/assets/aistudio/for_contra__3__006f9da7.png',
    imageAlt: 'Meaningful Travels Greenland operations manual, Notion Company OS, cruise schedule, and team collage',
    context:
      'Preparing for seasonal cruise tour excursions in Greenland required tight 1-on-1 executive support for the managing partner across supplier coordination, excursion scheduling, documented procedures, and institutional funding outreach.',
    systemExecution:
      'Supported the managing partner directly across seasonal cruise excursion operations, vendor/supplier communications, and logistics—building the seasonal deployment mastersheet, internal operational trackers, General Operations Manual, Notion Company OS, SOPs, workflows, and a funding pitch deck for a Greenland-based institution.',
    impactSummary:
      'Centralized seasonal cruise excursion logistics, documentation, and partner-ready operational systems to run multi-vessel deployments smoothly from Nuuk.',
    impactHighlights: [
      'Supported the managing partner 1-on-1 across seasonal cruise tour excursion operations, vendor/supplier communications, and logistics',
      'Built the seasonal cruise deployment mastersheet, operational trackers, General Operations Manual, Notion Company OS, and SOP workflows',
      'Created a funding pitch deck submitted to a Greenland-based institution alongside supporting web and event materials',
    ],
    workflows: [
      'Seasonal Cruise Deployment Mastersheet & Vendor / Supplier Coordination',
      'General Operations Manual, Notion Company OS & Internal Trackers',
      'Institutional Funding Pitch Deck & 1-on-1 Managing Partner Support',
    ],
    tools: ['Notion Company OS', 'Google Sheets', 'General Operations Manual', 'SOPs & Workflows', 'Pitch Decks'],
    artifactsGallery: [
      {
        id: 'mtg-monograph',
        title: 'Operations Manual, Company OS & Cruise Mastersheet Collage',
        type: 'Operations & Logistics Proof',
        caption: 'General Operations Manual deck, Notion Company OS, 2025 seasonal cruise schedule mastersheet, organizational structure, website, and team photo.',
        image: '/assets/aistudio/for_contra__3__006f9da7.png',
        imageAlt: 'Meaningful Travels Greenland website, General Operations Manual, Company OS, and cruise schedule',
      },
      {
        id: 'mtg-bank',
        title: 'Institutional Funding Pitch & Excursion Trackers',
        type: 'Executive Support',
        caption: 'Vendor/supplier communications, operational trackers, SOPs, and funding pitch deck prepared for a Greenland-based institution.',
        imageAlt: 'Archival plate for Meaningful Travels Greenland pitch deck and trackers',
      },
    ],
  },
  {
    id: 'eight-media-ph',
    accession: 'W-05',
    title: 'Multi-Brand Organic Content, Paid Ad Copy & ERR Pipeline',
    client: 'Eight Media Online Solutions PH',
    year: 'July 2024 – Feb 2025',
    role: 'Creative Associate',
    scope: 'Organic content strategy, monthly content calendars, Facebook & Google ad copy across 10+ local and US brands (Laguna, Philippines · Remote, contract)',
    tags: ['Growth & Copy', 'Brand & Campaigns'],
    image: '/assets/aistudio/for_contra__2__4a5bed81.png',
    imageAlt: 'Eight Media Online Solutions PH Meta Business portfolio, follower counts, reach metrics, and team collage',
    context:
      'Delivering consistent organic performance and paid ad copy across a diverse agency portfolio of 10+ local and US-based brands demanded disciplined monthly calendars and metric-driven iteration.',
    systemExecution:
      'Collaborated with a cross-functional agency team to deliver organic content, data-driven strategy, monthly social media content calendars, and Facebook and Google ad copy while monitoring monthly engagement rate by reach (ERR) targets.',
    impactSummary:
      'Supported multi-account social growth and paid campaigns across 10+ local and US brands while helping manage 4–12% monthly ERR targets across the client pipeline.',
    impactHighlights: [
      'Delivered organic content and data-driven social strategy for 10+ local and US-based brands with a cross-functional team',
      'Wrote monthly social media content calendars alongside conversion-focused Facebook Ads and Google Ads copy',
      'Helped manage monthly ERR targets (4–12%) and Meta Business portfolio assets across the active client pipeline',
    ],
    workflows: [
      'Monthly Multi-Brand Social Media Content Calendars',
      'Facebook Ads & Google Ads Copywriting Pipeline',
      'Meta Business Portfolio Tracking & 4–12% Monthly ERR Management',
    ],
    tools: ['Facebook Ads', 'Google Ads', 'Meta Business Suite', 'Content Calendars', 'Copywriting'],
    artifactsGallery: [
      {
        id: 'em-engine',
        title: 'Meta Business Portfolio & Growth Metrics Collage',
        type: 'Performance & Agency Proof',
        caption: 'Eight Media Meta Business portfolio (11 business assets), client follower & reach metrics snapshots, and agency team photo.',
        image: '/assets/aistudio/for_contra__2__4a5bed81.png',
        imageAlt: 'Eight Media Online Solutions PH multi-brand social growth metrics, Meta Business assets, and team photo',
      },
      {
        id: 'em-brief',
        title: 'Content Calendars & Paid Ad Copy Suite',
        type: 'Organic & Paid Copy',
        caption: 'Social content calendars and Facebook/Google ad copy supporting 10+ local and US-based brands against 4–12% monthly ERR targets.',
        imageAlt: 'Archival plate for Eight Media content calendars and ad copy',
      },
    ],
  },
  {
    id: 'taotter-csm-comms',
    accession: 'W-06',
    title: 'Concierge Startup Operations, Pre-Seed Scale & Multi-Region Client Delivery',
    client: 'Taotter Corp.',
    year: 'Feb 2022 – May 2024',
    role: 'Client Success Manager & Communications Lead',
    scope: 'Concierge agency operations, proposal design, customer factory verticals & US/UK/MENA client delivery (Wilmington, DE · Remote)',
    tags: ['Founder Support', 'Systems & Ops', 'Growth & Copy'],
    image: '/assets/aistudio/for_contra_561deee0.png',
    imageAlt: 'Taotter Corp. team, pre-seed deck, Web Summit, and remote operations collage',
    context:
      'As Taotter grew from a part-time concierge agency model into a structured startup services hub raising pre-seed funding, the team needed scalable operating systems, sharper proposals, and hands-on client delivery across time zones.',
    systemExecution:
      'Progressed from Communications Lead (Feb 2022 – May 2023) to full-time Client Success Manager (June 2023 – May 2024), co-leading client delivery, building operating systems to structure the concierge arm, and executing proposal design and customer factory verticals for US, UK, and MENA startups.',
    impactSummary:
      'Helped scale Taotter from $700 AOV to ~$5–10K MRR and co-led client delivery as the company gathered $110k in pre-seed funding with a fully remote team.',
    impactHighlights: [
      'Co-led operations and client delivery across Taotter’s concierge startup support model as they gathered $110k in pre-seed funding',
      'Supported revenue growth from $700 AOV to ~$5–10K MRR through high-touch strategic ops, proposal design, and customer factory verticals',
      'Assisted startup clients across the US, UK, and MENA regions—including PlanMySupps, SamurAI Innovations, Foodster Qatar, Rivage Qatar, and Bookandine Qatar',
    ],
    workflows: [
      'Concierge Agency Operating Systems & Structured Services Hub Delivery',
      'High-Touch Strategic Ops, Proposal Design & Customer Factory Verticals',
      'Cross-Region Startup Client Success (US, UK & MENA)',
    ],
    tools: ['Remote Operations', 'Proposal Design', 'Client Delivery', 'Miro', 'Zoom'],
    artifactsGallery: [
      {
        id: 'tc-journey',
        title: 'Taotter Team, Web Summit & Pre-Seed Proof Collage',
        type: 'Remote Startup Scale Proof',
        caption: 'Taotter team in person & on Zoom, Web Summit, Miro planning, and pre-seed presentation ("How we made $120k GTV, built an MVP, and raised pre-seed funds with a remote team").',
        image: '/assets/aistudio/for_contra_561deee0.png',
        imageAlt: 'Taotter Corp. team, pre-seed funding presentation, and remote client operations collage',
      },
      {
        id: 'tc-kb',
        title: 'US / UK / MENA Startup Client Delivery Record',
        type: 'Client Success & Comms',
        caption: 'High-touch client delivery and communications spanning PlanMySupps, SamurAI Innovations, Foodster Qatar, Rivage Qatar, and Bookandine Qatar.',
        imageAlt: 'Archival plate for Taotter Corp. multi-region client delivery',
      },
    ],
  },
  {
    id: 'luxury-leaf',
    accession: 'W-07',
    title: 'E-Commerce Daily Operations, AI Reels Workflow & SEO Blog Revamp',
    client: 'Luxury Leaf LLC',
    year: 'Previous Project',
    role: 'Operations, Social Content & SEO',
    scope: 'Daily e-commerce operations, Instagram content/reels (AI + OpusClip) & SEO blog optimization for an e-commerce hemp apparel brand',
    tags: ['Growth & Copy', 'Systems & Ops'],
    imageAlt: 'Archival plate for Luxury Leaf LLC e-commerce operations, reels workflow, and SEO blog revamp',
    context:
      'An e-commerce hemp apparel brand needed reliable daily operational support alongside stronger organic discovery across Instagram short-form video and search-driven blog content.',
    systemExecution:
      'Supported daily operational initiatives, built an AI + OpusClip workflow for consistent Instagram content and reels, and overhauled existing SEO blog articles with Flesch readability cleanup, structured FAQs, backlinks, meta tags, and clear CTAs.',
    impactSummary:
      'Grew the brand’s top SEO blog post from ~5k to ~17k monthly traffic while keeping daily operations and short-form Instagram reels publishing steadily.',
    impactHighlights: [
      'Grew top SEO blog post from ~5k to ~17k monthly traffic via Flesch readability cleanup, FAQs, backlinks, meta tags, and CTAs',
      'Produced Instagram content and short-form reels through a repeatable AI + OpusClip workflow',
      'Managed day-to-day operational initiatives supporting an e-commerce hemp apparel catalog',
    ],
    workflows: [
      'SEO Blog Revamp (Flesch Readability, FAQs, Backlinks, Meta Tags & CTAs)',
      'AI + OpusClip Instagram Content & Reels Production',
      'Daily E-Commerce Operational Initiatives',
    ],
    tools: ['OpusClip', 'AI Content Workflow', 'Instagram Reels', 'SEO Optimization', 'Flesch Readability'],
    artifactsGallery: [
      {
        id: 'll-copy',
        title: 'SEO Blog Revamp (~5k → ~17k Monthly Traffic)',
        type: 'Organic Search Growth',
        caption: 'Readability cleanup (Flesch), structured FAQs, backlinks, meta tags, and conversion CTAs driving top-post traffic growth.',
        imageAlt: 'Archival plate for Luxury Leaf LLC SEO blog revamp',
      },
      {
        id: 'll-assets',
        title: 'AI + OpusClip Instagram Reels & Daily Ops',
        type: 'Social & E-Commerce Ops',
        caption: 'Repeatable short-form reels workflow paired with daily e-commerce operational execution.',
        imageAlt: 'Archival plate for Luxury Leaf LLC AI + OpusClip reels workflow',
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// 3. SCHOOL (Dedicated MMDC — Mapúa Malayan Digital College Hub)
// ---------------------------------------------------------------------------

export interface MmdcModule {
  stopNumber: string;
  code: string;
  courseLabel: string;
  title: string;
  checkpointTitle: string;
  term: 'Term 1';
  roleCourse: string;
  url: string;
  urlLabel: string;
  statusBadge: string;
  statusTone: 'pending' | 'published';
  guardrailNote?: string;
  summary: string;
  highlights: string[];
  buildNotes: string;
  collaborators?: string[];
  tags: string[];
  image?: string;
  imageAlt: string;
}

export interface MmdcMilestone {
  label: string;
  title: string;
  detail: string;
}

export const SCHOOL_MMDC_DATA = {
  institution: 'Mapúa Malayan Digital College (MMDC)',
  program: 'BSBA — AI for Business Strategy & Operations',
  termLabel: 'Term 1 · A.Y. 2026–2027',
  learningModel: 'Self-paced online study · Projects, Problems & Cases (PPC)',
  overview:
    'Verified Term 1 creative outputs, virtual exhibitions, and collaborative editorial deliverables built for MMDC’s BSBA (AI for Business Strategy & Operations) track and self-hosted on Cloudflare Pages.',
  milestones: [] as MmdcMilestone[],
  modules: [
    {
      stopNumber: '01',
      code: 'MO-SS031',
      courseLabel: 'Understanding the Self',
      title: 'Seven Minutes',
      checkpointTitle: 'Seven Minutes',
      term: 'Term 1',
      roleCourse:
        'Individual creative output, Term 1 (A.Y. 2026–2027), BSBA (AI for Business Strategy & Operations).',
      url: 'https://seven-minutes-uts-creative-output.pages.dev/',
      urlLabel: 'seven-minutes-uts-creative-output.pages.dev',
      statusBadge: 'Non-clinical reflection · Entries & testing pending',
      statusTone: 'pending',
      guardrailNote:
        'Non-clinical academic reflection (local-only responses); personal entries and formal post-revision testing notes still pending completion.',
      summary:
        'Self-hosted, flippable digital reflection journal built around cumulative grief, young-adult caregiving, and self-concept across Past, Present, and Future chapters (with memory, pattern, and commitment prompts). Evolved from a Canva deck and poetry chapbook/scrapbook aesthetic into a Google AI Studio + GitHub + Cloudflare Pages build.',
      highlights: [
        'Flippable digital reflection journal organized across Past, Present, and Future chapters',
        'Structured memory, pattern, and commitment prompts exploring cumulative grief, young-adult caregiving, and self-concept',
        'Local-only response handling framed explicitly as non-clinical academic reflection',
      ],
      buildNotes:
        'Evolved from a Canva deck and poetry chapbook/scrapbook aesthetic into a Google AI Studio + GitHub + Cloudflare Pages build.',
      tags: ['MO-SS031', 'Individual Output', 'Google AI Studio', 'GitHub', 'Cloudflare Pages'],
      imageAlt: 'Seven Minutes — MO-SS031 flippable digital reflection journal preview',
    },
    {
      stopNumber: '02',
      code: 'MO-HUM080',
      courseLabel: 'H1104 · Group 5',
      title: 'Retro Rewind PH',
      checkpointTitle: 'Retro Rewind PH',
      term: 'Term 1',
      roleCourse: 'Collaborative virtual museum, Term 1 (H1104, Group 5).',
      url: 'https://retro-rewind-ph-final.pages.dev/museum',
      urlLabel: 'retro-rewind-ph-final.pages.dev/museum',
      statusBadge: 'Collaborative Virtual Museum',
      statusTone: 'published',
      summary:
        'Simulated pisonet / BYTO OS 2000 digital museum exploring 2000–2010 everyday Filipino popular culture, access, adaptation, and continuity into present-day and 2030 outlooks. Includes Kuya Byte onboarding/farewell dialogue, CRT scanlines toggle, TINIG.EXE (broadcast/media), UGNAY.EXE (connectivity + CD mix builder), TAWID.EXE (diaspora/balikbayan box), WHAT NOW? (2030 timeline scrubber), Memory Wall, and a 3-stamp passport. Evolved from Canva mockups to a self-hosted Google AI Studio / GitHub / Cloudflare Pages build (with backend migration notes from Supabase to Firebase).',
      highlights: [
        'Simulated pisonet / BYTO OS 2000 desktop with Kuya Byte onboarding/farewell dialogue and CRT scanlines toggle',
        'Interactive exhibits: TINIG.EXE (broadcast/media), UGNAY.EXE (connectivity + CD mix builder), and TAWID.EXE (diaspora/balikbayan box)',
        'WHAT NOW? (2030 timeline scrubber), Memory Wall, and a 3-stamp visitor passport',
      ],
      buildNotes:
        'Evolved from Canva mockups to a self-hosted Google AI Studio / GitHub / Cloudflare Pages build (with backend migration notes from Supabase to Firebase).',
      tags: ['MO-HUM080', 'H1104 Group 5', 'Virtual Museum', 'Google AI Studio', 'Cloudflare Pages'],
      imageAlt: 'Retro Rewind PH — MO-HUM080 BYTO OS 2000 virtual museum preview',
    },
    {
      stopNumber: '03',
      code: 'MO-SS033',
      courseLabel: 'S1103 · Group 2',
      title: 'MO-SS033 Terminal Assessment',
      checkpointTitle: 'MO-SS033 Terminal Assessment',
      term: 'Term 1',
      roleCourse:
        'Content Development & Design (collaborative team deliverable with Karla Imee Amor Legaspi, Jeannica Alexis Pagatpat, Geraldine Tayo, and Gretchen Isidro), Term 1 (S1103, Group 2).',
      url: 'https://mo-ss033-terminal-assessment-s1103-group2.pages.dev/',
      urlLabel: 'mo-ss033-terminal-assessment-s1103-group2.pages.dev',
      statusBadge: '26-Page Editorial Report',
      statusTone: 'published',
      summary:
        '26-page browser-styled editorial report titled "AI-Driven Displacement of Legacy-Skilled Filipino Workers." Uses an illustrative worker ("Alex") to separate task exposure from full role replacement, maps income, retraining, wellbeing, and access impacts, and outlines a 5-step transition pathway (Assess -> Validate Demand -> Train -> Match & Support -> Monitor) with institutional references and AI visual disclosure.',
      highlights: [
        '26-page browser-styled editorial report: "AI-Driven Displacement of Legacy-Skilled Filipino Workers"',
        'Uses an illustrative worker ("Alex") to distinguish task exposure from full role replacement across income, retraining, wellbeing, and access impacts',
        '5-step transition pathway: Assess → Validate Demand → Train → Match & Support → Monitor, paired with institutional references and AI visual disclosure',
      ],
      buildNotes:
        'Role: Content Development & Design · Self-hosted browser-styled report on Cloudflare Pages.',
      collaborators: [
        'Karla Imee Amor Legaspi',
        'Jeannica Alexis Pagatpat',
        'Geraldine Tayo',
        'Gretchen Isidro',
      ],
      tags: ['MO-SS033', 'S1103 Group 2', 'Content Development & Design', 'Cloudflare Pages'],
      imageAlt: 'MO-SS033 Terminal Assessment — 26-page editorial report preview',
    },
  ] as MmdcModule[],
};

// ---------------------------------------------------------------------------
// 4. SIDEQUESTS (Filterable Archive: All / Projects / Writings + Reader)
// ---------------------------------------------------------------------------

export type SidequestCategory = 'All' | 'Projects' | 'Writings';

export const WRITINGS_ARCHIVE_URL =
  'https://app.notion.com/p/fayebautista/my-writings-16b12f891f8280cc970dd7d11555826f';

export interface SidequestEntry {
  id: string;
  category: Exclude<SidequestCategory, 'All'>;
  tag: string;
  title: string;
  excerpt: string;
  medium: string;
  url?: string;
  titles?: string[];
  image?: string;
  imageAlt?: string;
  body: string[];
  footnote?: string;
}

export interface WritingPiece {
  slug: string;
  title: string;
  collectionId: string;
  collectionTitle: string;
  indexInCollection: number;
  totalInCollection: number;
  stanzas?: string[][];
}

export function slugifyWritingTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Verbatim full text for published poems/pieces, keyed by `${collectionId}/${slug}`.
 * Only verified verbatim text provided by Faye is stored here; all other pieces link to Notion.
 */
export const WRITING_PIECES_CONTENT: Record<string, string[][]> = {
  'writings-sixteen-and-up/lullabies': [
    ['cut me up', 'like stars and galaxies', 'just enough', 'for blood to shine.'],
    [
      'sew me with',
      'incense stains',
      'and cigarette smoke -',
      'twist my veins',
      'and glitch',
      'my cracked skin.',
    ],
    ['wreck me so', 'my zigzag lines', 'trace the silhouettes', 'in your jagged whims.'],
    [
      'wound my hands',
      'with such precision',
      "so it'd be enough",
      'to ruin the patterns',
      "you've left burning",
      'in my palms.',
    ],
    ['shower me', 'in misdemeanour', 'and cover me', 'in false fervour.'],
    [
      'and maybe,',
      'just maybe,',
      "it'd be enough",
      'to lull us back',
      'to humorless sleep.',
    ],
  ],
  'writings-sixteen-and-up/universe': [
    [
      'i once saw love unfolding before my eyes,',
      'gravity and its weight collapsing',
      'in a whirlpool all around me.',
    ],
    [
      'it was a frayed tangerine,',
      'dangling between wisps',
      'of sepia and marigold -',
    ],
    [
      'its lips move with a caress',
      'much like autumn’s faltering fingertips,',
      'its hands sit in its sides',
      'yet i feel it roaming deep',
      'beneath my skin into my soul,',
      'clasping my broken heartstrings',
      'inside its delicate hands.',
    ],
    [
      'i remember the beautiful sight,',
      'it had diamonds for eyes,',
      'and its skin was scorched',
      'and its heart swallowed',
      'by the heat of the midday sun -',
      'it was a breathing masterpiece',
      'that grew leaves around my branches',
      'and spun happiness in my veins.',
    ],
    [
      'and its eyes, oh its eyes',
      'its eyes held their infinities',
      'almost too fickle to be caught,',
      'like signs from the heavens above,',
      'in all its intricacies and spurring detail',
      'within my calloused reach. i realise now',
      'that all i ever saw was you.',
    ],
    [
      'and now you stand in front of me,',
      'yet you are galaxies away from my grip -',
      'a recurring shadow that i know',
      'would follow me around all my days.',
    ],
    [
      'and now i know you, i know your shades',
      'and your tones and your colors,',
      'i know the parts of you that',
      'may be ogled through the lens',
      'but only truly seen with the searching eyes.',
    ],
    [
      'and now i know us, and the parts of us',
      'that stand time, that would always be',
      'ephemeral and evergreen.',
    ],
    [
      'all i can ever want is you.',
      'all i can ever wish is you.',
      'all i can ever love is you.',
    ],
  ],
  'writings-sixteen-and-up/calamity': [
    [
      'ancient memories',
      'wash over me,',
      'transient stories',
      'of forgotten glances',
      'gone long past -',
      'of which familiarity',
      'spews out of my lips',
      'and slowly passes.',
    ],
    [
      'i walk the line askew,',
      'on these roads',
      'paved with asphalt and graphite;',
      'i remember stars',
      'scattered inside',
      'your gypsy eyes -',
      'a beauty unknowingly',
      'skewered with calamities,',
      'hushed and unseen.',
    ],
    [
      'it somehow feels cathartic,',
      'as if the heavens conspired for',
      'something like tragedy,',
      'in all its elusive echoes',
      'and subtle nuances,',
      'to build up our',
      'precious time of glee;',
      'an instance so lethal yet',
      'so cynically parallel',
      'to our existence.',
    ],
  ],
  'writings-sixteen-and-up/divinity': [
    [
      "we're the juvenile gods,",
      'the delirious quad,',
      'derailed scenes of',
      'aftermaths dislodged.',
    ],
    [
      'we walk this earth',
      'like senseless divinities',
      'and vicious incongruities',
      'in a parachute for souls.',
    ],
    [
      "we're just a bunch",
      'of carnivorous saints',
      "with jove's gold cusp",
      'stuck in our bones.',
    ],
    [
      'we surge through the cracks,',
      'and graze up the tracks,',
      'and we burn out',
      'brightly with the flames.',
    ],
    [
      'we reek of fragility,',
      'we acquire insanity,',
      'and we grasp it',
      'oh so graciously sickly.',
    ],
    [
      "we've fallen apart",
      'and we failed to heed',
      "that we've trampled",
      'down our rabbit holes.',
    ],
    [
      'and like wayward matches',
      'that strike up the flames,',
      'we saunter down',
      'to our respective calamities',
      "as if we weren't",
      'ever so profusely unhinged -',
      "as if we weren't already too much",
      'of lost causes to even be found.',
    ],
  ],
  'writings-sixteen-and-up/retrograde-feelings': [
    [
      'do you remember early january',
      'we whisked & whirled across rooftops',
      'caught ourselves watching the skies',
      'swinging back & forth catching feelings',
      'until the waning moon caught us',
      'professing salted afflictions to the snow',
      'with free spirits laughing at the skies',
    ],
    [
      'one by one, we liberated secrets',
      'out of our candy coated frayed fingers',
      'pushing down hurricanes of thought',
      'both the volatile and the gentle',
    ],
    [
      'we watched as the fog',
      'kept on swallowing our footsteps',
      'we smoked through the solstice',
      'with dainty feelings dancing',
      'cocooned raw to our systems',
    ],
    [
      'and i remember watching you',
      'and it was as if my eyes got used',
      'to true function for the first time',
    ],
    [
      'i remember sitting mesmerized',
      'by the constellations laid over my head',
      'as unsaid feelings traipsed around me',
      'and an ill-fated vertigo exploded in my head',
    ],
  ],
};

export function getCollectionPieces(entry: SidequestEntry): WritingPiece[] {
  const titles = entry.titles ?? [];
  return titles.map((title, idx) => {
    const slug = slugifyWritingTitle(title);
    const key = `${entry.id}/${slug}`;
    return {
      slug,
      title,
      collectionId: entry.id,
      collectionTitle: entry.title,
      indexInCollection: idx,
      totalInCollection: titles.length,
      stanzas: WRITING_PIECES_CONTENT[key],
    };
  });
}

export function getAllWritingPieces(): WritingPiece[] {
  return SIDEQUEST_ENTRIES.filter((e) => e.category === 'Writings').flatMap((entry) =>
    getCollectionPieces(entry),
  );
}

export const SIDEQUEST_CATEGORIES: SidequestCategory[] = [
  'All',
  'Projects',
  'Writings',
];

export const SIDEQUEST_ENTRIES: SidequestEntry[] = [
  {
    id: 'holiday-keepsake-microsite',
    category: 'Projects',
    tag: 'Personal Microsite',
    title: 'Holiday Keepsake Microsite',
    excerpt:
      'Custom seasonal web keepsake built for a long-distance relationship partner in Finland (personal build, not a client deliverable).',
    medium: 'Personal Microsite',
    url: 'https://merry-xmas-dudu-n-kids.lovable.app/',
    imageAlt: 'Holiday Keepsake Microsite personal web keepsake card',
    body: [
      'Custom seasonal web keepsake built for a long-distance relationship partner in Finland (personal build, not a client deliverable).',
    ],
    footnote: 'Personal keepsake built across distance · Hosted on Lovable.',
  },
  {
    id: 'birthday-keepsake-microsite',
    category: 'Projects',
    tag: 'Personal Microsite',
    title: 'Birthday Keepsake Microsite',
    excerpt:
      'Interactive birthday keepsake microsite from the same long-distance relationship archive, built as a tailored personal gift.',
    medium: 'Personal Microsite',
    url: 'https://happy-birthday-dudu.lovable.app/',
    imageAlt: 'Birthday Keepsake Microsite personal web gift card',
    body: [
      'Interactive birthday keepsake microsite from the same long-distance relationship archive, built as a tailored personal gift.',
    ],
    footnote: 'Personal keepsake built across distance · Hosted on Lovable.',
  },
  {
    id: 'selah-truth-and-peace',
    category: 'Projects',
    tag: 'Reflective Experience',
    title: 'Selah: Truth & Peace',
    excerpt:
      'Personal, faith-oriented web experience built in Lovable as a quiet reflective space.',
    medium: 'Reflective Experience',
    url: 'https://selah-truth-and-peace.lovable.app/',
    imageAlt: 'Selah: Truth & Peace personal reflective web experience card',
    body: [
      'Personal, faith-oriented web experience built in Lovable as a quiet reflective space.',
    ],
    footnote: 'Personal build · Hosted on Lovable.',
  },
  {
    id: 'selah-prayer-app',
    category: 'Projects',
    tag: 'Digital Tool',
    title: 'Selah Prayer App',
    excerpt:
      'Companion personal web app in the Selah thread, built in Lovable as a lightweight prayer utility.',
    medium: 'Digital Tool',
    url: 'https://selah-prayer-app.lovable.app/',
    imageAlt: 'Selah Prayer App companion personal web utility card',
    body: [
      'Companion personal web app in the Selah thread, built in Lovable as a lightweight prayer utility.',
    ],
    footnote: 'Companion build in the Selah thread · Hosted on Lovable.',
  },
  {
    id: 'writings-sixteen-and-up',
    category: 'Writings',
    tag: 'Prose & Poetry Collection',
    title: 'things i wrote age sixteen & up',
    excerpt: 'Full text lives in the Notion archive.',
    medium: 'Writings Collection',
    url: WRITINGS_ARCHIVE_URL,
    titles: [
      'Lullabies',
      'Universe',
      'Calamity',
      'Divinity',
      'Retrograde Feelings',
      'Reverie',
      'Clouds',
      'Aurora',
      'Soap',
      'Beginnings',
      'Waves',
      'Candy',
      'Athena',
    ],
    body: ['Full text for this collection lives in Notion.'],
  },
  {
    id: 'writings-trouvaille',
    category: 'Writings',
    tag: 'Prose & Poetry Collection',
    title: 'trouvaille',
    excerpt: 'Full text lives in the Notion archive.',
    medium: 'Writings Collection',
    url: WRITINGS_ARCHIVE_URL,
    titles: [
      'Prologue',
      'Two Letters',
      'Twice Folded',
      'Salt The Earth & Start Again',
      'Medicine',
      'Summertime Sadness',
      'Reflexivity',
      'Mirrors',
      'Faux Pas',
      'Cinema',
      'Kaleidoscope',
      'Waning',
      'Zeitgeist',
      'Sandbox',
      'Memoriam',
      'Ceiling Thoughts',
    ],
    body: ['Full text for this collection lives in Notion.'],
  },
  {
    id: 'writings-kopfkino',
    category: 'Writings',
    tag: 'Prose & Poetry Collection',
    title: 'kopfkino',
    excerpt: 'Full text lives in the Notion archive.',
    medium: 'Writings Collection',
    url: WRITINGS_ARCHIVE_URL,
    titles: [
      'Lest I Forget',
      'The Shape Of You',
      'Phantom',
      'Angel [Demon]',
      'Wings',
      'Catskill',
      'Cherry Vodka',
      'Subset',
    ],
    body: ['Full text for this collection lives in Notion.'],
  },
  {
    id: 'writings-skikkeboy',
    category: 'Writings',
    tag: 'Prose & Poetry Collection',
    title: 'Skikkebøy',
    excerpt: 'Full text lives in the Notion archive.',
    medium: 'Writings Collection',
    url: WRITINGS_ARCHIVE_URL,
    titles: [
      'Arrival',
      'Reverence',
      'Tangi',
      'Unraveling',
      'Architecture',
      'Mercurian',
      'Orbit',
      'Covenant',
      'Orchard',
      'Gunpowder',
      'Screenlight',
      'Bone-Deep',
      'Particular',
      'Halcyon',
      'Good Friday',
      'drag path',
      'On Deserving',
      'the cure',
      'aurora',
      'poem about thailand',
      'about that fight we had',
    ],
    body: ['Full text for this collection lives in Notion.'],
  },
];

// ---------------------------------------------------------------------------
// 5. CONTACT
// ---------------------------------------------------------------------------

export const CONTACT_DATA = {
  email: 'hello@fayebautista.studio',
  location: 'Batangas, Philippines · Working Globally (Remote)',
  timezone: 'Philippine Time (UTC+8)',
  workingWindow: 'Async-first with regular live overlap across US (EST / PST) and Europe (CET / GMT).',
  responseCadence: 'Typically replies within 1 business day.',
  availability: 'Open to fractional strategy, startup operations, content systems & AI workflow collaborations.',
  calendlyUrl: 'https://calendly.com',
  calendlyNote: 'Book a 25-minute introductory coffee chat to discuss your goals, workflows, or upcoming launch.',
  scopes: [
    'Fractional Startup Operations',
    'Brand & Strategic Direction',
    'AI Workflows & Playbooks',
    'Content Engine & Advisory',
  ],
  links: [
    { label: 'LinkedIn', detail: 'Career history & recommendations', href: 'https://www.linkedin.com' },
    { label: 'GitHub', detail: 'Experiments & digital builds', href: 'https://github.com' },
    { label: 'Calendly', detail: 'Schedule a 25-min intro call', href: 'https://calendly.com' },
    { label: 'Direct Email', detail: 'hello@fayebautista.studio', href: 'mailto:hello@fayebautista.studio' },
  ],
};
