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
        'Managed backend operations via ShulCloud (SOPs, registration workflows, recurring reports) across preschool (Alef PreSchool), day camp (Fair Lawn Jewish Day Camp), and community events.',
        'Built semi-automated Google Sheets + Apps Script systems for payments, budgeting, data entry, governance, and staffing.',
        'Created marketing assets: flyers, HTML landing pages, Facebook events, email newsletter sequences, and multi-channel social campaigns.',
      ],
      tools: ['ShulCloud', 'Google Sheets', 'Apps Script', 'HTML'],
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
        'Supported growth from $700 AOV to ~$5–10K MRR through high-touch strategic ops, proposal design, and customer factory verticals.',
        'Assisted startup clients across the US, UK, and MENA regions (including PlanMySupps, SamurAI Innovations, Foodster Qatar, Rivage Qatar, Bookandine Qatar).',
      ],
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
  headlineAside: '(this is the room without the slide decks.)',
  shortBio:
    'pull up a chair—if we were talking over iced coffee, here’s the short version: i live in a renovated little house in sto. tomas, batangas (formerly my grandma’s storage unit, now somehow a functioning tiny home). by day i do remote ops and strategy for startups across time zones; by 2am i’m usually tinkering with tiny web apps just to see if an idea works. i write prose and poetry as one messy, unified body of work, and i’m in a ph ↔ fi long-distance relationship—so a lot of what i make starts as a small, handmade way to bridge nine thousand kilometers.',
  locationLabel: 'fae · sto. tomas',
  marginNoteLabel: 'margin note ✦',
  marginNoteText:
    'yes, i do actually enjoy spreadsheets and sop manuals. no, that does not stop me from writing dramatic poems in the notes app at midnight.',
  chapters: [
    {
      index: '01',
      kicker: 'home',
      title: 'grandma’s old storage unit, turned tiny home',
      body: 'home is a renovated little house in sto. tomas, batangas—which used to be my grandma’s storage unit before we gave it fresh walls, decent light, and a second life. working remotely across distant time zones can make you feel like you live inside a browser tab, so having a tiny, pieced-together place of my own keeps my feet on the floor.',
      marginNote: 'my grandma’s old storage unit turned tiny home',
    },
    {
      index: '02',
      kicker: 'writing',
      title: 'prose & poetry as one messy, unified body of work',
      body: 'i’ve never really known where my prose ends and my poetry starts, so i stopped separating them. four chapbooks, half-finished essays, and late-night margins all live on the same shelf—just my running attempt to pay attention, keep honest records of grief and devotion, and catch small feelings before they evaporate.',
      marginNote: 'one messy shelf, zero pretension',
    },
    {
      index: '03',
      kicker: 'rituals',
      title: 'iced coffee afternoons & spontaneous staycations',
      body: 'most of my best thinking happens at a corner café table with an iced coffee and no agenda for two hours. and whenever the week gets too loud, i am very easily convinced into a spontaneous staycation—pack a small bag, trade my usual four walls for a new view, and let my brain unclench.',
      marginNote: 'iced coffee fixes at least 60% of problems',
    },
    {
      index: '04',
      kicker: '2am builds',
      title: 'remote ops by day, tiny web apps at 2am',
      body: 'during daylight hours i’m the person untangling workflows, writing copy, and keeping founder projects moving. after midnight, i tinker—building interactive reflection journals, scratch-off countdowns, and little websites that feel more like folded zines or handwritten notes than polite corporate software.',
      marginNote: 'mildly feral sidequest energy',
    },
    {
      index: '05',
      kicker: 'ph ↔ fi',
      title: 'building small things across two clocks',
      body: 'being in a long-distance relationship between the philippines and finland turns ordinary affection into a timezone math problem—checking helsinki’s clock before saying good morning, mailing little digital postcards across continents, and accidentally turning our long-distance keepsakes into a whole boutique internet studio.',
      marginNote: 'manila ↔ helsinki (gmt+8 / gmt+2)',
    },
  ] as PersonalStoryChapter[],
  currently: [
    {
      label: 'location',
      value: 'sto. tomas, ph',
      detail: 'grandma’s old storage unit → tiny home',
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
      value: 'a little obtuse, emotionally aware',
      detail: 'ops brain by day · 2am tinkerer',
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
    image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__5__047dfe9b.png',
    imageAlt: 'Sprint Milestone Ltd. Alteryx partner campaign ads and B2B AI governance carousel library',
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
        id: 'sm-partner-campaigns',
        title: 'Alteryx Partner Ads & B2B AI Governance Content Library',
        type: 'Partner Campaigns & Content Ops',
        caption: 'APAC partner campaign creatives with Alteryx ("26 hours a week in a spreadsheet?", "Why 60% of AI projects fail") alongside the Canva library of B2B AI governance and 2026 data strategy carousels.',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__5__047dfe9b.png',
        imageAlt: 'Sprint Milestone Ltd. Alteryx partner campaign ads and Canva slide grid of B2B AI governance posts',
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
    image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__4__51b73235.png',
    imageAlt: 'Bris Avrohom of Fair Lawn Ask Fair Lawn survey campaign and 2025 community Facebook events',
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
        id: 'ba-community-campaigns',
        title: 'Ask Fair Lawn Survey & 2025 Community Events Suite',
        type: 'Multi-Channel Event Collateral',
        caption: 'After-school program survey campaign on Instagram (@brisavrohomfairlawn) paired with Facebook event listings and collateral across High Holiday Unity Challah Bake, Shavuos, Jteen Shabbat 100, Lag Ba’omer, and Bat Mitzvah Club.',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__4__51b73235.png',
        imageAlt: 'Bris Avrohom of Fair Lawn Instagram survey campaign and Facebook community event listings',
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
    image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__1__6bc9140f.png',
    imageAlt: 'Meaningful Travels Greenland General Operations Manual, 2025 strategy & financials deck, and community event flyers',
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
        id: 'mtg-decks-flyers',
        title: 'General Operations Manual, Strategy Deck & Event Flyers',
        type: 'Manuals, Strategy & Collateral',
        caption: 'Full General Operations Manual slide deck, 2024–2025 strategy, projections, Cruise Operations 101 & Café Nuan planning slides, and Meaningful Travels Children’s Party flyers.',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__1__6bc9140f.png',
        imageAlt: 'Meaningful Travels Greenland General Operations Manual, 2025 projections deck, and Children’s Party event flyers',
      },
      {
        id: 'mtg-monograph',
        title: 'Company OS, Website & Seasonal Cruise Mastersheet Collage',
        type: 'Operations & Logistics Proof',
        caption: 'Notion Company OS, 2025 seasonal cruise schedule mastersheet, organizational structure, website overview, and team photo.',
        image: '/assets/aistudio/for_contra__3__006f9da7.png',
        imageAlt: 'Meaningful Travels Greenland website, General Operations Manual, Company OS, and cruise schedule',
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
    image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__2__91e4a016.png',
    imageAlt: 'Eight Media Online Solutions PH Meta Business portfolio, monthly analytics tracker, and client social creatives',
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
        id: 'em-portfolio-organic',
        title: 'Meta Business Portfolio, Monthly Analytics & Client Social Posts',
        type: 'Organic Social & Reporting',
        caption: 'Eight Media Meta Business portfolio (11 active business assets), Jan 2024 – Jan 2025 monthly engagement analytics tracker, and e-commerce wellness supplement creatives.',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__2__91e4a016.png',
        imageAlt: 'Eight Media Online Solutions PH Meta Business portfolio, monthly engagement tracker, and wellness client social posts',
      },
      {
        id: 'em-paid-ads',
        title: 'Meta Ads Library & Multi-Industry Sponsored Campaigns',
        type: 'Paid Social & Ad Copy',
        caption: 'Active Meta Ads Library campaigns launched Nov 2024 across restaurant Foodpanda delivery promotions, car loan financing comparisons, and B2B point-of-purchase display carousels.',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__3__25103432.png',
        imageAlt: 'Eight Media Online Solutions PH Meta Ads Library sponsored posts for Foodpanda, automotive financing, and POP displays',
      },
      {
        id: 'em-engine',
        title: 'Client Growth Metrics & Agency Team Snapshot',
        type: 'Performance & Agency Proof',
        caption: 'Aggregate follower growth, multi-million reach & view snapshots across client accounts, and agency team photo.',
        image: '/assets/aistudio/for_contra__2__4a5bed81.png',
        imageAlt: 'Eight Media Online Solutions PH multi-brand social growth metrics, Meta Business assets, and team photo',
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
    image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__6__fc22df33.png',
    imageAlt: 'Taotter Corp. Instagram content grids and landing page showcase',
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
        id: 'tc-brand-web',
        title: 'Taotter Brand Social Grids & Landing Page Showcase',
        type: 'Brand & Web Messaging',
        caption: 'Taotter Instagram editorial grids (Web Summit Lisbon ’23, Web Summit Rio, OKRs/Milestones, MVP frameworks) and the Taotter.com landing page positioning ("Strategize, organize and monetize").',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__6__fc22df33.png',
        imageAlt: 'Taotter Corp. Instagram feed grids and Taotter.com landing page design',
      },
      {
        id: 'tc-mena-clients',
        title: 'MENA & Startup Client Deliverables (Foodster, Rivage & Bookandine Qatar)',
        type: 'Multi-Region Client Delivery',
        caption: 'Startup client deliverables spanning Foodster Qatar pitch & onboarding decks, Rivage Qatar skincare product education, Bookandine Qatar restaurant app social feeds, and Canva client content suites.',
        image: '/assets/aistudio/Faye-Bautista-Portfolio-2026__7__1ec95abe.png',
        imageAlt: 'Taotter client deliverables including Foodster Qatar pitch deck, Rivage Qatar skincare posts, and Bookandine Qatar social grid',
      },
      {
        id: 'tc-journey',
        title: 'Taotter Team, Web Summit & Pre-Seed Proof Collage',
        type: 'Remote Startup Scale Proof',
        caption: 'Taotter team in person & on Zoom, Web Summit, Miro planning, and pre-seed presentation ("How we made $120k GTV, built an MVP, and raised pre-seed funds with a remote team").',
        image: '/assets/aistudio/for_contra_561deee0.png',
        imageAlt: 'Taotter Corp. team, pre-seed funding presentation, and remote client operations collage',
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
    artifactsGallery: [],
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

export const TINY_INTERNET_GIFTS_URL = 'https://tinyinternetgifts.com';
export const TINY_INTERNET_GIFTS_INSTAGRAM_URL =
  'https://www.instagram.com/tinyinternetgifts/';
export const TINY_INTERNET_GIFTS_HANDLE = '@tinyinternetgifts';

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
    id: 'tiny-internet-gifts',
    category: 'Projects',
    featured: true,
    tag: 'Interactive Digital Keepsake Studio • PH ↔ FI',
    subtitle: 'Interactive Digital Keepsake Studio • PH ↔ FI',
    title: 'Tiny Internet Gifts',
    excerpt:
      'A boutique digital studio creating custom mini-websites, dual-timezone postcards, scratch-off countdowns, and blocky kid-friendly reveals—born from a long-distance relationship across Manila and Helsinki and built for partners, kids, and holidays worldwide.',
    medium: 'Boutique Digital Keepsake Studio',
    url: TINY_INTERNET_GIFTS_URL,
    primaryLinkLabel: 'Visit Tiny Internet Gifts',
    secondaryLinks: [
      {
        label: 'Instagram @tinyinternetgifts',
        href: TINY_INTERNET_GIFTS_INSTAGRAM_URL,
        kind: 'instagram',
      },
    ],
    studioFormats: [
      'Custom Mini-Websites',
      'Dual-Timezone Postcards',
      'Scratch-Off Countdowns',
      'Blocky Kid-Friendly Reveals',
    ],
    imageAlt: 'Tiny Internet Gifts framed postcard and postal ticket showcase artifact',
    body: [
      'A boutique digital studio creating custom mini-websites, dual-timezone postcards, scratch-off countdowns, and blocky kid-friendly reveals—born from a long-distance relationship across Manila and Helsinki and built for partners, kids, and holidays worldwide.',
      'Rooted in tactile paper-and-stamp warmth, every piece turns a link into a small, personal keepsake built to travel smoothly across time zones.',
    ],
    footnote: 'Interactive Digital Keepsake Studio · PH ↔ FI · @tinyinternetgifts',
  },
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
// 4B. CONSOLIDATED 4-CARD SIDEQUESTS DECK & NESTED PROSE/POETRY COLLECTIONS
// ---------------------------------------------------------------------------

export type SidequestDeckId = 'selah' | 'tiny-internet-gifts' | 'ldr' | 'prose-and-poetry';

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

export const TINY_INTERNET_GIFTS_ENTRY: SidequestEntry =
  SIDEQUEST_ENTRIES.find((entry) => entry.id === 'tiny-internet-gifts') ?? SIDEQUEST_ENTRIES[0];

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
    id: 'tiny-internet-gifts',
    index: '02',
    shortLabel: 'tiny internet gifts',
    title: 'Tiny Internet Gifts',
    subtitle: 'Interactive Digital Keepsake Studio • PH ↔ FI',
    overview:
      'A boutique digital studio creating custom mini-websites, dual-timezone postcards, scratch-off countdowns, and blocky kid-friendly reveals—born across Manila and Helsinki.',
    actionLabel: 'Inspect Showcase',
    accentBg: '#F9D8E4',
    accentInk: '#7B2547',
    borderTint: 'rgba(123, 37, 71, 0.16)',
  },
  {
    id: 'ldr',
    index: '03',
    shortLabel: 'ldr',
    title: 'Long-Distance Relationship',
    subtitle: 'Personal Microsites & Web Keepsakes · PH ↔ FI',
    overview:
      'Personal holiday and birthday keepsake microsites crafted across distance between Manila and Helsinki—the intimate web experiments that sparked Tiny Internet Gifts.',
    actionLabel: 'Browse LDR Builds',
    accentBg: '#F7DDD0',
    accentInk: '#8C3820',
    borderTint: 'rgba(140, 56, 32, 0.16)',
  },
  {
    id: 'prose-and-poetry',
    index: '04',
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
