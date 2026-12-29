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
      body: 'a philippines–finland long-distance relationship turns everyday affection into timezone math—checking kokkola’s clock before saying good morning and sending handmade web keepsakes across continents.',
      marginNote: 'manila ↔ kokkola (gmt+8 / gmt+2)',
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
      detail: 'mentally converting to kokkola 24/7',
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
  'writings-sixteen-and-up/reverie': [
    [
      'i hear your voice,',
      'barely a whisper -',
      'it hovers over the atmosphere,',
      'filling my veins with daydreams,',
      'but then i remember',
      'how everything is transient and fleeting',
      'like the time you stayed.',
    ],
    [
      'as i stare into this vernal sunshine',
      "i can't help but think -",
      'how is it that everything',
      'is just a lilting gurgle,',
      'how is it that everything is just gravity pulling us down to our impending doom?',
    ],
    [
      'how is it that no matter what,',
      'no matter how i try to evade you',
      'and the memories i hold of you',
      'your words repeat in my mind,',
      'and trickle up my blissful state,',
      'until i can feel all the ways',
      'your absence has hurt me?',
    ],
    [
      'how is it that, even as losing you',
      'chases the sunsets away,',
      'the other half of my mind still vows',
      'to hold onto the end of the lines,',
      'to find irrefutable proof of my love',
      'as they once stayed in your eyes',
      'just to pull out the cracks',
      'that you yourself put in me?',
    ],
    [
      "the world's petulance gnarls at me -",
      'it clings with its stringy echoes',
      'and it sounds with webbed hands,',
      "yet even with the world's flaws",
      'and all this chaos and the mess,',
      'i am still hung up on you.',
    ],
    [
      'i will always be',
      'hung up on you',
      'and all of the things',
      'that the world',
      'can never pitch',
      'against us',
    ],
  ],
  'writings-sixteen-and-up/clouds': [
    [
      'his silken thoughts',
      'sometimes float',
      'like the scudding clouds -',
      'they dig their way in,',
      'deep into the brown of his flesh,',
      'into the fragments',
      'of his blackened heart -',
      'like a collision',
      'of greyscale sepia',
      'and technicolour shades,',
      'merely soothing whispers',
      'of cinnabarine tragedies.',
    ],
    ["*(what's in your head, darling?)*"],
  ],
  'writings-sixteen-and-up/soap': [
    [
      'your love is like soap',
      'little bits of me dissolve',
      'each time with your touch',
      'you use me to clean out',
      'and scrape sin from your hands',
      'rubbing thoroughly',
      'you can wrap me in shame',
      'and make bubbles with my face',
      'and watch me crumble apart',
      'after each use.',
    ],
    [
      'my love is like soap',
      'most parts of you i absorbed',
      'each time i remember i am enveloped',
      'with nothing but drought',
      'as you held water in your hands',
      "it's so contradictory",
      'sad for me, how i am to blame',
      'saw nothing else in this haze',
      'i gave you my whole heart',
      'and made you my muse',
    ],
    ['our love is like soap', "it's all but *washed away* now"],
  ],
  'writings-sixteen-and-up/waves': [
    [
      'his voice',
      'is the sultry blow',
      'of afternoon tides',
      'and starstudded sand',
      'making the waves',
      'sound as profound',
      'as those of the nightly spheres',
      'of epitome starlight.',
    ],
    [
      'his hair',
      'is the song of the wind -',
      'swaying and dancing to the smallest,',
      'sweetest rhythms of the breeze,',
      'like splayed aftermaths',
      "of winter's delicate kiss.",
    ],
    [
      'his suture lines',
      'are gossamer;',
      'there are neons and shades',
      'splattered into the night,',
      'the way the lights fall sideways',
      'spill out the sounds',
      'that make our little circus',
      'touch the ground.',
    ],
    [
      'and with silver spectres of',
      'crystalline wonders,',
      'star-filled skies and moonlit nights,',
      'his eyes make me know',
      'that heaven is real -',
      'its heaving its way now,',
      'from the cold stale air',
      "into the sun's afterglow.",
    ],
    ['*(you remind me of the seaside. so i reminisce and drown.)*'],
  ],
  'writings-sixteen-and-up/candy': [
    [
      'she is confectionery -',
      'a fraction of sweet disposition',
      'turned sourly fickle,',
      'tampered drops',
      'of euphoria and ecstasy.',
    ],
    [
      'her lips are abstractions,',
      'cosmic disarrays',
      'of roses and ashes',
      'that scream salvation -',
      'sugarcoating the way',
      'to complete and utter',
      'destruction.',
    ],
    [
      'her hair is ebony,',
      'dark as charcoal',
      'and black as night -',
      'a honeycomb for sins',
      'that sparkle and show you',
      'delicate disaster.',
    ],
    [
      'and yet',
      'there is the aftertaste –',
      'a ripple,',
      'echoing seamlessly,',
      'insatiably sweet and flowery',
      'like the charred ends',
      'of my favorite licorice candy.',
    ],
  ],
  'writings-sixteen-and-up/athena': [
    [
      'pretty little darling',
      'dear lady of the heart',
      'with skin so fair and luminant',
      'you sway me with fake innocence',
      'cherub making my soul bleed',
      'i bask in your beauty’s abundance',
      'desire is my consequence',
      'interpreting you makes me lose sense',
      'craving you makes my eyes burn',
      'enticing eclipse for this battered soul',
      'you are hubris at every turn',
      'you lay my heart to waste',
      'and you swallow me whole',
    ],
    [
      'tell me now dear aphrodite,',
      'with lips of lead and pale graphite,',
      'with your gurgling sprite,',
      "and your lover's spite -",
      'your tangerine eyes',
      'and those rose-colored lies:',
      'would you want to [maybe]',
      'watch me crumble down again?',
    ],
  ],
  'writings-skikkeboy/aurora': [
    ['*to my dear muse,*'],
    ['*there is a place.*'],
    [
      '*there is a place,*',
      '*underneath a vast sea of clouds*',
      '*enveloping the sky with a promise*',
      '*one of ephemeral mysteries and ethereal fantasies.*',
    ],
    [
      '*there is a void,*',
      '*a disarrayed mural of candy-floss shades*',
      '*dismal and puffy and iridescent -*',
      '*a brilliant canvas of pinks, lavenders and teal.*',
    ],
    [
      '*there are lights,*',
      '*scudding puffs that blanket the scene,*',
      '*wisps of feverish tones which dance about graciously, forming endless stories amidst a hazy dream.*',
    ],
    ['*i want to see it all with you [someday].*'],
  ],
  'writings-skikkeboy/beginnings': [
    [
      'as i look into',
      'the pool of his eyes,',
      'sublime feelings',
      'cover me -',
      'perhaps strange,',
      'without a doubt not rare,',
      'i sketch words in place',
      'of where his gaze meets mine.',
    ],
    [
      'somehow it all feels cathartic -',
      'such dainty flowers',
      'the feelings frolic and race',
      'against the asphalt of my skin,',
      'and a bunch of garish admiration',
      'gets stuck between my teeth -',
    ],
    [
      'mundane, he says',
      'his words seem to be',
      'but they are sunflower thoughts',
      'that sprout seeds into my soil.',
    ],
    [
      'all the while i get sunburn',
      'with all of the mundane,',
      'with all these overused intentions',
      'these moments of prose',
      'and romanticized afflictions,',
      'all these beautiful phrases and sentences',
      'just waiting to be written in pages',
      'just waiting to begin.',
    ],
  ],
  'writings-trouvaille/two-letters-twice-folded': [
    ['I was never really the type to go, more so just one gal who did not yearn for elsewhere.'],
    [
      'Not the type who fantasized about fleeing a small town or slipping out of a sleepy city in the dead of night. No wanderlust narrative here, no starry-eyed gaze toward neon signs or cobblestone alleys in a place where no one knows your name.',
    ],
    [
      'My kind of leaving has always been internal. A foot half out the door, an eye already scanning exits even before the invitation to stay is handed. The fruit is always too clumsily beautiful to ignore, and I’ve never been one to resist the bite. Departure, to me, is a long-held breath at the back of the throat. A muscle memory. A habit disguised as temperament. The slow evacuation of self before anyone notices the echo.',
    ],
    [
      'Some part of me was always already gone before my shoes met the floor. Raised like a perfectly perched caricature. A rather still, sweet, silent persona. I learned the art of vanishing while appearing present. A girl trained in quiet departures, all velvet and veiled exits.',
    ],
    ['My leaving never needed a plane ticket.'],
    [
      'I used to say my first real fracture was that time I slipped away from Manila without anyone from home knowing. Days undocumented. Silence measured in hours.',
    ],
    [
      'But that’s a lie I retell for structure. The truth is quieter. More like blood caving into the hearth.',
    ],
    [
      'My first real leaving was at the airport with a few pieces of luggage. Half clothes, half apologies, zipped in too fast. It was a love that sprouted and decayed within one sick summer. A boy who came in with the gentleness of spring and left with the abruptness of hazy storms.',
    ],
    ['And I went with him. Part of me did.'],
    [
      "He didn’t arrive all at once. No sparks, no sweeping violins. Just a steady kind of presence that slipped through screens and into my atmosphere before I even thought to brace for it. I was still tending to February's sentimental, soft around the edges ways. Then March staggered in, all elbows and breath, and there he was.",
    ],
    [
      'Not dramatic. Not obvious. Just there, folding himself into the seams of my days without ceremony.',
    ],
    [
      'He made me laugh. That was the ambush. Not the flirtation, not the way he worded things, but the ease of it he brought out in me. How the humor landed in that exact place where my ribs hadn’t moved in weeks. He didn’t flinch when I got intense. Didn’t shrink from the pauses. Just sat inside the quiet like it was a cathedral. Like silence was a language he already knew how to speak.',
    ],
    [
      'He showed up in a season that wasn’t supposed to bloom. Yet the end of March slunk in and scattered him across my periphery. Not someone I “clocked.” More like someone who kept showing up until I stopped asking why.',
    ],
    [
      'He wasn’t loud in the beginning. No grand entrance. More like static that somehow became a station I couldn’t stop tuning into. By April, he was a rhythm. Evening laughter, the kind that got me in trouble for being far too loud someone else could not sleep. Messages that slid in like punctuation to days that had otherwise forgotten how to end.',
    ],
    ['I didn’t fall in love. I just didn’t stop falling. And I knew. Even then.'],
    ['That this was a beginning shaped like an ending.'],
    [
      'We slipped into something we didn’t name by exaltations but an agreement to trust. Until he said it twice to me I had laughed at his first admission. I laughed because what else do you do when someone just hands you something so tender you’re afraid to touch it wrong?',
    ],
    ['And I laughed. But I was scared too.'],
    [
      'He was older, steadier, knew what he wanted. And I was... transitioning. A blur of old dreams and new wounds. I didn’t know how to hold something without squeezing the life out of it. But for some reason I wanted to try. Maybe compulsion driven by the wrong reasons, maybe a bit of spite for being at the receiving end of a rather long unpassionate, resounding previous connection.',
    ],
    [
      'April turned into May and somehow it became official. No fanfare. Just a quiet agreement. A sort of soft claiming. I liked how light it all felt. Like a room with open windows. He didn’t try to impress me, at least not in that real trying a little too hard way that happens when you’re into the impressions of things more than their cores.',
    ],
    [
      'He just showed up. Every day. With jokes, with music, with little observations about my voice and my typos and how I always added unnecessary stresses to my small life in the bubble of campus. He noticed things like that. Made me feel like a person he admired, without judgment but quiet curiosity.',
    ],
    [
      'By June, we were soft in love. No declarations, no fanfare. Just warmth folded into daily life. His tenderness didn’t beg for attention. It stood there like an open door. Steady. And I was scared of how easy it was to walk through it.',
    ],
    [
      'Which is why everything collapsed the moment cancer stole him a few months right after. Stage four. No preambles, just rupture.',
    ],
    [
      'I still have his bag. Leather, black, and just too heavy for what it holds. Grief you can sling over a shoulder. Grief with buckles and weight. Grief pretending to be useful. It sits in the corner of my bed, among other gifts from other people.',
    ],
    [
      'Now I hold summers like a contradiction. Something once warm, now searing. A season that tastes like betrayal if I let it linger too long. Two years in, and I have had more heartache than that one summer. Touched and loved limbs of someone else like a lifeboat, had another wait for me at the start of a new line. I wonder if this is also a form of betrayal, how different loves and different stories have since stacked up in the after.',
    ],
    [
      'Everyone thinks departure looks like movement. Airports. Tickets. Suitcases dragged across tiles. But the real departure is what clings.',
    ],
    [
      'The air after a door slams. The way your name sounds too loud in an empty kitchen. The mug left out for someone who isn’t coming back. The silence that keeps showing up, dressed in his hoodie.',
    ],
    [
      'I’m 24 now. Chronologically. But time doesn’t mark me. Grief does. My father. My boy. The friends I hold like whispers in my chest. The people I held dear who wake parts of me I thought were gone. The ones who left without so much as a backwards glance. The weight of being the eldest daughter, folding myself again and again into the versions that others need. Too many names packed in tight. Too many ghosts nesting in my ribcage.',
    ],
    [
      'People think departure looks like movement. Planes taking off, goodbyes shouted over rushing crowds.',
    ],
    ['But departure is what lingers.'],
    ['The echo in an empty room.'],
    ['The slow, stubborn stillness that fills the corners.'],
    [
      'The cracked mug left on the counter, waiting for someone who won’t come back. The worn leather bag by the door, gathering dust like forgotten promises.',
    ],
    ['The hollow in your morning routine, where something someone used to fit.'],
    ['The silence that speaks in the language of absence.'],
    ['And me. I’m still her. The girl who never ran but still left.'],
    ['Who stayed too long and never quite long enough.'],
    ['Who folds grief like laundry, folding memories until they wear thin.'],
    ['Who wears heartbreak like a second skin, tight and familiar.'],
    ['Who whispers soft syllables to ghosts no one else can hear.'],
    ['Who laughs at the ceiling in empty rooms just to feel something real.'],
    ['I’m still here. Still writing. Still split. Still carrying. Still folding.'],
    ['Maybe that’s enough. For now.'],
  ],
  'writings-trouvaille/salt-the-earth-and-start-again': [
    [
      'for the ones without an understanding of grief and troubles it entails - they tend to ask questions like',
    ],
    ['“what does death mean to you?”'],
    ['i. it is an unbecoming of feeling'],
    [
      'i say death is the unbecoming of feelings, only for the simple fact that i feel everything, when i say i feel everything in my soul: i mean my body is a clockwork of feelings. even the ceiling trickles down my sadness, and all the light seeps through my hands the more i grab and grasp for things to stay.',
    ],
    [
      'when i say i feel everything at once, the conservative answer is that each time i laugh my ribcage crackles; each time i smile my teeth grind and battle. my body quivers under the ache of my limbs, my joints sound at the faintest rattle. when i say i feel everything at once, the rational answer is that my body is a terrain known of weary bones.',
    ],
    ['so to this i say death is an unbecoming of feeling.'],
    ['ii. it is the great untethered quality of (human) nature'],
    [
      'i think death is finally being free from the realities of nature, one that transforms sharp minds to poverty-stricken temporal lobes and malformed thoughts. it’s when all these cyclical canonical consciousness nonsense finally registers and somehow clicks.',
    ],
    [
      'it’s the feeling of freedom, the suddenly not-working adrenaline and tendencies to fight, the wanting to sleep despite not feeling things, the disconnectedness from thoughts once presumed to be part of purpose, of meaning and resolve.',
    ],
    ['iii. it is the fallacy of value and autonomy'],
    [
      'value crumbles beneath the weight of life, same with autonomy and how it collapses into the void of despair and depression all good poets seem to have innately inherited.',
    ],
    [
      'i once believed in the sovereignty of the self, that all this time we humans experience life through different circuitry but essentially discover and map out the same threads to sew. so for me death is what whispers to us that belief is borrowed air, and the worth we stitch to our lives unravel as fast as we build them up.',
    ],
    [
      'so to the question “what does death mean?”',
      'is it a grand unbecoming of all that we are?',
      'is it nature’s uncaring shrug, its final release?',
      'is it the fallacy of control we never truly held?',
      'or is it all of these—all but a riddle, fool’s gold, a thing we presume to know the answer to?',
    ],
    [
      'my version of death was the simple realization',
      'that if every lifetime closed like a fist around us,',
      'i’d still speak the temperature of truth that burns me so:',
      'my dear love was never yours to claim, dearest.',
      'and shamelessly, he’s the herringbone.',
      'his eyes call my name the way salt calls the sea,',
      'with a belonging you never touched,',
      'and never will.',
    ],
  ],
  'writings-trouvaille/medicine': [
    [
      'even before your cancer came',
      'we have been at ends with the odds,',
      'my love for you wasn’t just',
      'the plethora of warmest feelings',
      'but to me a newfound religion',
      'that rattles down to my bones',
      'as i have not felt true happiness',
      'in a long while until i found you',
      'someone i did not need to endure',
      'but suddenly just belong to',
    ],
    [
      'and i, i will always remember',
      'even after you’ve gone for a time',
      'the way our hands would intertwine',
      'each touch so feverishly divine',
      'your porcelain skin',
      'your pomegranate flesh,',
      'nectar swept out your irises',
      'each time i looked into your eyes',
    ],
    [
      'ever since you i found and realized',
      'love is not just this simple stretch',
      'of damned chemical fervor',
      'i never really felt love like this',
      'sacrificial and oh so almost selfless',
      'but just selfish enough to be kept near',
      'selfish enough to want to endure',
      'despite the warnings flashing red',
    ],
    [
      'the fever dream of summer',
      'has never really reached my veins',
      'but it was starting to grow on me',
      'the way sunshine hits your face',
      'as i wake and see a future',
      'to finally look forward to',
    ],
    [
      'but hell your cancer came at you',
      'sick as poison, it ravaged your blood',
      'and once again i have been undone',
      'by the hands of dear autumn',
      'writhing from inside me,',
      'nipping at my fingers',
      'and eating up what is left of my heart.',
    ],
    [
      '(they tried to build a world for a month. it was divine. a fever dream, before catastrophe struck.)',
    ],
  ],
  'writings-trouvaille/summertime-sadness': [
    [
      'i remember the taste of burnt april',
      'cube sucrose pulled from deep pockets',
      'paradise a bit sweeter than pre-supposed',
      'swallowed me whole, the flimsy dances',
      'bouncy eyes and words that somersault',
      'your fast pursuit was an omen, honeydew',
      'a premonition of what’s in my purview',
    ],
    [
      'i remember breathing watermelon',
      'the days you stilled in my conversations',
      'the nights you trifled with my notions',
      'gave chaste memory for everywhere i go',
    ],
    [
      'i remember the peachy ingrained flavor',
      'from hopskotch kisses that trailed my neck',
      'and gentle proceedings that permeated fervor',
      'the strange rage of june to august heat',
      'more hamstring sadness i can never outsmart',
    ],
    [
      'these days my vernacular is sugar',
      'sugary prose plus unsocial batteries',
      'i dreamt up your malibu beach waves',
      'and provincial delight packed in sleeves',
      'then i get punched with all that will never be',
      'your tragic youth and chemical afflictions',
      'extract me from myself once more',
    ],
  ],
  'writings-trouvaille/reflexivity': [
    [
      'nights when i was seated miles away',
      'still in dear doha (asia) but away from myself',
      'we arrive in the middle of margaritaville',
      'and the lights they dizzy me up',
      'up and my dried plume sun small hands',
      'hands hopeful for things that never lasted',
      'remember spilling guts twice',
      'twice on the kind arms of a stranger',
      'while thinking up the myriads of ways',
      'i ought to consume you',
      'before the inevitable.',
    ],
    [
      'i still smell the distinct redness',
      'poking from under my eyes, caving',
      'in there moonshine follows my dreamscape',
      'paperthin boy, who lived in his rocketship bed',
      'his bedside manner quickly receding',
      'i live in it now, atop the hereafter -',
      'drive past your parks and streets',
      'places you loitered (not really)',
      'sunlight pangs my eyes full in this new chapter',
      'we never held hands here (really)',
    ],
    [
      'melancholy, the midday i relive',
      'your handsome hand lingering',
      'on the right side of my skull',
      'nevermind that the mind is',
      'hard-wired to remember',
      'even the unremembering -',
      'your caress, a feeling i can still suppose',
      'not forgetting it, i decompose',
      'hamstring echoes of butterfly feeling',
      'injuries and their moot extensions',
    ],
    [
      'love is beckoned easy for the easygoing',
      'death did part us midweek wednesday',
      'five days in before the merry-new-laughter',
      'and the people, how they tell of you',
      'my chatterman, i say in tongues',
      'in their fridge-light stories you escapade',
      'i close my eyes, and it all eclipses',
      'your lopsided grin in my grandma’s kitchen',
    ],
    [
      'they riddled you well with it, didn’t they?',
      'blood poison and its ill-informed existence',
      'malignant disease and its consistencies',
      'love shatters me to a thousand degrees',
    ],
    [
      'these days moral aptitude',
      'is a resonancy i do not get',
      'i live under the mercies of lives',
      'you could not live',
    ],
  ],
  'writings-trouvaille/mirrors': [
    [
      'one told me of care while',
      'caressing white-ashen caricatures',
      'these convoluted afflictions maim me so',
      'kiss hands while still consumed in',
      'shoestring sadness that scrambles to stay',
      'i dive into the isolation of wanting to be',
      'known',
    ],
    [
      'how strange, the ways i feel it all',
      'your apparition surrounding me',
      'in salted echoes across my home',
      'the way you still instill devotion',
      'in the dreamscapes i weave',
      'your fiction i am desperate to cleave',
    ],
    [
      'dear lover, let me come undone',
      'from starry-eyed escapades',
      'you once dreamt up that we do',
      'how could you ever be fine if i try',
      'to find soothe in this rendezvous',
    ],
    [
      'what dear pain it is to think this way',
      'of your devout faith in me and yet',
      'your static sings hums that mimic',
      'the dear mimicry of love we paid',
      'to afford in the odds of our souls',
      'your mercy beckons a kind of ache',
      'this small spoilt creature craves to flake',
    ],
    [
      'i wash my hands of high towers',
      'with new-age chords now stringing',
      'same way ones held me like water',
      'clipped tongues, a weakened spirit',
      'a dire kiss, cyclical regeneration',
      'extricate the self from being reborn',
    ],
    [
      'i condense all my achilles heels',
      'constrict and compress my dues',
      'both concave and convex views',
      'to find space for one anew',
    ],
  ],
  'writings-trouvaille/faux-pas': [
    [
      'all i am is straightforward faux widower',
      'walking ache of things',
      'i struggle to remember',
      'their convex eyes mesh with my body',
      'build concave under my ribs',
      'lust, a dull mass of fleeting affections',
      'waving itself against my skin.',
    ],
    [
      'creation of absolution from dried ruins',
      'the way i speak in flattery',
      'careful not to impede on',
      'the long-standing affection',
      'that stains my memories',
      'each time i wake',
    ],
    [
      'i love oh so sickly',
      'it tickles the bones funny',
      'but still i tear limbs apart',
      'for plain amusement',
      'impede on the searing stains',
      'that strain the eyes and spirit',
      'open legs, open wounds',
      'let the stains burn through',
    ],
    [
      'a synagogue of voices',
      'singing dreary praise',
      'to justify the damage',
      'to sanctify the wanting',
    ],
    [
      'memories i hold dear, i dissolve in its heels',
      'the way you say my name like a prayer',
      'consumed in each fleeting kiss i reprise',
      'in the arms of some dear other i pursue',
      'my body a thin thread about to break',
      'under the weight of repetition',
    ],
    [
      'the way i pierce these taciturn cages',
      'rustling aside to something entirely apart',
      'from the visions of me you once consumed',
      'some way to consummate love with regret',
      'new personality, miserable to flavor peachy',
    ],
    [
      'healing is a chokehold',
      'scheduled for overuse',
      'i walk and spout contradictions',
      'mosaics of formative moments',
      'trying to undress the wounds',
      'not ready to be treated',
      'trauma-bundled traumas',
      'all the same',
    ],
  ],
  'writings-trouvaille/cinema': [
    [
      "perspective's all there is to unmask",
      "how you were the old fisherman's bait",
      'for a doomed decade of my musings',
      'soft, the burn marks on where',
      'your skin used to land on mine',
    ],
    [
      'i think of you and of the way',
      'your eyes never really learned',
      'to push sobering thoughts aside',
      'in alcohol-festered situations',
    ],
    [
      'retrograde and its eclipse',
      'i wallow in proverbial petulance',
      'wince in my cheap sunbathed words',
      'that echo out my tunes of grief',
      'cross-eyed faith and faltering shoulders',
      "raging at love for what wasn't mine",
      "waning moon's grievous light",
      'i cast it all aside just for slivers',
      'shadows of your sunshade smile',
    ],
    [
      "it's perplexing to me sometimes",
      'how parasitical it is to think more of you',
      'on days when people need more than',
      'your memories to see through me',
      'dear hubris, the ways love soldiers on',
      'despite the fullness of the wake',
      'fisheye lens and parachutes',
    ],
    [
      'my teeth, hurt with full sobriety',
      'my skin, all pedantic and persuasive',
      'my pulse, all arrhythmia and insolence',
      'my body, ravenous cage for venomous grief',
      'my bones, crackling spite and rattling aside',
      'the prowess of ill-omened youth',
      "it's just dear cinema, mon amour",
    ],
  ],
  'writings-trouvaille/kaleidoscope': [
    [
      'these days of summertime',
      'days that extract me from my mind',
      'my honey you ought to know',
      'i crush with the fallout more',
      'than the fall when it comes',
      'to prancing preening grief',
      'that pulls me apart from my mind',
    ],
    [
      'you ought to know how i',
      'condition myself to unlearn you',
      'unlearn you and all that i can recall',
      'this suspended suburbian happiness',
      'these hollowed out fringed feelings',
      'of us that i carry so callously',
    ],
    [
      'you, the dear bone rush',
      'tomato flush to my cheeks',
      'you are the thousand-pound',
      'weightlessness in my veins',
      'even in sunburn days',
      'you cover my daydreams',
      'a pedestal even i cannot reach',
    ],
    [
      'there was no divine grace',
      'helicopter crash type of love',
      'that the world offered us',
      'and yet the psychedelics of love',
      'really just means that i wear you',
      'wear out your relentless love',
      'perpetually drown over you',
      'trip over my sentences in your tinges & tones',
      'in kaleidoscopic lens,spectral visions of you',
    ],
    ['thankful, grateful for you. (i found someone new)'],
  ],
  'writings-trouvaille/waning': [
    [
      'losing sense of self',
      'to me, is almost half instinct',
      'shadows i slip into without trying',
      'selfishly withering away',
      'in self-absorbed grief',
    ],
    [
      'self-hating is the default',
      'even before you came but',
      'losing you and those',
      'half-sketched half-laid out',
      'futures removed the last few',
      'traces of good instinct',
      'my mind was holding unto',
    ],
    [
      'chewing through fiber',
      'he said it once and i',
      'i know it like gut punch',
      'salt to the wound',
      'raw relentless drag',
      'slow burn you cannot',
      'swallow down to escape',
    ],
    [
      'hellscape, full of claws',
      'clawing back at you reaching',
      'reaching, reshuffling memory',
      'regurgitating words that',
      'used to mean something',
      'but in a certain sense',
      'they always scream you',
      'and how things never seem to stick',
    ],
    [
      'grief, the thing that gets me open wound',
      'always seen but never seen coming',
      'echoes of ache with every breath',
      'close-eyed breathlessnes',
      'then relief haunting',
      'haunts me to bits, how he fades',
      'to dear memory i wear on my face',
      'something i thought i wanted close',
      'wear around my neck like my own',
      'now an echo i cannot spit out',
      'bitter taste caught in tightrope tongue',
      'constricting the air down to the throat',
    ],
    [
      'these days searching for love',
      'feels like hollowed out versions of safety and peace',
      'voided stares avoiding wuestions',
      'slow-burn type of nausea',
      'not sudden shock just churning guts',
      'a twisting that you cannot shake',
      'ending just so, just sometime soon',
    ],
    [
      'there are times i wrote with clarity',
      'that even you craved to take to the grave',
      'but there are more moments of wanting',
      'make me want grief even in this waning',
      'even in this warning.',
    ],
  ],
  'writings-trouvaille/zeitgeist': [
    [
      'touch i acquiesce, only tolerable at scale',
      'except when headfirst into our love i traipse',
      'visions of you do reign supreme sometimes',
      'but only in the midday dreams i never have',
    ],
    [
      "i hear the heart's murmurs more loudly now",
      'maybe its the medicine, or dear ego talking',
      'i anchor the membranes to remember',
      'curvature of your jaw i never got to outline',
    ],
    [
      'shoe-string living half-dead in mercurial march',
      'insomnia is the only luxury i afford these days',
      'absence of you consumes the ways i breathe',
      'any more and i would rather run and unfeel',
    ],
    [
      'mirror-hollow, fragmentational experience',
      'i have turned trauma tourist to my own grief',
      'can feel it all, the ways love untangles me',
      'and how my downpour feelings croon for it still',
    ],
    [
      "it's expected throes of vengeance and spite",
      'when i bid adieu to small suburban happiness',
      'when i strive to rearrange lovesick existence',
      'and crumple records of it to oblivion instead',
    ],
    [
      'my state of lacuna, depression deep in bone',
      "honey, your love's so gutteral it wounds me",
      'my heart-sponge, all wickedness and cries',
      'i believed in love colloquial, one to never leave',
    ],
    [
      'high-wired limericks somersault on tongues',
      'i was hex codes in your skin, it was unreal',
      'double-edged, the way i always remember',
      'nimble hands on my hair, tug and its pull',
    ],
    [
      'zeitgeist, seasonal love to my hereafter',
      'you rustled my poetry with chiasmic rhymes',
      "the way you moved me, 'twas so methodical",
      'butterfly feelings, now but faint and so surreal',
    ],
  ],
  'writings-trouvaille/sandbox': [
    ['we are the sandbox children'],
    [
      'sour, prickly salt of the earth hands sacrificial preferences in love await us',
    ],
    [
      'you kiss me, walking skeleton boy and i fall a thousand miles into oblivion and it’s sour, almost prickly the hereafter',
    ],
    ['for holding you is like holding water'],
    ['paper-thin type of sanctuary'],
    ['how i stick to my love as it turns blue'],
    [
      'your bones threaten to crack under the hues and i quickly expel all that i consume',
    ],
    [
      'your hands, clammy and cold yet',
      'all of you is the only thing i can ever aspire or want to touch',
    ],
    [
      'i bag prescriptions of undue influence every time i look at your angel face',
    ],
    [
      'my knuckles combine while i depart',
      'running for dear life with the hospital beds as there becomes only healthiness and the line in between skin',
    ],
    [
      'dear human skin, porcelain doll skin',
      'each time you exhaled i lingered',
      'each time you inhaled, i whimpered',
    ],
    ['sandbox, this is me and you forever forlorn.'],
  ],
  'writings-trouvaille/memoriam': [
    [
      'to my dearest,',
      "i haven't wanted to miss you, love",
      "and it's sad to miss you all the time",
      'anyway -',
    ],
    [
      'with each and every thought',
      'that comes creeping into',
      'my tattered mind these days',
      'all i can say is this:',
      'you will be one of the',
      'passing thoughts embedded after',
      "i tell my life's stories.",
    ],
    [
      'the et cetera hounding',
      'the lacuna resounding',
      'the cliche surrounding',
      'the damp pen clicking',
    ],
    [
      'and i will always think of it now,',
      'of that inconceivable fact',
      'that there is an us that never was,',
      'that you will haunt me for eternity.',
    ],
    [
      "it's shaping up to be you,",
      'this fleeting feeling of nostalgia',
      'that i can never escape.',
    ],
    [
      'these days the time between',
      'falling sleep and waking up',
      'is my only moment of function.',
      'the rest of the other times are',
      'just the saddest.',
    ],
    [
      'because with each and every time,',
      'with each gap between',
      'forgetting and not forgetting,',
      'i *d i s i n t e g r a t e.*',
    ],
  ],
  'writings-trouvaille/ceiling-thoughts': [
    ['dearest,'],
    [
      'there is prose and there is poetry, and there are different ways that we say ceiling thoughts, but looking back now, it mostly just means that i cared for you deeply.',
    ],
    ['i. “i remember you fondly”'],
    [
      'i dare say most times that when i think of the things that made me think the world of you, i still need words to make sense of that experience. and in that regard i simply say to myself that “i remember you fondly”.',
    ],
    [
      'out of all the things out there in the wide wide world, out of all the sort-of wrong timings and in-betweens and happenstance that pervades our shrill democracy and unfettered existence, i can still appreciate how deeply i felt back then.',
    ],
    [
      'you were hubris, the feeling in my bones that turned ordinary moments into something larger than life. calmer waters came later, as they had to, to balance the fierceness of that time—the welcome humidity that sticks to my face, the rush of my limbs moving forward again, and the quiet ache in my eyes when i look back on us, as if time never stopped to take you away from me.',
    ],
    [
      'i say to myself that i am a poet, i am a writer, i am someone who dances around with a knack for certain words and makes complete unabashed problematizing with their order. and back then, words only made sense when i wrote them to describe you, us, and what the world never bid us to have for longer than intended.',
    ],
    [
      'the shape of you i try to honor is through seasonal good graces with the people you loved, making sure some form of my presence is felt, muted in tones and tinges. your loved ones, for example—each conversation is almost an ode, a gentle way of keeping track of what you liked, what you could have become, all the small stories that capture every bit about you in different respects. and all those combined form the pieces of you that i will always carry kindly. so to me, it just seems fitting when i say it to myself that i just “remember you fondly”.',
    ],
    ['ii. “you are beyond words”'],
    [
      'even years from now you will always be beyond words, and to me that has to mean something.',
    ],
    [
      'i have never been much of a fan of ill-fated words and the ways our dearest poets use their pretty shimmerings to conflate feelings with values. and yet i say this to be the most fundamental truth i want to acknowledge in its wake. words are power yet you are beyond it. you are beyond words and yet i write a bunch of it just to find something that would suffice.',
    ],
    [
      'some days i still eat my feelings through ice cream pints in almost midnight darkness and unfinished journaling expanded into magazine-twinkled cardboards, remembering that time amidst the noisiness of the world. some days, gentle nostalgia seems to be the thing i can grasp so tangibly, every so often.',
    ],
    ['iii. “you were a spark”'],
    [
      'simply stated, looking back still feels like a small, warm rush—remembering how i thought you were adorable in every sense and wished to see the world with you.',
    ],
    [
      'and you just have to know, dearest, that for a long time it spilled over, all of it, like clockwork. almost on autopilot i logged down to write and the words spilled immediately, spontaneously. that maybe i am way in over my head with all the things i try my best to do, and yet still find the will and time to appreciate how much you shaped the way i write. that these submissions and these words on the page are here just to honor the myriad of ways that i cared for you, that i missed you, and how meaningful that chapter of my life was.',
    ],
    [
      'that maybe i could take on the world with my nimble ways of twisting words, and part of my story will always be having loved someone kindly when it mattered. i grew from knowing you, even as life carried me forward to where i truly belong now. you were a bright light in a hard season, and even as the years pass since you left, i still appreciate that truth.',
    ],
    ['iv. “i’m glad i knew you”'],
    [
      'because sometimes i can be a poet, a writer, and still the simplest way i can ever think to say that you will always have a quiet, respected place in my past is this: i’m glad i loved you, and i’m glad i knew you.',
    ],
    [
      'i catch pieces of you in passing these days through watermelon flavored smoke and sea-green shallow commercialized waters (your favorite color). i can almost imagine your eyes turning from hazel to teal in dreams, and how grateful i am for the time we had, and for having been part of your life.',
    ],
    [
      'and with all the time that has passed, i realized that grief doesn’t erase the good—it just settles, makes room for a fuller life, and lets you remember someone without living in the past. that sometimes i am still awake at 4:38 in the morning, wishing you had gotten more time on this earth, simply glad that i got to say those words to you while we had the chance.',
    ],
    ['fondly,', 'fae'],
  ],
  'writings-kopfkino/subset': [
    [
      'there is a subset of feeling',
      'that makes it feel like i cannot be',
      'more than the sum of my parts',
    ],
    [
      'i am rather an imperfect whole',
      'full of many perfect holes',
      'taking your parts for the taking',
      'parts convex and concave',
      'that bunch up and cave in',
    ],
    [
      'complex caricature of sums',
      'sums up the way i feel at times',
      'times not so fulfilling, more trifling',
      'trifling with notions of what feelings',
      'i should not confuse with my feelings',
    ],
    ['there it is, the subset of feeling'],
  ],
  'writings-skikkeboy/tangi': [
    [
      'the clock says it’s late and',
      'you’re somewhere where the day is thin',
      'but for me the night keeps',
      'feathering into the next hour',
    ],
    [
      'the fan here hums low',
      'fairy lights give me little shocks',
      'because i forgot to tape',
      'the one wire on the broken part',
      'my tattoo film itches still',
      'and the wind is howling',
      'already promising rain',
    ],
    [
      'i am lying here thinking of you',
      'like a radio that never quite goes off',
      'always on low, always',
      'humming in the background',
      'sometimes you speak',
      'and the whole room',
      'rearranges itself to listen',
    ],
    [
      'i remember the first time',
      'you said something that',
      'landed on me like a real thing',
      'you called me tangí',
      'small, strange two syllables',
      'clipped from my language',
      'and you said it with your',
      'mouth half-open as if',
      'you’d been saying it for years,',
      'sort of arguing with fate.',
      'you didn’t study the syllables',
      'used them like someone',
      'who’d seen a picture once',
      'and recognized the face',
    ],
    [
      'the reality, always, is weather.',
      'your snow, my storms,',
      'opposite seasons reading',
      'like the same sentence pressed differently.',
      'deer outside your window,',
      'breath fogging the glass,',
      'the pale blue of a hard winter.',
      'rain hitting my corrugated roof like fingers,',
      'my niece laughing at something',
      'impossible in the typhoon wind.',
    ],
    [
      'i have been collecting you',
      'the way the body collects scars,',
      'without deciding to,',
      'without being asked.',
    ],
    [
      'you work with your hands,',
      'lay floors, turn garages into rooms that breathe.',
      'you confess fear the way you build,',
      'load-bearing, without theatrics.',
      '"don\'t do such things,"',
      'when i said i was smiling too much.',
      '"don\'t start making me think',
      'of what happens if i leave."',
      '“after every high there\'s a low”,',
      'said like a theory you keep',
      'testing against your own survival.',
    ],
    [
      'i said you were worth the time so far',
      'and your head almost dissolved once',
      'you typed "what do you mean?"',
      'and i realised you were standing',
      'on a ledge i\'d set down by accident,',
      'an honest edge',
      'where the risk is only in the naming.',
      'the time didn\'t feel like a rehearsal.',
      'that\'s what i meant.',
    ],
    [
      'somewhere a sauna blossoms steam into the dark.',
      'whitefish roe from your father\'s hands,',
      'you telling me the smell of the catch,',
      'a way to be intimate without touching.',
      'i know you melt when touched slow, like a private weather system.',
      'i know i shake, and that you said you knew.',
      'i know rough sex and peace are not opposites',
      'if the home holds both.',
    ],
    [
      'the ridiculous lovely clutter of it:',
      'balloons, odd videos, your face smudged soft into a screenshot,',
      'my fairy lights sparking in a different hemisphere.',
      '"then bite and rip my hair," out of nowhere to stop my then ugly-crying,',
      'and i laughed until the crying stopped.',
      'no, i texted back. your hair is too pretty for that.',
    ],
    [
      'i may have wrapped your hat already too.',
      'boxed it, taped it, set it in this room,',
      'like a promise made to an address.',
      'gifts must be delivered.',
      'this is my reason, the most honest excuse i own.',
    ],
    [
      'we have both been through',
      'the kind of loss that reconfigures the hand you hold onto.',
      'betrayals where trust was currency spent carelessly.',
      'grief that leaves someone still alive, an eerie thing to carry.',
      'we compared scars without measuring them.',
      'they cannot be compared, only claimed, like property.',
      'do not hide. be direct. tell what you need.',
      'trust going up like a wall of small bricks',
      'between two people who have',
      'both watched walls come down.',
    ],
    [
      'i like the person i am when i talk to you.',
      'softer somewhere, less afraid',
      'to tape up a ridiculous gift early,',
      'to plan hotels like a form of hoping.',
      'you have woken a weather in me',
      'that knows both loss and wanting by their first names.',
      'not a cathedral. only rooms.',
      'honest, messy, practical, warm.',
    ],
    [
      'and tonight the rain patters the roof like tentative applause,',
      'the phone is warm in my palm,',
      'and somewhere in that cold',
      'you are probably doing something ordinary,',
      'something with your hands, unbothered,',
      'not knowing that i am here writing you',
      'into the only language i currently have for this,',
      'which is not yet a word.',
      'only a weather. only a wait.',
    ],
  ],
  'writings-skikkeboy/good-friday': [
    [
      'you told me today that',
      'exactly eleven years ago,',
      'good friday put you into a tree.',
      'not metaphor, but impact.',
    ],
    [
      'your pelvis found itself splitting its logic,',
      'your body keeping record of a motocross accident',
      'of everything it was forced to learn,',
      'and already jesus asked you to be',
      'but you said not this time, not yet',
      'for the children you had not yet held.',
    ],
    [
      'you were newly married then,',
      'already inside a life that had',
      'a different meaning to suppose',
    ],
    [
      'I know it was long ago.',
      'there would have been',
      'nothing of us to even interrupt,',
      'and yet I feel the absence',
      'of my hands there with you',
      'like something miscounted.',
      'call it penance for loving you too late.',
    ],
    [
      'if i could, i would take it all away',
      'the fractured bones, stalled breath',
      'house of cards and hours of pain',
      'but that’s in my own head',
      'the perspective of love that i know',
      'a ledger waging war to bleed me blue',
      'quiet accounting of suffering',
      'to match what had made you',
    ],
    [
      'i know it is not the point',
      'that this is not how it works,',
      'that pain does not move bodies',
      'just because love asks it to.',
    ],
    [
      'but this is the shape of me:',
      'to see hurt and want to take it',
      'as if it could be lifted clean',
      'from the person who carries it.',
      'it just had to be that',
      'you landed in the part of me',
      'that does not know restraint.',
    ],
    [
      'so i imagine it anyway',
      'your pain, rewritten into my body.',
      'your history emptied of that day.',
      'i think about it as if',
      'there were a version of time',
      'where it reached me instead.',
    ],
    [
      'because, in the most honest sense,',
      'these days my heart no longer',
      'knows the difference',
      'between you and itself.',
    ],
  ],
  'writings-skikkeboy/mercurian': [
    [
      'and suddenly you implored me to dive',
      'into this shakespearean romance',
      'and i was entering my mercurian year',
      'and i was beckoning to be your aphrodite',
      'and you gave me fervor and fresh appetite',
      'and you were my subject of sublime desires',
      'and i loved your addictive eyes and chagrin smile',
    ],
    [
      'gateway drug for my rose-colored inebriation',
      'breathing fire into my fanciful fascination',
      'avalanche that launched my landslide feelings',
      'calloused sketches of my favorite sunkissed dreams',
    ],
    [
      'so come hither now',
      'i’ll weave your whitewashed world from my weary bones',
      'my baby trapped in his nicotine addictions',
      'who professes truths with sonnets of affliction',
      'scatters his feelings without bound and without caution',
      'i’ll leave your whitewashed skin with my tinges and tones',
    ],
    [
      'be was starlight trapped in your hazy gaze',
      'be your dear venus spinning you in a daze',
      'be the decadent memory written on your face',
    ],
    ['(angel dear, you are my state of grace)'],
  ],
  'writings-skikkeboy/unraveling': [
    [
      'i remember how it was that midway january',
      'when the airport folded time around us',
      'as you walked over, blonde hair unraveling,',
      'bright orange jacket like fire in a window',
      '& i fell into the instant of those months',
    ],
    [
      'three months of suspended breath,',
      'mapping the invisible, holding anticipation',
      'then my chest recognized its pulse again',
      'as you held me and i sank into your arms',
      'into a quiet reverence i cannot outsmart',
    ],
    [
      'your hands were a soft catechism',
      'i knelt at your altar without thinking',
      'your eyes became almost like scripture',
      'and my devotion spoke in smiles & sighs',
    ],
    [
      'from manila streets and moonshine daze',
      'to winter and pine breathing in one pulse',
      'to galerian sunlight writing itself on skin',
      'then back to the city, rooftops, no rain',
    ],
    [
      'blue-green gold dust fused in your eyes',
      'kissed hands with that red zippered cuff',
      'pink hawaii shirt, ordinary dealings',
    ],
    [
      'i would hold the moon for you',
      'without asking what it would cost',
      'awake, again and again, through warmth',
      'through the quiet insistence of your gaze',
      'telling me my body is allowed to stay',
    ],
    [
      'legs entwined, breaths curling together',
      'sleep like absolution, like sin has no name',
      'every touch, laugh leaves me weightless',
      'as if the universe had started to bend itself',
      'as if my body remembered before i ever did',
      'how my tongue curves to say your name',
      'like it is the only language worth learning',
    ],
  ],
  'writings-skikkeboy/architecture': [
    [
      'friday night finds me',
      'awake in advance of myself',
      'you arrive on a wednesday',
      'and already my body knows',
      'tuesday will be sleepless',
      'like anticipation is a muscle',
      'that refuses rest',
    ],
    [
      'i keep measuring you',
      'against a former architecture of love',
      'not to compare, but to understand',
      'how light behaves when it changes angle',
      'how the same story fractures',
      'into different absolved truths',
    ],
    [
      'he was night-haired, smoke-stained',
      'with a gravity that pulled inward',
      'tall frame, six-feet, now under',
      'you are sun-struck, gold-leaning',
      'a man who stands inside his own life',
      'as if death never belongs to him',
    ],
    [
      'he said i was the light',
      'that kept him from vanishing',
      'said it like a confession',
      'said it like a burden',
      'he wrote poems to survive himself',
      'saw me like i was the creature',
      'removing self-imposed dormancy',
    ],
    [
      'you also see me as the creature',
      'awakening your cautious discretion',
      'but the way you speak is as if language',
      'is more a reflex, not a wound',
      'your words don’t reach for rescue',
      'they arrive already standing',
    ],
    [
      'he belonged to too many people',
      'firstborn boy, third of seven,',
      'cradled like the youngest',
      'never truly alone in his weight',
      'i watched him be held by everyone',
      'you though, böy, are unafraid of solitude',
      'you built a house with your hands',
      'nailed days together until a life',
      'stood upright and answered only to you',
    ],
    [
      'he escaped into games',
      'worlds that closed behind his eyes',
      'while i lay beside him',
      'waiting to be remembered',
      'but you, you tell me you’d rather',
      'talk to me than fill silence with screens',
      'as if i am not something to pause from',
      'i wanted him to get lost in me',
      'but with you, i want to get lost',
      'in the depths of your mind',
    ],
    [
      'he believed i was just becoming',
      'that my future would justify my softness',
      'and that i was the soft parts',
      'awaiting a time of bloom',
      'meanwhile you see the softness',
      'the petals dangling with the thorns',
      'and call it the reason for being',
    ],
    [
      'he had scars across his back',
      'and you carry scars on your hip',
      'but he pulled away when',
      'closeness grew its teeth',
      'said he did not want to harm',
      'anyone especially me',
      'but you make me feel',
      'like i am not something to flee from',
      'not a danger, not a weight with a pulse',
    ],
    [
      'you plan two weeks away',
      'from your children, your routines',
      'a deliberate absence called',
      'to cross distance and learn my face',
      'time offered, not stolen',
    ],
    [
      'there is a pull with you',
      'but it does not bruise my sense of time',
      'nothing feels like it is expiring',
      'i am not racing with myself to be chosen',
      'with you, time loosens its grip',
      'lets me arrive unfinished',
    ],
    [
      'I mothered him like something lost',
      'Loved him until love was not enough',
      'I could not convince him',
      'That staying was worth the pain',
      'And i lived with that fracture',
      'You were told you could not walk again',
      'And still you rose bone by bone',
      'Arguing with the future',
    ],
    [
      'The first time he touched me',
      'My body flinched forward',
      'Before my spirit caught up',
      'I did not speak the fear',
      'And though i know i felt love then',
      'With you, i already know',
      'Nothing will have to be',
      'Surrendered to early',
      'No amount of closeness with you',
      'Would ever begin to feel like sin',
      'Even if we only hold each other',
      'Until our hearts relearn language',
    ],
    [
      'He made me feel safe where i was',
      'As if stillness were an ending',
      'You light a hunger in me',
      'To expand beyond survival',
      'To be more than i have been',
    ],
    [
      'And sometimes i think',
      'God removed him gently',
      'And all the grief was given',
      'So i could learn how to arrive here',
      'Without bleeding, for you',
    ],
    [
      'And so now i hold this quietly',
      'Not as a plea, not as a promise',
      'But as a hope that knows its weight',
      'That you are my last (and true) one',
      'Not because i am tired',
      'But because i am ready',
      'For the light that stays on',
      'After the night learns my name',
    ],
  ],
  'writings-skikkeboy/particular': [
    [
      'he lives where water freezes mid-air,',
      'where deer walk to his window like a question he does not need to answer,',
      'where the body can go ninety hours empty',
      'and break itself back open',
      'with too little salt, deliberately,',
      'because he knows what doctors don’t.',
    ],
    [
      'i live where the wires shock you if you aren’t careful, where afternoon turns the room',
      'into something you have to survive,',
      'where i plan hotels near airports',
      'for a man who hasn’t landed yet.',
    ],
    [
      'we talk across the hinge of the day,',
      'his morning swallowed inside my dark,',
      'and still i know the exact weight of his laugh,',
      'the way it doesn’t wait for the joke to finish.',
    ],
    [
      'there are things between us i do not touch.',
      'a house that emptied slowly.',
      'children learning the word alternate.',
      'a woman who left before i was a thought.',
      'i don’t grieve it as mine.',
      'but i hold the outline of it the way scar tissue hold the shape of what was there.',
    ],
    [
      'and what is there now is this:',
      'a man who fixes the broken lever',
      'the same night it snaps.',
      'who photographs winter animals',
      'through glass, gently, without flash.',
      'who tells me to rest and means it',
      'like a hand on the back of the neck.',
    ],
    [
      'i have no grand language for it.',
      'only that when he speaks i find',
      'i have been listening with parts of me',
      'i didn’t know were ears.',
      'only that 8,000 kilometres is not',
      'actually that far when someone is already',
      'inside the room you think in.',
    ],
    [
      'he is not a metaphor i reached for.',
      'he is the weight of a specific person,',
      'golden-haired and winter-braced,',
      'who laughs easily and fixes things',
      'and knows the body’s quiet mathematics,',
      'who has already survived the things',
      'that would have made me',
      'stop believing in people.',
    ],
    [
      'and i think that is the whole of it.',
      'not that i found him.',
      'not that i arrived in time for anything.',
      'only that he exists, particular and unhurried,',
      'and i have learned to call that',
      'the rarest thing.',
    ],
  ],
  'writings-skikkeboy/covenant': [
    [
      'fire stoked flames of covenant',
      'a contract of happiness they say is',
      'signed in the presence of flowers',
      'two lives arriving at the altar',
      'to meet their mirroring senses halfway',
    ],
    [
      'that is what i thought until scripture interrupts the arrangement',
      'to say the altar is no meeting place',
      'but fresh offering, permitted to bleed',
      'a careful dissection where the heart',
      'is laid down for sacrifice',
      'as if love must travel upward first',
      'must bruise heaven before it is',
      'allowed to become its own flesh',
    ],
    [
      'and the man who says forever',
      'is not promised the clean finality of a grave',
      'he is given all of the slower work',
      'and all of the the quiet undoing',
      'of the little thrones inside the chest',
      'the soft tyrannies of pride',
      'and iron habits of self',
      'until mercy learns the shape of his bones',
    ],
    [
      'and the path to her does not run straight',
      'it slopes into the shadow of a cross',
      'so when he walks the aisle',
      'it is not empty romance',
      'he must arrive already carrying the wood',
      'splinters of promise in his palms',
      'burning behind the ribs',
      'a vow that tastes like iron',
      'and orchard-honey',
    ],
    [
      'it is rehearsal for atonement',
      'tableside manners and fluctuating hymns',
      'wine-dark devotion where love learns',
      'its truest grammar is not possession',
      'but offering, for the body remembers',
      'the hollow chapel that sits in the side',
      'strange geometry of the ribcage',
      'and the memory of the first theft',
      'love lingers forevermore',
    ],
  ],
  'writings-skikkeboy/halcyon': [
    [
      'i write this poem to my beloved',
      'who wants nothing more than to',
      'make things last in exchange',
      'for letting things get swayed adrift',
      'towards the calm instead of the rage',
    ],
    [
      'thank you for pushing us to grow',
      'to not let love get in the way of living',
      'i still have a lot to forgive myself for',
      'but you make me want to love me',
      'you make it known that the self is a construction',
      'that i can always trust to be evergreen',
      'and to never leave my side despite',
      'all that is to come in between',
    ],
    [
      'i want to sink into our days of halcyon',
      'even when wounded by my bludgeons',
      'i know i still give into my own sentences',
      'that trickle stories of heartache',
      'here i have been found wanting',
      'clinging to departed bits of love',
      'when your heart was still so pure',
      "i knew love wasn't mine for the taking",
    ],
    [
      'i know my melancholia is strife',
      'that calls to a doom impending',
      'but i hope years from now',
      'our past damages come unwinding',
      'for it is you all along, the exception',
      'the beloved to test all my convictions',
    ],
    [
      'i want a love with you, one so shameless',
      'sinless despite its vigorous wanting',
      'my sins all laid out for your taking',
      'let your trenches drown me in depth',
      "even when you'd rather i swim to surface",
      'i inhale your brilliance with each breath',
      'as selective amnesia spells catharsis',
    ],
    [
      'despite it all i want to hold your heartstrings',
      'you are endless water that sustains my soul',
      'even if the body crumbles you are my spring',
      'let our dear togetherness make us whole',
    ],
    [
      'i do hope that when you think of me',
      'after the occasions account our life',
      'and the years following our now has sped',
      "after all that's been done is ready to be said",
      'i am still your darling muse',
    ],
    [
      "hope i'll become the flickers of sunlight",
      'whose heat radiates from your skin',
      'wildfire casting shadowy glows',
      'shades of gold scattered on your surface',
      'your yellow breath of springshade',
      "fanning up your heart's furnace",
      'melting your noontides with a haze',
    ],
    [
      'my love, i hope to be amaranthine flames',
      "taking up all that's in due course",
      'configurations so tour de force',
      "hope you'll be mine as i am yours",
      'until our lifetimes come enclosed',
    ],
  ],
  'writings-skikkeboy/gunpowder': [
    [
      'maybe i ought to be less like this',
      'yearning piece of malfeasance',
      'girl striking her chords to sadness',
      'but i keep on collecting fact',
      'the way tide pools collect stars',
    ],
    [
      'with how i know butterflies taste with their feet',
      'and that old libraries breathe vanilla into thin air',
      'the moon smells faintly of gunpowder',
      'like something ancient that has already',
      'survived its explosion',
      'seashells are like time machines',
      'press one to the ear and the ocean remembers itself',
      'and mushrooms, strangely',
      'are closer to us than plants in the quiet arithmetic of DNA',
    ],
    [
      'i know a hundred useless things like these',
      'small useless miracles like the time i booked',
      'our stay in belmont, just so my world could',
      'contain the place where you could arrive, wistfully -',
      'though that isn’t really quite the word',
      'to prescribe as penance for our encounter',
    ],
    [
      'i look for you the way flowers remember sunlight',
      'without effort, without any doubt',
      'as if the body already knows what it was meant',
      'to chance upon, to angle towards, to bloom for',
    ],
    [
      'they say swans remember faces forever',
      'and they never really forget',
      'i am no fluttering creature of habit, yet',
      'every time i see you the universe feels briefly symmetrical',
      'like seashell spiral, mathematics remembering beauty',
    ],
    [
      'they say memory changes each time we recall it',
      'so perhaps every time you cross my mind',
      'you become slightly more impossible',
      'wilde scattered flowers everywhere and warned us',
      'the only thing to resist is temptation',
      'but rainbows know better, as everything',
      'bends eventually towards a circle',
    ],
    [
      'and still i keep checking the laws of the universe',
      'remembering that this is not venus. the smoke is not red.',
      'the sun here does not rise in the west.',
      'you walk into the room and i see that',
      'the earth seemingly includes you in its turning',
      'your voice moves through like a chord',
      'the planet hums your name night and day',
    ],
    [
      'somewhere in the mathematics of shells',
      'in the taste of butterflies’ feet past coccoon',
      'in the quiet fungal kinship of the world',
      'there is proof that loving you',
      'is simply another fact i happen to know.',
    ],
  ],
  'writings-skikkeboy/orbit': [
    [
      'sometimes i tend to',
      'comprise myself of things',
      'that all i am is the echo of a loss,',
      'walking hollow where love should sit,',
      'every pulse a memory pressing',
      'against ribs that remember too much',
    ],
    [
      'after my cousin, the world split',
      'and someone far beyond the map',
      'slid into the space i thought empty',
      'now, within in two days he arrives,',
      'two weeks of gravity bending',
      'around a body that still knows the ache',
      'but wants to open bloom anew',
    ],
    [
      'mama knows and does not question,',
      'does not try to hold back the tide',
      'she has learned that my decisions',
      'is its own life, its own proof',
    ],
    [
      'he will arrive carrying you, what i lost',
      'tenfold, a weight that presses alive,',
      'not the flutter of butterflies,',
      'but something older, bone-deep,',
      'something that teaches me how to be',
      'even when the world has fractured',
    ],
    [
      'thirty-six, divorced, two children,',
      'a life fully inhabited and spent',
      'planes jumped, motors roared,',
      'competitions faced, ex-military',
      'til a pelvis was broken,',
      'marriage broken down',
      'a year horizontal and bedridden',
      'told never to be able to walk again,',
      'and standing still anyway',
      'hands with a house built from nothing,',
      'hands that understand survival',
      'and the exact type of loss',
      'i am afraid has consumed me',
    ],
    [
      'and me, the past year had me emptied,',
      'my youth taken, naïveté dissolved,',
      'my will buried, motivation spent,',
      'grief the only pulse i recognized',
      'your death was the untethering',
      'my first real taste of a world',
      'that does not pause',
      'that strips the unready bare',
      'and i watched, detached,',
      'while life and fire burned outside me',
      'until i no longer watched',
      'and simply unraveled',
    ],
    [
      'i have carried vices like luggage,',
      'slept with bombs and empty shells,',
      'trusted the wicked, betrayed the good,',
      'even your sisterhood there in doha',
      'even those i cannot forgive myself for',
    ],
    [
      'and then he came for me like the sun',
      'everyone else thinned, the rest evaporated,',
      'and only the weight of his orbit remained',
      'he is not you and he is not me',
      'yet holds a mirror of what i forgot i had',
      'a compass i did not know was mine',
      'he makes me want to be better,',
      'not earned, not deserved, just necessary',
    ],
    [
      'fear returns to me like a tide',
      'and i am now alive inside it',
      'collapsed into my own body',
      'i feel something older than thought',
      'something that does not need naming',
    ],
    [
      'i imagine him teaching me god again,',
      'teaching me the pulse of belief,',
      'teaching me to hold god at the center',
      'and still hold this weight',
      'i have even cried for him',
      'for his happiness, for his soul',
      'from a depth i did not know',
      'i could reach',
    ],
    [
      'love is not gentle, it returns with insistence',
      'and i hope he is the one, if he is not',
      'i will become the one my dear, for him',
      'no undoing no retreat',
      'only this presence, only this ache,',
      'only the way it reshapes me',
    ],
    [
      'forgive me now that i feel in my bones',
      'true love has a habit of coming back',
    ],
  ],
  'writings-skikkeboy/arrival': [
    [
      'i did not know how to dress for the end of waiting.',
      'grey sweatpants. faded green tank.',
      'black jacket, broken zipper.',
      'bonnet on my head because i told him',
      'it would help him find me faster,',
      'as if recognition needed assistance,',
      "as if the body wouldn't already know.",
      'wallet. key card. phone.',
      'the full weight of the decision',
      'pressed into the straps of my bag.',
    ],
    [
      'i went to the rooftop first,',
      'sat beneath the sunbeds by the pool,',
      'drinking slowly while planes',
      'thundered overhead, generous sky,',
      'not too hot, not unkind.',
      'each engine a reminder',
      'that arrivals and departures happen constantly,',
      'even when one of them',
      'feels capable of rearranging',
      'the entire architecture of a life.',
    ],
    [
      "i called a friend i hadn't spoken to in years,",
      'just to say it out loud.',
      'that i was doing this again.',
      'that my body felt like it was bracing',
      'for a thousand needles',
      'and still moving forward anyway.',
    ],
    [
      "i had been here before, in grief's anteroom,",
      'a month that made me hollow,',
      'a cousin folding under the weight',
      'of stage four and a husband',
      'who had gone somewhere unreachable,',
      'and a boy in a manila apartment',
      'who watched without lifting a finger,',
      'and me, overextended, disappearing,',
      'asking again why i always arrived',
      'at this exact place.',
    ],
    [
      'and then end of september,',
      'he arrived in words and small silences.',
      'divorced. two children.',
      'a man who did not chase, did not flood,',
      'and somehow in that measured quiet',
      'i felt everything tilt.',
    ],
    [
      'i warned him.',
      'told him i did not want for casual,',
      'that i dated to hopefully be chosen,',
      'that i carried the kind of history',
      'that usually made people run.',
      'he stayed. asked to talk.',
      'as if the weight of my warnings',
      'only made him more present.',
    ],
    [
      'three months in that strange half-light.',
      'calls that became hours,',
      'hours that became daily ritual.',
      "i understood, in a way i couldn't name yet,",
      'that i loved him,',
      'though i had not touched him,',
      'had not felt the sunlight on his hair,',
      'had not counted the weight of him',
      'in the world.',
    ],
    [
      'i booked for belmont without ceremony.',
      'sixth floor. white walls. two beds.',
      'one in case things went wrong,',
      "though i didn't know what wrong would even look like.",
      'the rest of the two weeks stayed blank,',
      'open in a way that felt',
      'both reckless and necessary.',
    ],
    [
      'his flight: 11:45 p.m.',
      'the hours stretched in a way that made time feel both slow and unstable.',
      'at the arrival bays i scanned the crowd',
      'for bright hair, for the man who had',
      'carried himself across eight thousand kilometres.',
      'then he lifted a hand to scratch his head',
      'and it was the blondest hair i had ever seen.',
      'unmistakable. almost unreal.',
      'the orange of his jacket surfaced next',
      'and though my vision',
      "couldn't yet assemble his face",
      'my body already knew.',
    ],
    [
      'i froze as he started walking toward me.',
      'we held on without thinking.',
      'everything i had been carrying',
      'drained out in that instant.',
      "i didn't dare look at his face yet,",
      'as if sight might overwhelm',
      'what touch was already confirming.',
      'he pecked my lips.',
      'i kissed back.',
      'and suddenly the dream had weight.',
      'it breathed.',
      'the world i had been waiting for',
      'had arrived.',
      'and it was standing in my arms.',
    ],
  ],
  'writings-skikkeboy/reverence': [
    ['(written before i knew what you would mean to me)'],
    [
      'all i know so far is that your name sounds quiet and steady to me, a sound a bit too solemn to belong to my world. thirty-five, with two little devils who currently call you their home. the sauna heat from your household, the forest green of your eyes, and the scent of smoke and cedar that probably clings to the ghost of your touch in sleep.',
    ],
    [
      'you told me you were paralyzed once, a carpenter who became stilled but still a man of structure undone. you said before the doctors almost told you it was impossible that you could walk again after you got in that accident, yet you carried that recovery like a mercy you were still grateful to repay.',
    ],
    [
      'after those unmoving years, and the dying of your mother, quiet absolution eventually followed. you had built yourself this small little life, plank by plank. you are now a chemical engineer, a supervisor at a plant, one with patient hands who builds as if to prove that something like faith can be practical. somewhere in that mancave of yours, among the birch and the resin, the steam of the loyly fed with a handful of water, probably rises into the air like something solemn remembered, something forgiven.',
    ],
    [
      'you move with a kind of conviction that is measured, deliberate, and almost unbearable to watch. and i have never really known someone who holds grace as if it were both armor and wound. you are admirable in ways that dismantle me. your blonde hair and green blue eyes, and hands that could fell trees and rebuild houses. you live among wood, fire, and adventurous blood. you build what you can keep, and endure what cannot be rebuilt.',
    ],
    [
      'i wish i could press my palms to your every scar as if reading a story, tracing each healed wound to understand the grace it took to survive it. i wish i could ease your ache, soften your past, return you to your unbroken body. i wish i could make you happy without erasing the cross you carried to get here. hearing what made you, the fractures and the faith, the frost did something to me that i still cannot yet name. not sorrow or envy, maybe something more like deep reverence for the life you’ve survived, if reverence could bleed me blue.',
    ],
    [
      'i wonder, what if i had met you first? before the quiet miracles, before the mercies, before the seasons and vows and mortal undoings. would i have known what to do with something so warm and so whole?',
    ],
    [
      'somehow, you are starting to grow roots, to be my favorite of sorts. the quiet exception that i might possibly measure against the rest. i hope the minttu viina still burns your throat kindly, and that you never forget what mercy feels like when it stands at your door and waits.',
    ],
    [
      'loyalty is a fool’s inheritance, and i am someone who holds onto it anyway. grace brings you the best and worst of yourself in the same breath, and i still call it rare. you, bunny, are my bright ache, my fire, my anchor. you make me believe my steps could mean something if only they fell beside yours. january already feels like distance turned to sun, a solid promise of presence, on the horizon. the beginning that i am certain we both want to begin. we’d not even have a goodbye, in my head. we won’t need to.',
    ],
    [
      'i think about us in soft focus: your two kids with your eyes and my laugh as your home’s chaos, like a quiet blessing we somehow stumbled into. like detergent and second chances. i’d take the hard days and the quiet peace. because you’re the one that makes me think: maybe faith doesn’t have to be spotless. maybe it can laugh, swear, spill wine, and still count as good.',
    ],
    [
      'i do think i might have to wait for the day i will no longer remember you, but god knows that i also hope it never comes. i hope i am wrong for all the conflicted emotions and afflictions that currently weave me. i can almost hear it: the soft hiss of vapor, the whispered promise that even heat can forgive what frost has done. and i know no congregation needs to bless this kind of care, but i offer it anyway.',
    ],
    [
      'the syllables catch on my teeth, sharp as winter glass. i will say your name like it’s a language i never want to forget.',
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
      'Soap',
      'Waves',
      'Candy',
      'Athena',
    ],
    body: ['All eleven poems in this collection are published in full.'],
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
      'Two Letters, Twice Folded',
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
    body: ['Fourteen pieces in this collection are published in full; Prologue lives in Notion.'],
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
    body: ['Subset is published in full; the remaining pieces live in Notion.'],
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
      'Aurora',
      'Beginnings',
    ],
    body: ['Fourteen pieces in this collection are published in full; the rest live in Notion.'],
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
  corridorLabel: 'Manila ↔ Kokkola',
  overview:
    'A personal archive of small interactive web gifts, holiday cards, and birthday keepsakes built across Manila and Kokkola—each crafted as a one-off link meant to feel like opening mail from afar.',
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
      'Personal holiday and birthday keepsake microsites crafted across distance between Manila and Kokkola—one-off links made to feel like opening mail from afar.',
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
    subtitle: '4 Chapbook Collections · 54 Pieces',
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
