export type SectionId = 'about-me' | 'my-work' | 'school' | 'sidequests' | 'contact';
export type LegalPageId = 'privacy' | 'terms';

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

export const PORTRAIT_IMAGE = '/assets/aistudio/Selfie_Photo_bbb6ac00.jpg';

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

/** Camera preset standing inside the inner Salon Gallery chamber facing the floor-to-ceiling Salon Wall */
export const SALON_WALL_CAMERA: CameraPreset = {
  position: [1.65, 2.58, -5.85],
  target: [1.65, 2.58, -10.85],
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
 * Curated museum salon wall frames across the Left, Back, and Right walls of the main room.
 */
export const GALLERY_WALL_FRAMES: GalleryWallFrame[] = [
  // --- LEFT SALON WALL (3 framed works receding toward corner) ---
  {
    id: 'left-front',
    slotLabel: 'Left Wall — Front Frame',
    wall: 'left',
    wallPos: [-2.15, 2.55],
    width: 1.05,
    height: 1.28,
    frameStyle: 'champagne-mat',
    hasMat: true,
    imageUrl: '/assets/aistudio/IMG_0908_26dcaa02.jpg',
    fallbackArt: 'botanical-sketch',
  },
  {
    id: 'left-center-upper',
    slotLabel: 'Left Wall — Center Gilded Frame',
    wall: 'left',
    wallPos: [0.05, 2.68],
    width: 1.38,
    height: 1.06,
    frameStyle: 'gilded-ornate',
    imageUrl: '/assets/aistudio/IMG_0612_f5b87f74.JPG',
    fallbackArt: 'pastoral-figures',
  },
  {
    id: 'left-back-lower',
    slotLabel: 'Left Wall — Back Frame',
    wall: 'left',
    wallPos: [2.05, 2.42],
    width: 1.02,
    height: 1.26,
    frameStyle: 'walnut-gold',
    hasMat: true,
    imageUrl: '/assets/aistudio/IMG_2621_8c2b69dc.jpg',
    fallbackArt: 'architectural-study',
  },

  // --- BACK GALLERY WALL — LEFT BAY (Salon cluster flanking the pilaster) ---
  {
    id: 'back-left-top',
    slotLabel: 'Back Wall Left — Upper Gilded Frame',
    wall: 'back',
    wallPos: [-4.55, 3.02],
    width: 1.48,
    height: 0.96,
    frameStyle: 'gilded-ornate',
    imageUrl: '/assets/aistudio/IMG_3425_b5315d55.jpg',
    fallbackArt: 'pastoral-figures',
  },
  {
    id: 'back-left-bottom',
    slotLabel: 'Back Wall Left — Lower Gilded Frame',
    wall: 'back',
    wallPos: [-4.55, 1.82],
    width: 1.44,
    height: 0.9,
    frameStyle: 'gilded-ornate',
    imageUrl: '/assets/aistudio/IMG_0260_59a3dd6b.JPG',
    fallbackArt: 'countryside-landscape',
  },
  {
    id: 'back-left-upper-mini',
    slotLabel: 'Back Wall — Upper Mini Frame',
    wall: 'back',
    wallPos: [-3.04, 3.05],
    width: 0.84,
    height: 0.98,
    frameStyle: 'champagne-mat',
    hasMat: true,
    imageUrl: '/assets/aistudio/IMG_2481_069885db.jpg',
    fallbackArt: 'monochrome-etching',
  },
  {
    id: 'back-left-lower-mini',
    slotLabel: 'Back Wall — Lower Mini Frame',
    wall: 'back',
    wallPos: [-3.04, 1.92],
    width: 0.84,
    height: 0.82,
    frameStyle: 'champagne-mat',
    hasMat: true,
    imageUrl: '/assets/aistudio/IMG_2322_e31b798f.jpg',
    fallbackArt: 'still-life-vessel',
  },

  // --- BACK GALLERY WALL — HERO CENTER PORTRAIT (Left of grand salon archway) ---
  {
    id: 'back-center-portrait',
    slotLabel: 'Back Wall — Hero Vertical Portrait',
    wall: 'back',
    wallPos: [-0.96, 2.52],
    width: 1.28,
    height: 2.02,
    frameStyle: 'walnut-gold',
    imageUrl: PORTRAIT_IMAGE,
    fallbackArt: 'portrait-editorial',
  },

  // --- BACK GALLERY WALL — RIGHT BAY (Right of grand salon archway) ---
  {
    id: 'back-right-main',
    slotLabel: 'Back Wall Right — Main Gilded Frame',
    wall: 'back',
    wallPos: [4.54, 2.86],
    width: 1.5,
    height: 1.06,
    frameStyle: 'gilded-ornate',
    imageUrl: '/assets/aistudio/IMG_2977_77dce795.jpg',
    fallbackArt: 'countryside-landscape',
  },
  {
    id: 'back-right-lower',
    slotLabel: 'Back Wall Right — Lower Matted Frame',
    wall: 'back',
    wallPos: [4.54, 1.72],
    width: 0.94,
    height: 0.82,
    frameStyle: 'champagne-mat',
    hasMat: true,
    imageUrl: '/assets/aistudio/att.PmVjW375_PnoX5xCszEqttDkCVSNhmyRi__pDlOD-ww_3e65635b.jpg',
    fallbackArt: 'botanical-sketch',
  },

  // --- RIGHT SALON WALL (3 framed works coming forward along right side) ---
  {
    id: 'right-back',
    slotLabel: 'Right Wall — Back Frame',
    wall: 'right',
    wallPos: [-2.15, 2.58],
    width: 1.12,
    height: 1.32,
    frameStyle: 'antique-bronze',
    hasMat: true,
    imageUrl: '/assets/aistudio/IMG_0729_bec88a6f.jpg',
    fallbackArt: 'still-life-vessel',
  },
  {
    id: 'right-center',
    slotLabel: 'Right Wall — Center Gilded Frame',
    wall: 'right',
    wallPos: [-0.05, 2.66],
    width: 1.46,
    height: 1.12,
    frameStyle: 'gilded-ornate',
    imageUrl: '/assets/aistudio/IMG_0864_0b3e8bf4.JPG',
    fallbackArt: 'coastal-horizon',
  },
  {
    id: 'right-front',
    slotLabel: 'Right Wall — Front Frame',
    wall: 'right',
    wallPos: [2.1, 2.52],
    width: 1.08,
    height: 1.28,
    frameStyle: 'walnut-gold',
    hasMat: true,
    imageUrl: '/assets/aistudio/IMG_0681__1__bb1fb1d4.jpg',
    fallbackArt: 'architectural-study',
  },
];

/**
 * Dramatic Floor-to-Ceiling Inner "Salon Wall" — 21 curated personal photo frames
 * arranged in a dense European salon hang filling the inner rear gallery chamber (9.4m × 5.35m).
 * Zero redundancy with the 13 outer-room frames (`GALLERY_WALL_FRAMES`) — all 21 slots hold unique personal photos.
 */
export const SALON_WALL_FRAMES: GalleryWallFrame[] = [
  // --- TOP TIER (Upper frieze hang, y ~ 4.18) ---
  {
    id: 'salon-top-1',
    slotLabel: 'Salon Wall — Top Far Left',
    wall: 'rear-alcove',
    wallPos: [-3.58, 4.18],
    width: 1.18,
    height: 0.78,
    frameStyle: 'walnut-gold',
    imageUrl: '/assets/aistudio/IMG_0166_de20e9fa.jpg',
    fallbackArt: 'architectural-study',
  },
  {
    id: 'salon-top-2',
    slotLabel: 'Salon Wall — Top Mid Left',
    wall: 'rear-alcove',
    wallPos: [-2.12, 4.22],
    width: 1.22,
    height: 0.84,
    frameStyle: 'gilded-ornate',
    imageUrl: '/assets/aistudio/92E628DB-8081-4AE0-A4B0-0B52E8FFBB30_18e8e26b.jpg',
    fallbackArt: 'pastoral-figures',
  },
  {
    id: 'salon-top-3',
    slotLabel: 'Salon Wall — Top Center Left',
    wall: 'rear-alcove',
    wallPos: [-0.64, 4.22],
    width: 1.16,
    height: 0.82,
    frameStyle: 'champagne-mat',
    hasMat: true,
    imageUrl: '/assets/aistudio/IMG_0917_715d9ced.jpg',
    fallbackArt: 'botanical-sketch',
  },
  {
    id: 'salon-top-4',
    slotLabel: 'Salon Wall — Top Center Right',
    wall: 'rear-alcove',
    wallPos: [0.76, 4.22],
    width: 1.16,
    height: 0.82,
    frameStyle: 'champagne-mat',
    hasMat: true,
    imageUrl: '/assets/aistudio/IMG_0052_a62c8207.jpg',
    fallbackArt: 'coastal-horizon',
  },
  {
    id: 'salon-top-5',
    slotLabel: 'Salon Wall — Top Mid Right',
    wall: 'rear-alcove',
    wallPos: [2.04, 4.22],
    width: 1.28,
    height: 0.84,
    frameStyle: 'gilded-ornate',
    imageUrl: '/assets/aistudio/IMG_4839_7db81659.JPG',
    fallbackArt: 'countryside-landscape',
  },
  {
    id: 'salon-top-6',
    slotLabel: 'Salon Wall — Top Far Right',
    wall: 'rear-alcove',
    wallPos: [3.62, 4.18],
    width: 1.16,
    height: 0.78,
    frameStyle: 'antique-bronze',
    imageUrl: '/assets/aistudio/IMG_9955_e35a880f.JPG',
    fallbackArt: 'coastal-horizon',
  },

  // --- HERO UPPER-MIDDLE TIER (Eye-level focal anchors, y ~ 2.95–3.1) ---
  {
    id: 'salon-mid-1',
    slotLabel: 'Salon Wall — Upper Mid Far Left',
    wall: 'rear-alcove',
    wallPos: [-3.58, 3.06],
    width: 1.2,
    height: 0.96,
    frameStyle: 'champagne-mat',
    hasMat: true,
    imageUrl: '/assets/aistudio/IMG_2137_5a9374a4.jpg',
    fallbackArt: 'still-life-vessel',
  },
  {
    id: 'salon-mid-2',
    slotLabel: 'Salon Wall — Upper Mid Left',
    wall: 'rear-alcove',
    wallPos: [-2.12, 3.04],
    width: 1.24,
    height: 1.0,
    frameStyle: 'walnut-gold',
    imageUrl: '/assets/aistudio/IMG_5260_0601d07b.jpg',
    fallbackArt: 'pastoral-figures',
  },
  {
    id: 'salon-hero-center',
    slotLabel: 'Salon Wall — Grand Centerpiece',
    wall: 'rear-alcove',
    wallPos: [0.06, 2.74],
    width: 1.72,
    height: 1.56,
    frameStyle: 'gilded-ornate',
    imageUrl: '/assets/aistudio/IMG_1245_e70ad849.JPG',
    fallbackArt: 'portrait-editorial',
  },
  {
    id: 'salon-mid-5',
    slotLabel: 'Salon Wall — Upper Mid Right',
    wall: 'rear-alcove',
    wallPos: [2.04, 3.04],
    width: 1.38,
    height: 0.98,
    frameStyle: 'walnut-gold',
    imageUrl: '/assets/aistudio/IMG_3123_80e8a087.JPG',
    fallbackArt: 'countryside-landscape',
  },
  {
    id: 'salon-mid-6',
    slotLabel: 'Salon Wall — Upper Mid Far Right',
    wall: 'rear-alcove',
    wallPos: [3.62, 3.06],
    width: 1.18,
    height: 0.96,
    frameStyle: 'champagne-mat',
    hasMat: true,
    imageUrl: '/assets/aistudio/IMG_9563_ca08d8a1.JPG',
    fallbackArt: 'monochrome-etching',
  },

  // --- LOWER-MIDDLE TIER (Flanking centerpiece + dense salon cluster, y ~ 1.84) ---
  {
    id: 'salon-lowmid-1',
    slotLabel: 'Salon Wall — Lower Mid Far Left',
    wall: 'rear-alcove',
    wallPos: [-3.58, 1.92],
    width: 1.18,
    height: 0.88,
    frameStyle: 'gilded-ornate',
    imageUrl: '/assets/aistudio/dfuns_2024-05-25_062817.101_b831be30.jpg',
    fallbackArt: 'still-life-vessel',
  },
  {
    id: 'salon-lowmid-2',
    slotLabel: 'Salon Wall — Lower Mid Left',
    wall: 'rear-alcove',
    wallPos: [-2.12, 1.88],
    width: 1.24,
    height: 0.88,
    frameStyle: 'champagne-mat',
    hasMat: true,
    imageUrl: '/assets/aistudio/IMG_0670_6858af32.jpg',
    fallbackArt: 'architectural-study',
  },
  {
    id: 'salon-lowmid-5',
    slotLabel: 'Salon Wall — Lower Mid Right',
    wall: 'rear-alcove',
    wallPos: [2.04, 1.88],
    width: 1.38,
    height: 0.88,
    frameStyle: 'champagne-mat',
    hasMat: true,
    imageUrl: '/assets/aistudio/IMG_3061_7b07db1b.JPG',
    fallbackArt: 'pastoral-figures',
  },
  {
    id: 'salon-lowmid-6',
    slotLabel: 'Salon Wall — Lower Mid Far Right',
    wall: 'rear-alcove',
    wallPos: [3.62, 1.92],
    width: 1.18,
    height: 0.88,
    frameStyle: 'gilded-ornate',
    imageUrl: '/assets/aistudio/IMG_5261_405c41ab.jpg',
    fallbackArt: 'botanical-sketch',
  },

  // --- BASE / FLOOR-LEVEL SALON TIER (Close to baseboard, y ~ 0.92–1.08) ---
  {
    id: 'salon-bot-1',
    slotLabel: 'Salon Wall — Bottom Far Left',
    wall: 'rear-alcove',
    wallPos: [-3.58, 0.92],
    width: 1.16,
    height: 0.72,
    frameStyle: 'antique-bronze',
    imageUrl: '/assets/aistudio/IMG_9712_6d5a89a9.JPG',
    fallbackArt: 'countryside-landscape',
  },
  {
    id: 'salon-bot-2',
    slotLabel: 'Salon Wall — Bottom Mid Left',
    wall: 'rear-alcove',
    wallPos: [-2.12, 0.88],
    width: 1.2,
    height: 0.72,
    frameStyle: 'walnut-gold',
    imageUrl: '/assets/aistudio/IMG_6828_50c2156a.JPG',
    fallbackArt: 'monochrome-etching',
  },
  {
    id: 'salon-bot-3',
    slotLabel: 'Salon Wall — Bottom Center Left',
    wall: 'rear-alcove',
    wallPos: [-0.62, 1.12],
    width: 1.06,
    height: 0.96,
    frameStyle: 'champagne-mat',
    hasMat: true,
    imageUrl: '/assets/aistudio/6F0514A1-2142-4E94-B866-C2914EAE4E60_da3f36c3.jpg',
    fallbackArt: 'portrait-editorial',
  },
  {
    id: 'salon-bot-4',
    slotLabel: 'Salon Wall — Bottom Center Right',
    wall: 'rear-alcove',
    wallPos: [0.72, 1.12],
    width: 1.06,
    height: 0.96,
    frameStyle: 'walnut-gold',
    hasMat: true,
    imageUrl: '/assets/aistudio/IMG_7877_b80b82cf.JPG',
    fallbackArt: 'coastal-horizon',
  },
  {
    id: 'salon-bot-5',
    slotLabel: 'Salon Wall — Bottom Mid Right',
    wall: 'rear-alcove',
    wallPos: [2.04, 0.88],
    width: 1.32,
    height: 0.72,
    frameStyle: 'walnut-gold',
    imageUrl: '/assets/aistudio/382bfe4c-a316-4b4d-897d-db8ae17227cf_f9162891.jpg',
    fallbackArt: 'pastoral-figures',
  },
  {
    id: 'salon-bot-6',
    slotLabel: 'Salon Wall — Bottom Far Right',
    wall: 'rear-alcove',
    wallPos: [3.62, 0.92],
    width: 1.14,
    height: 0.72,
    frameStyle: 'antique-bronze',
    imageUrl: '/assets/aistudio/IMG_2090_ecc78e02.JPG',
    fallbackArt: 'still-life-vessel',
  },
];

export const ALL_GALLERY_FRAMES: GalleryWallFrame[] = [
  ...GALLERY_WALL_FRAMES,
  ...SALON_WALL_FRAMES,
];

export const ROOM_EXHIBITS: RoomExhibitMeta[] = [
  {
    id: 'about-me',
    accession: '01',
    label: 'About Me',
    subtitle: 'Story, Portrait, Notes',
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
    subtitle: 'CV, Experience, Work',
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
  isCurrent?: boolean;
  subtitleNote?: string;
  highlights: string[];
  tools?: string[];
  /** Optional linked case study ID in WORK_CASE_STUDIES */
  caseStudyId?: string;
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
      id: 'ripeos-llc',
      period: 'July 2026 – Present',
      role: 'Operations & Lead Research Associate',
      organization: 'RIPEOS LLC',
      location: 'Remote · U.S. Civic-Tech / Political-Operations Client',
      isCurrent: true,
      subtitleNote: 'Embedded with a U.S. civic-tech / political-operations client',
      highlights: [
        'Architected USA Elections Master CRM with per-candidate dossier, live dashboard, and candidate tracking IDs.',
        'Piloting an election alert & RSS lead-ingestion workflow with Google Apps Script and Google AI Studio for AI automation.',
        'Completed electoral analysis across a 193-precinct workbook; built a Felt map and a ClickUp election calendar.',
        'Monitored and ran email outreach pipelines via automated Google Apps Script system, and tracked workflows across ClickUp, Clockify and Monday.com for 50 U.S. states.',
        'Authored SOPs, process maps and onboarding guides for departmental process documentation, workflow mapping.',
      ],
      tools: [
        'Google Apps Script',
        'Google AI Studio',
        'Felt',
        'ClickUp',
        'Clockify',
        'Monday.com',
      ],
      imageAlt: 'RIPEOS LLC Operations & Lead Research Associate',
      artifactCaption: 'RIPEOS LLC · July 2026 – Present',
    },
    {
      id: 'leansprintr-taotter',
      period: 'March – June 2026',
      role: 'Marketing & TOFU Engagements Lead',
      organization: 'Leansprintr (Taotter Corp.)',
      location: 'Wilmington, DE (Remote)',
      highlights: [
        'Owned organic acquisition and top-of-funnel engagement strategy.',
        'Built an AI social content pipeline from ideation to publishing using Claude MCP, Notion, Canva AI, Gamma, and Buffer.',
      ],
      tools: ['Claude MCP', 'Notion', 'Canva AI', 'Gamma', 'Buffer'],
      caseStudyId: 'taotter-csm-comms',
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
        'Led SG/HK/MY partner campaign execution via an 8-week plan and co-built the APAC partner ops playbook using SIPOC analysis.',
        'Owned email data governance, B2B strategy, brand tone of voice, content pillars, templates, and email analytics.',
      ],
      tools: ['SIPOC', 'APAC Campaign Playbook', 'Data Governance', 'Email Analytics'],
      caseStudyId: 'sprint-milestone',
      image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__5__047dfe9b.png',
      imageAlt: 'Sprint Milestone Ltd. Alteryx partner campaign ads and B2B AI governance content library',
      artifactCaption: 'Sprint Milestone Ltd. · Oct 2025 – Feb 2026',
    },
    {
      id: 'bris-avrohom',
      period: 'March – June 2025',
      role: 'Operations Specialist',
      organization: 'Bris Avrohom of Fair Lawn',
      location: 'New Jersey, US (Remote, contract)',
      highlights: [
        'Ran ShulCloud backend SOPs, registration workflows, and recurring reports across preschool, day camp, and community programs.',
        'Built semi-automated Google Sheets + Apps Script trackers for payments, budgeting, staffing, and event campaigns.',
      ],
      tools: ['ShulCloud', 'Google Sheets', 'Apps Script', 'HTML'],
      caseStudyId: 'bris-avrohom',
      image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__4__51b73235.png',
      imageAlt: 'Bris Avrohom of Fair Lawn Ask Fair Lawn survey post and 2025 community Facebook events',
      artifactCaption: 'Bris Avrohom of Fair Lawn · March – June 2025',
    },
    {
      id: 'meaningful-travels-greenland',
      period: 'June 2024 – Feb 2025',
      role: 'Travel & Admin Operations Assistant',
      organization: 'Meaningful Travels Greenland',
      location: 'Nuuk, Greenland (Remote, contract)',
      highlights: [
        'Supported the managing partner 1-on-1 across seasonal cruise excursion logistics and supplier coordination.',
        'Built the seasonal deployment mastersheet, Notion Company OS, General Operations Manual, and institutional funding pitch deck.',
      ],
      caseStudyId: 'meaningful-travels-greenland',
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
        'Delivered organic content calendars and Facebook/Google ad copy across 10+ local and US-based brands.',
        'Managed monthly ERR targets (4–12%) and Meta Business portfolio reporting across the client pipeline.',
      ],
      tools: ['Facebook Ads', 'Google Ads'],
      caseStudyId: 'eight-media-ph',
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
        "Co-led operations and client delivery across Taotter's concierge startup model as they raised $110k in pre-seed funding.",
        'Built repeatable operating systems to scale the concierge arm into a structured services hub.',
      ],
      caseStudyId: 'taotter-csm-comms',
      image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__6__fc22df33.png',
      imageAlt: 'Taotter Corp. Instagram content grids and landing page design showcase',
      artifactCaption: 'Taotter Corp. · June 2023 – May 2024',
    },
    {
      id: 'taotter-comms',
      period: 'Feb 2022 – May 2023',
      role: 'Communications Lead',
      organization: 'Taotter Corp.',
      location: 'Wilmington, DE (Remote, part-time contract)',
      highlights: [
        'Helped grow revenue from $700 AOV to ~$5–10K MRR via strategic ops, proposal design, and customer factory verticals.',
        'Supported startup clients across the US, UK, and MENA (PlanMySupps, SamurAI Innovations, Foodster, Rivage, Bookandine Qatar).',
      ],
      caseStudyId: 'taotter-csm-comms',
      image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__7__1ec95abe.png',
      imageAlt: 'Taotter startup client deliverables for Foodster Qatar, Rivage Qatar, Bookandine Qatar, and social campaigns',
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
      imageAlt: 'Google AI Professional Certificate (Coursera)',
    },
    {
      id: 'databricks-genai',
      title: 'Generative AI Fundamentals',
      issuer: 'Databricks',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'Databricks Generative AI Fundamentals',
    },
    {
      id: 'skillquest-genai-literacy',
      title: 'SkillQuest – Generative AI Literacy',
      issuer: 'SkillQuest',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'SkillQuest Generative AI Literacy',
    },
    {
      id: 'aigpe-lss-white-belt',
      title: 'Lean Six Sigma White Belt',
      issuer: 'AIGPE',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'AIGPE Lean Six Sigma White Belt',
    },
    {
      id: 'aigpe-lss-yellow-belt',
      title: 'Lean Six Sigma Yellow Belt',
      issuer: 'AIGPE',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'AIGPE Lean Six Sigma Yellow Belt',
    },
    {
      id: 'aigpe-ai-prompting',
      title: 'AI-Powered Prompting Specialist',
      issuer: 'AIGPE',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'AIGPE AI-Powered Prompting Specialist',
    },
    {
      id: 'hubspot-content-marketing',
      title: 'Content Marketing Certified',
      issuer: 'HubSpot',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'HubSpot Content Marketing Certified',
    },
    {
      id: 'hubspot-inbound',
      title: 'Inbound Certified',
      issuer: 'HubSpot',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'HubSpot Inbound Certified',
    },
    {
      id: 'hubspot-revops',
      title: 'Revenue Operations Certified',
      issuer: 'HubSpot',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'HubSpot Revenue Operations Certified',
    },
    {
      id: 'hubspot-email-marketing',
      title: 'Email Marketing Certified',
      issuer: 'HubSpot',
      issuerGroup: 'Professional Certifications',
      imageAlt: 'HubSpot Email Marketing Certified',
    },

    // Smartsheet University (7 courses — Feb 2026, 2 PDUs each)
    {
      id: 'smartsheet-forms',
      title: 'Collecting Information with Forms',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Smartsheet University Collecting Information with Forms',
    },
    {
      id: 'smartsheet-automating',
      title: 'Automating Your Workflows',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Smartsheet University Automating Your Workflows',
    },
    {
      id: 'smartsheet-sheets',
      title: 'Managing Your Work with Sheets',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Smartsheet University Managing Your Work with Sheets',
    },
    {
      id: 'smartsheet-dashboards',
      title: 'Communicating with Dashboards',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Smartsheet University Communicating with Dashboards',
    },
    {
      id: 'smartsheet-collaborating',
      title: 'Collaborating in Smartsheet',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Smartsheet University Collaborating in Smartsheet',
    },
    {
      id: 'smartsheet-reporting',
      title: 'Reporting on Your Work',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Smartsheet University Reporting on Your Work',
    },
    {
      id: 'smartsheet-formulas',
      title: 'Writing Formulas in Smartsheet',
      issuer: 'Smartsheet University',
      issuerGroup: 'Smartsheet University',
      dateLabel: 'Feb 2026 · 2 PDUs',
      imageAlt: 'Smartsheet University Writing Formulas in Smartsheet',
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

export interface PersonalStoryChapter {
  index: string;
  kicker: string;
  title: string;
  body: string;
  marginNote: string;
}

export interface CurrentlyFactItem {
  label: string;
  value: string;
  detail: string;
}

export const PERSONAL_STORY_DATA = {
  displayName: 'fae',
  headlineMain: 'hi, i’m fae.',
  headlineAside: '(no slide decks in here.)',
  shortBio:
    'i live in a renovated tiny home in sto. tomas, batangas—formerly my grandma’s storage unit. by day, i run remote ops and strategy across time zones; by 2am, i tinker with tiny web apps and write poetry in my notes app. most things i make start as a small way to bridge 9,000 kilometers.',
  locationLabel: 'fae · sto. tomas',
  marginNoteLabel: 'margin note ✦',
  marginNoteText:
    'yes, i genuinely love spreadsheets and sops. no, that won’t stop me from writing dramatic poems at midnight.',
  chapters: [
    {
      index: '01',
      kicker: 'home',
      title: 'grandma’s storage unit, turned tiny home',
      body: 'fresh walls, decent light, and a second life in sto. tomas, batangas. when your work lives across browser tabs and time zones, four small walls of your own keep you grounded.',
      marginNote: 'storage unit → tiny home',
    },
    {
      index: '02',
      kicker: 'writing',
      title: 'prose & poetry on one messy shelf',
      body: 'i never figured out where my prose ends and my poetry begins, so i stopped separating them. four chapbooks, late-night drafts, and honest records of grief and devotion—zero pretension.',
      marginNote: 'one shelf, zero pretension',
    },
    {
      index: '03',
      kicker: 'rituals',
      title: 'iced coffee & spontaneous staycations',
      body: 'my best thinking happens at a corner café with an iced coffee and nowhere to be. when a week gets too loud, i pack a small bag and trade my usual walls for a new view.',
      marginNote: 'iced coffee fixes 60% of problems',
    },
    {
      index: '04',
      kicker: '2am builds',
      title: 'ops by day, tiny web apps at 2am',
      body: 'daylight is for untangling workflows and keeping teams moving. midnight is for building reflection journals, countdowns, and odd little web tools that feel more like folded notes than corporate software.',
      marginNote: 'mildly feral sidequest energy',
    },
    {
      index: '05',
      kicker: 'ph ↔ fi',
      title: 'keeping two clocks in my head',
      body: 'a philippines–finland long-distance relationship turns everyday affection into timezone math—checking helsinki’s clock before saying good morning and sending handmade web keepsakes across continents.',
      marginNote: 'manila ↔ helsinki (gmt+8 / gmt+2)',
    },
  ] as PersonalStoryChapter[],
  currently: [
    {
      label: 'location',
      value: 'sto. tomas, ph',
      detail: 'grandma’s storage unit → tiny home',
    },
    {
      label: 'time zone',
      value: 'gmt+8',
      detail: 'mentally converting to helsinki 24/7',
    },
    {
      label: 'fuel',
      value: 'iced coffee',
      detail: 'non-negotiable afternoon ritual',
    },
    {
      label: 'vibe',
      value: 'ops brain · 2am tinkerer',
      detail: 'spreadsheets by day, poems by night',
    },
  ] as CurrentlyFactItem[],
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
    id: 'sprint-milestone',
    accession: 'W-01',
    title: 'APAC Partner Campaign Operations, SIPOC & Email Governance',
    client: 'Sprint Milestone Ltd.',
    year: 'Oct 2025 – Feb 2026',
    role: 'Marketing Operations Specialist',
    scope: 'SG/HK/MY partner campaigns, 8-week campaign plan, SIPOC playbook & B2B governance',
    tags: ['Systems & Ops', 'Brand & Campaigns', 'Growth & Copy'],
    image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__5__047dfe9b.png',
    imageAlt: 'Sprint Milestone Ltd. Alteryx partner campaign ads and B2B AI governance carousel library',
    context:
      'Running multi-market B2B partner campaigns across Singapore, Hong Kong, and Malaysia required structured execution timelines, documented operational flows, and reliable data governance.',
    systemExecution:
      'Defined an 8-week SG/HK/MY partner campaign plan, mapped process flow via SIPOC to co-develop the APAC partner operations playbook, and owned email data governance, B2B strategy, content pillars, brand tone, templates, and analytics.',
    impactSummary:
      'Brought clear operational governance and repeatable APAC campaign structure across partner execution, email data, organic social, and B2B content systems.',
    impactHighlights: [
      'Defined an 8-week SG/HK/MY partner campaign plan detailing timeline, scope, roles, and tasks',
      'Built a SIPOC process-flow analysis and co-developed the APAC partner campaign operations playbook',
      'Owned email campaign data governance, B2B strategy, brand tone, content pillars, and analytics',
    ],
    workflows: [
      '8-Week SG/HK/MY Partner Campaign Plan',
      'SIPOC Process Analysis → APAC Operations Playbook',
      'Email Data Governance & Performance Analytics',
    ],
    tools: ['SIPOC', 'APAC Campaign Playbook', 'Data Governance', 'Email Analytics', 'B2B Strategy'],
    artifactsGallery: [
      {
        id: 'sm-partner-campaigns',
        title: 'Alteryx Partner Ads & B2B AI Governance Content Library',
        type: 'Partner Campaigns & Content Ops',
        caption: 'APAC partner campaign creatives with Alteryx alongside the Canva library of B2B AI governance and 2026 data strategy carousels.',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__5__047dfe9b.png',
        imageAlt: 'Sprint Milestone Ltd. Alteryx partner campaign ads and Canva slide grid of B2B AI governance posts',
      },
    ],
  },
  {
    id: 'bris-avrohom',
    accession: 'W-02',
    title: 'ShulCloud Backend Operations, Apps Script Automation & Community Campaigns',
    client: 'Bris Avrohom of Fair Lawn',
    year: 'March – June 2025',
    role: 'Operations Specialist',
    scope: 'ShulCloud SOPs, Google Sheets + Apps Script automation & multi-channel community marketing',
    tags: ['Systems & Ops', 'Brand & Campaigns'],
    image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__4__51b73235.png',
    imageAlt: 'Bris Avrohom of Fair Lawn Ask Fair Lawn survey campaign and 2025 community Facebook events',
    context:
      'Coordinating registrations, staffing, budgeting, and event promotion across Alef PreSchool, Fair Lawn Jewish Day Camp, and community programs required tighter backend systems and timely marketing collateral.',
    systemExecution:
      'Managed backend operations in ShulCloud (SOPs, registration workflows, recurring reports), engineered semi-automated Google Sheets + Apps Script trackers for payments, budgeting, governance, and staffing, and produced multi-channel campaign collateral.',
    impactSummary:
      'Unified school, day camp, and community backend operations while automating administrative trackers and shipping ready-to-publish event marketing assets.',
    impactHighlights: [
      'Managed ShulCloud SOPs, registration workflows, and recurring reports across preschool, day camp, and community events',
      'Built semi-automated Google Sheets + Apps Script systems for payments, budgeting, data entry, and staffing',
      'Produced flyers, HTML landing pages, Facebook events, email sequences, and multi-channel social campaigns',
    ],
    workflows: [
      'ShulCloud Registration Workflows & Recurring Reports',
      'Google Sheets + Apps Script Admin Trackers',
      'Multi-Channel Event Collateral & HTML Pages',
    ],
    tools: ['ShulCloud', 'Google Sheets', 'Apps Script', 'HTML', 'Facebook Events', 'Email Newsletters'],
    artifactsGallery: [
      {
        id: 'ba-community-campaigns',
        title: 'Ask Fair Lawn Survey & 2025 Community Events Suite',
        type: 'Multi-Channel Event Collateral',
        caption: 'After-school program survey campaign on Instagram paired with Facebook event listings and collateral across 2025 community programs.',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__4__51b73235.png',
        imageAlt: 'Bris Avrohom of Fair Lawn Instagram survey campaign and Facebook community event listings',
      },
    ],
  },
  {
    id: 'meaningful-travels-greenland',
    accession: 'W-03',
    title: 'Seasonal Cruise Operations, Company OS & Institutional Pitch Deck',
    client: 'Meaningful Travels Greenland',
    year: 'June 2024 – Feb 2025',
    role: 'Travel & Admin Operations Assistant',
    scope: '1-on-1 managing partner ops support, seasonal cruise deployment, SOP manuals & pitch deck',
    tags: ['Founder Support', 'Systems & Ops'],
    image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__1__6bc9140f.png',
    imageAlt: 'Meaningful Travels Greenland General Operations Manual, 2025 strategy & financials deck, and community event flyers',
    context:
      'Preparing for seasonal cruise tour excursions in Greenland required tight 1-on-1 executive support for the managing partner across supplier coordination, excursion scheduling, documented procedures, and institutional funding outreach.',
    systemExecution:
      'Built the seasonal cruise deployment mastersheet, internal operational trackers, General Operations Manual, Notion Company OS, SOP workflows, and an institutional funding pitch deck submitted in Greenland.',
    impactSummary:
      'Centralized seasonal cruise excursion logistics, documentation, and partner-ready operational systems to run multi-vessel deployments smoothly from Nuuk.',
    impactHighlights: [
      'Supported the managing partner 1-on-1 across seasonal cruise excursion logistics and vendor communications',
      'Built the seasonal deployment mastersheet, General Operations Manual, Notion Company OS, and SOPs',
      'Created an institutional funding pitch deck alongside supporting web and event materials',
    ],
    workflows: [
      'Seasonal Cruise Deployment Mastersheet & Vendor Logistics',
      'General Operations Manual & Notion Company OS',
      'Institutional Funding Pitch Deck & Executive Support',
    ],
    tools: ['Notion Company OS', 'Google Sheets', 'General Operations Manual', 'SOPs & Workflows', 'Pitch Decks'],
    artifactsGallery: [
      {
        id: 'mtg-decks-flyers',
        title: 'General Operations Manual, Strategy Deck & Event Flyers',
        type: 'Manuals, Strategy & Collateral',
        caption: 'General Operations Manual slide deck, 2024–2025 strategy & projections, Cruise Operations 101 slides, and community event flyers.',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__1__6bc9140f.png',
        imageAlt: 'Meaningful Travels Greenland General Operations Manual, 2025 projections deck, and event flyers',
      },
      {
        id: 'mtg-monograph',
        title: 'Company OS, Website & Seasonal Cruise Mastersheet Collage',
        type: 'Operations & Logistics Proof',
        caption: 'Notion Company OS, 2025 seasonal cruise schedule mastersheet, org structure, website overview, and team photo.',
        image: '/assets/aistudio/for_contra__3__006f9da7.png',
        imageAlt: 'Meaningful Travels Greenland website, General Operations Manual, Company OS, and cruise schedule',
      },
    ],
  },
  {
    id: 'eight-media-ph',
    accession: 'W-04',
    title: 'Multi-Brand Organic Content, Paid Ad Copy & ERR Pipeline',
    client: 'Eight Media Online Solutions PH',
    year: 'July 2024 – Feb 2025',
    role: 'Creative Associate',
    scope: 'Organic strategy, monthly calendars, Facebook & Google ad copy across 10+ local and US brands',
    tags: ['Growth & Copy', 'Brand & Campaigns'],
    image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__2__91e4a016.png',
    imageAlt: 'Eight Media Online Solutions PH Meta Business portfolio, monthly analytics tracker, and client social creatives',
    context:
      'Delivering consistent organic performance and paid ad copy across a diverse agency portfolio of 10+ local and US-based brands demanded disciplined monthly calendars and metric-driven iteration.',
    systemExecution:
      'Collaborated with a cross-functional agency team to ship organic content, monthly social calendars, and Facebook/Google ad copy while monitoring monthly engagement rate by reach (ERR) targets.',
    impactSummary:
      'Supported multi-account social growth and paid campaigns across 10+ local and US brands while managing 4–12% monthly ERR targets.',
    impactHighlights: [
      'Delivered organic content and social strategy for 10+ local and US-based brands',
      'Wrote monthly social content calendars alongside conversion-focused Facebook & Google Ads copy',
      'Managed monthly ERR targets (4–12%) and Meta Business portfolio assets across the client pipeline',
    ],
    workflows: [
      'Monthly Multi-Brand Content Calendars',
      'Facebook Ads & Google Ads Copywriting Pipeline',
      'Meta Business Reporting & 4–12% ERR Tracking',
    ],
    tools: ['Facebook Ads', 'Google Ads', 'Meta Business Suite', 'Content Calendars', 'Copywriting'],
    artifactsGallery: [
      {
        id: 'em-portfolio-organic',
        title: 'Meta Business Portfolio, Monthly Analytics & Client Social Posts',
        type: 'Organic Social & Reporting',
        caption: 'Meta Business portfolio (11 active business assets), monthly engagement analytics tracker, and wellness client creatives.',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__2__91e4a016.png',
        imageAlt: 'Eight Media Online Solutions PH Meta Business portfolio, monthly engagement tracker, and client social posts',
      },
      {
        id: 'em-paid-ads',
        title: 'Meta Ads Library & Multi-Industry Sponsored Campaigns',
        type: 'Paid Social & Ad Copy',
        caption: 'Sponsored campaigns across food delivery promotions, car loan financing comparisons, and B2B display carousels.',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__3__25103432.png',
        imageAlt: 'Eight Media Online Solutions PH Meta Ads Library sponsored posts',
      },
      {
        id: 'em-engine',
        title: 'Client Growth Metrics & Agency Team Snapshot',
        type: 'Performance & Agency Proof',
        caption: 'Aggregate follower growth, multi-million reach & view snapshots across client accounts, and agency team photo.',
        image: '/assets/aistudio/for_contra__2__4a5bed81.png',
        imageAlt: 'Eight Media Online Solutions PH multi-brand social growth metrics and team photo',
      },
    ],
  },
  {
    id: 'taotter-csm-comms',
    accession: 'W-05',
    title: 'Concierge Startup Operations, Pre-Seed Scale & AI Social Pipeline',
    client: 'Taotter Corp. & Leansprintr',
    year: '2022 – 2026',
    role: 'Client Success Manager · Comms Lead · TOFU Marketing Lead',
    scope: 'Concierge ops, $110k pre-seed scale, US/UK/MENA client delivery & AI social automation for Leansprintr',
    tags: ['Founder Support', 'Systems & Ops', 'Growth & Copy'],
    image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__6__fc22df33.png',
    imageAlt: 'Taotter Corp. Instagram content grids and landing page showcase',
    context:
      'Spanning multiple chapters with Taotter Corp. and its spinout Leansprintr—from scaling a concierge agency into a structured pre-seed startup services hub to automating top-of-funnel organic acquisition.',
    systemExecution:
      'Co-led client delivery and operating systems across US, UK, and MENA startups (2022–2024), then returned for Leansprintr (2026) to build an autonomous AI social pipeline with Claude MCP, Notion, Canva AI, Gamma, and Buffer.',
    impactSummary:
      'Helped scale Taotter from $700 AOV to ~$5–10K MRR through $110k in pre-seed funding, and later turned Leansprintr’s organic TOFU content into an autonomous AI-assisted workflow.',
    impactHighlights: [
      'Co-led operations and client delivery across US, UK, and MENA startups as Taotter gathered $110k in pre-seed funding',
      'Supported revenue growth from $700 AOV to ~$5–10K MRR via strategic ops, proposal design, and customer factory verticals',
      'Built Leansprintr’s automated AI social workflow (ideation → creation → publishing) across Claude MCP, Notion, Canva AI, Gamma, and Buffer',
    ],
    workflows: [
      'Concierge Startup Operating Systems & Multi-Region Delivery',
      'Proposal Design & Customer Factory Verticals',
      'Claude MCP + Notion + Canva AI + Buffer TOFU Pipeline',
    ],
    tools: ['Remote Operations', 'Claude MCP', 'Notion', 'Canva AI', 'Buffer', 'Miro'],
    artifactsGallery: [
      {
        id: 'tc-brand-web',
        title: 'Taotter Brand Social Grids & Landing Page Showcase',
        type: 'Brand & Web Messaging',
        caption: 'Taotter Instagram editorial grids and the Taotter.com landing page positioning.',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__6__fc22df33.png',
        imageAlt: 'Taotter Corp. Instagram feed grids and Taotter.com landing page design',
      },
      {
        id: 'tc-mena-clients',
        title: 'MENA & Startup Client Deliverables (Foodster, Rivage & Bookandine Qatar)',
        type: 'Multi-Region Client Delivery',
        caption: 'Client deliverables spanning Foodster Qatar pitch decks, Rivage Qatar skincare education, and Bookandine Qatar social feeds.',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__7__1ec95abe.png',
        imageAlt: 'Taotter client deliverables including Foodster Qatar, Rivage Qatar, and Bookandine Qatar',
      },
      {
        id: 'tc-journey',
        title: 'Taotter & Leansprintr Team, Web Summit & Pre-Seed Proof',
        type: 'Remote Startup Scale Proof',
        caption: 'Remote team operations, Web Summit, Miro planning, and pre-seed milestone proof across Taotter & Leansprintr.',
        image: '/assets/aistudio/for_contra_561deee0.png',
        imageAlt: 'Taotter Corp. & Leansprintr team, pre-seed presentation, and remote operations collage',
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

export interface SidequestExternalLink {
  label: string;
  href: string;
  kind?: 'primary' | 'instagram' | 'secondary';
}

export interface SidequestEntry {
  id: string;
  category: Exclude<SidequestCategory, 'All'>;
  featured?: boolean;
  tag: string;
  subtitle?: string;
  title: string;
  excerpt: string;
  medium: string;
  url?: string;
  primaryLinkLabel?: string;
  secondaryLinks?: SidequestExternalLink[];
  studioFormats?: string[];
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
// 4B. CONSOLIDATED 3-CARD SIDEQUESTS DECK & NESTED PROSE/POETRY COLLECTIONS
// ---------------------------------------------------------------------------

export type SidequestDeckId = 'selah' | 'ldr' | 'prose-and-poetry';

export interface SidequestDeckCardMeta {
  id: SidequestDeckId;
  index: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  overview: string;
  actionLabel: string;
  accentBg: string;
  accentInk: string;
  borderTint: string;
}

export interface SelahActionLink {
  label: string;
  href: string;
  role: 'primary' | 'secondary';
  caption: string;
}

export interface SelahDeckDetail {
  title: string;
  kicker: string;
  overview: string;
  highlights: string[];
  facets: {
    name: string;
    role: string;
    description: string;
    url: string;
    urlLabel: string;
  }[];
  actions: SelahActionLink[];
}

export interface LdrMicrositeItem {
  id: string;
  index: string;
  title: string;
  tag: string;
  description: string;
  url: string;
  urlLabel: string;
  footnote: string;
}

export interface LdrDeckDetail {
  title: string;
  kicker: string;
  overview: string;
  corridorLabel: string;
  items: LdrMicrositeItem[];
}

export interface ProsePoetryCollection {
  id: string;
  index: string;
  title: string;
  moodLine: string;
  archiveUrl: string;
  pieces: WritingPiece[];
  publishedCount: number;
}

const COLLECTION_MOOD_LINES: Record<string, string> = {
  'writings-sixteen-and-up':
    'Early poems on constellations, sharp edges, and coming of age.',
  'writings-trouvaille':
    'Found fragments, letters, and quiet reflections gathered by chance.',
  'writings-kopfkino':
    'Late-night mental cinema, silhouettes, and vivid interior scenes.',
  'writings-skikkeboy':
    'Recent pieces on arrival, distance, reverence, and everyday devotion.',
};

export const PROSE_POETRY_COLLECTIONS: ProsePoetryCollection[] = SIDEQUEST_ENTRIES.filter(
  (entry) => entry.category === 'Writings',
).map((entry, idx) => {
  const pieces = getCollectionPieces(entry);
  const publishedCount = pieces.filter((p) => Boolean(p.stanzas?.length)).length;
  return {
    id: entry.id,
    index: String(idx + 1).padStart(2, '0'),
    title: entry.title,
    moodLine: COLLECTION_MOOD_LINES[entry.id] ?? 'Selected prose & poetry pieces.',
    archiveUrl: entry.url ?? WRITINGS_ARCHIVE_URL,
    pieces,
    publishedCount,
  };
});

export function getProsePoetryCollectionById(id: string): ProsePoetryCollection | null {
  return PROSE_POETRY_COLLECTIONS.find((c) => c.id === id) ?? null;
}

export function getProsePoetryPiece(collectionId: string, slug: string): WritingPiece | null {
  const col = getProsePoetryCollectionById(collectionId);
  if (!col) return null;
  return col.pieces.find((p) => p.slug === slug) ?? null;
}

export const SELAH_DECK_DATA: SelahDeckDetail = {
  title: 'Selah',
  kicker: 'Faith-Oriented Reflective Web Product',
  overview:
    'A personal, faith-oriented digital space built in Lovable—bringing together the Selah: Truth & Peace reflective landing experience and the companion Selah Prayer App utility in one calm, distraction-free product.',
  highlights: [
    'Quiet editorial web sanctuary designed for unhurried reading and reflection',
    'Companion lightweight prayer utility built for daily rhythm and stillness',
    'Unified calm aesthetic crafted and hosted directly on Lovable',
  ],
  facets: [
    {
      name: 'Selah: Truth & Peace',
      role: 'Landing & Reflective Space',
      description:
        'Personal, faith-oriented web experience built in Lovable as a quiet reflective space.',
      url: 'https://selah-truth-and-peace.lovable.app/',
      urlLabel: 'selah-truth-and-peace.lovable.app',
    },
    {
      name: 'Selah Prayer App',
      role: 'Companion Web Utility',
      description:
        'Companion personal web app in the Selah thread, built in Lovable as a lightweight prayer utility.',
      url: 'https://selah-prayer-app.lovable.app/',
      urlLabel: 'selah-prayer-app.lovable.app',
    },
  ],
  actions: [
    {
      label: 'Visit Selah',
      href: 'https://selah-truth-and-peace.lovable.app/',
      role: 'primary',
      caption: 'Reflective landing experience',
    },
    {
      label: 'Open App',
      href: 'https://selah-prayer-app.lovable.app/',
      role: 'secondary',
      caption: 'Lightweight prayer utility',
    },
  ],
};

export const LDR_DECK_DATA: LdrDeckDetail = {
  title: 'Long-Distance Relationship',
  kicker: 'PH ↔ FI Personal Keepsake Archive',
  corridorLabel: 'Manila ↔ Helsinki',
  overview:
    'A personal archive of small interactive web gifts, holiday cards, and birthday keepsakes built across Manila and Helsinki—each crafted as a one-off link meant to feel like opening mail from afar.',
  items: [
    {
      id: 'holiday-keepsake-microsite',
      index: '01',
      title: 'Holiday Keepsake Microsite',
      tag: 'Seasonal Keepsake',
      description:
        'Custom seasonal web keepsake built for a long-distance relationship partner in Finland.',
      url: 'https://merry-xmas-dudu-n-kids.lovable.app/',
      urlLabel: 'merry-xmas-dudu-n-kids.lovable.app',
      footnote: 'Personal build · Hosted on Lovable',
    },
    {
      id: 'birthday-keepsake-microsite',
      index: '02',
      title: 'Birthday Keepsake Microsite',
      tag: 'Birthday Gift',
      description:
        'Interactive birthday keepsake microsite from the same long-distance archive, tailored as a personal gift.',
      url: 'https://happy-birthday-dudu.lovable.app/',
      urlLabel: 'happy-birthday-dudu.lovable.app',
      footnote: 'Personal build · Hosted on Lovable',
    },
  ],
};

export const SIDEQUEST_DECK_CARDS: SidequestDeckCardMeta[] = [
  {
    id: 'selah',
    index: '01',
    shortLabel: 'selah',
    title: 'Selah',
    subtitle: 'Reflective Space & Prayer Utility',
    overview:
      'A personal faith-oriented digital product uniting the Selah: Truth & Peace reflective site and the companion Selah Prayer App into one calm, unhurried experience.',
    actionLabel: 'Open Selah',
    accentBg: '#E5DCF7',
    accentInk: '#4A337D',
    borderTint: 'rgba(74, 51, 125, 0.16)',
  },
  {
    id: 'ldr',
    index: '02',
    shortLabel: 'ldr',
    title: 'Long-Distance Relationship',
    subtitle: 'Personal Microsites & Web Keepsakes · PH ↔ FI',
    overview:
      'Personal holiday and birthday keepsake microsites crafted across distance between Manila and Helsinki—one-off links made to feel like opening mail from afar.',
    actionLabel: 'Browse LDR Builds',
    accentBg: '#F7DDD0',
    accentInk: '#8C3820',
    borderTint: 'rgba(140, 56, 32, 0.16)',
  },
  {
    id: 'prose-and-poetry',
    index: '03',
    shortLabel: 'prose & poetry',
    title: 'Prose & Poetry',
    subtitle: '4 Chapbook Collections · 58 Pieces',
    overview:
      'Four personal writing collections gathered across years—open any collection to step through individual chapbook pages directly inside this room.',
    actionLabel: 'Browse Collections',
    accentBg: '#F7F6B8',
    accentInk: '#5E5806',
    borderTint: 'rgba(94, 88, 6, 0.18)',
  },
];

// ---------------------------------------------------------------------------
// 5. CONTACT
// ---------------------------------------------------------------------------

export const CONTACT_DATA = {
  email: 'cuetofaemariam@gmail.com',
  secondaryEmail: 'faecueto@proton.me',
  location: 'Batangas, Philippines (Remote)',
  timezone: 'Philippine Time (UTC+8)',
  workingWindow: 'Experienced working US MST (9am–5pm), MENA GMT+3 (9am–5pm), and AU dayshift (9am–5pm).',
  engagementFormat: 'Open to full-time (Mon–Fri), part-time, and project-based work.',
  availability:
    'Open to full-time (Mon–Fri), part-time, and project-based remote work across operations, marketing, and content.',
  calendlyUrl: 'https://calendly.com/fayebautistac/30-min-call',
  calendlyNote:
    'Book a 30-minute introductory call to talk through your operations, marketing, or content support needs.',
  scopes: [
    'Startup & Remote Operations',
    'Marketing & Content Ops',
    'AI Workflows & Automation',
    'Fractional / Project Support',
  ],
  links: [
    {
      label: 'Framer Portfolio',
      detail: 'faye-bautista.framer.website',
      href: 'https://faye-bautista.framer.website',
    },
    {
      label: 'Calendly (30-min Call)',
      detail: 'calendly.com/fayebautistac/30-min-call',
      href: 'https://calendly.com/fayebautistac/30-min-call',
    },
    {
      label: 'Writings Archive (Notion)',
      detail: 'Prose & poetry collections',
      href: WRITINGS_ARCHIVE_URL,
    },
    {
      label: 'Primary Email',
      detail: 'cuetofaemariam@gmail.com',
      href: 'mailto:cuetofaemariam@gmail.com',
    },
    {
      label: 'Secondary Email',
      detail: 'faecueto@proton.me',
      href: 'mailto:faecueto@proton.me',
    },
  ],
};
