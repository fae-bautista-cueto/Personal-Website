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

export const ROOM_ESTABLISHING_CAMERA: CameraPreset = {
  position: [0, 3.85, 9.65],
  target: [0, 1.05, -0.35],
};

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
// 1. ABOUT ME (CV-Style Dossier)
// ---------------------------------------------------------------------------

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  period: string;
  program: string;
  institution: string;
  honors: string;
  focus: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  year: string;
  title: string;
  issuer: string;
}

export const ABOUT_ME_DATA = {
  fullName: 'Faye Bautista',
  headline: 'Creative Strategist, Content Architect & AI Operations Builder',
  location: 'Philippines · Working Globally',
  email: 'hello@fayebautista.studio',
  summary:
    'Multidisciplinary strategist and systems builder operating at the intersection of brand narrative, editorial production, and calm operational architecture. Experienced in translating executive vision into repeatable content engines, documented operating workspaces, and human-in-the-loop AI workflows.',
  experience: [
    {
      period: '2024 — Present',
      role: 'Independent Creative Strategist & Systems Architect',
      organization: 'Faye Bautista Practice',
      location: 'Remote / Global',
      highlights: [
        'Partner with design studios, advisory practices, and hospitality concepts on brand positioning monographs, go-to-market narratives, and modular credentials decks.',
        'Architect Notion and Airtable marketing operations hubs with structured intake, living SOP libraries, and clear editorial QA gates.',
        'Design practical AI operations toolkits—context vaults, transcript synthesis flows, and prompt libraries—preserving authentic human brand voice.',
      ],
    },
    {
      period: '2022 — 2024',
      role: 'Marketing Strategy & Content Operations Lead',
      organization: 'Studio & Growth Partnerships',
      location: 'Manila / Hybrid',
      highlights: [
        'Built a multi-channel editorial engine turning monthly research theses into consistent newsletters, long-form articles, and partner narratives.',
        'Consolidated scattered creative briefs and production trackers into one cross-functional operating workspace adopted across strategy, design, and delivery.',
        'Directed launch campaign messaging, press dossiers, and executive presentations for new product and hospitality initiatives.',
      ],
    },
    {
      period: '2020 — 2022',
      role: 'Brand & Digital Content Specialist',
      organization: 'Creative Communications & Digital Campaigns',
      location: 'Manila',
      highlights: [
        'Authored brand voice guidelines, campaign copy, and editorial calendars across web, social, and email touchpoints.',
        'Conducted audience research interviews and competitive audits to sharpen campaign positioning and offer framing.',
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      period: 'Ongoing',
      program: 'Bachelor of Science in Information Technology (Marketing & Systems Track)',
      institution: 'Mapúa Malayan Digital College (MMDC)',
      honors: 'Dean’s Lister · Project-Based Digital Scholar',
      focus: 'Information systems, human-computer interaction, software design, and digital business operations.',
    },
  ] as EducationItem[],
  skills: [
    {
      category: 'Strategy (Think)',
      items: [
        'Brand Positioning',
        'Narrative Architecture',
        'Audience Research',
        'Go-To-Market Planning',
        'Executive Presentations',
      ],
    },
    {
      category: 'Creative (Create)',
      items: [
        'Editorial Direction',
        'Content Engines',
        'Campaign Copywriting',
        'Voice Guidelines',
        'Visual Packaging',
      ],
    },
    {
      category: 'Systems & AI (Build)',
      items: [
        'Process Architecture',
        'Notion & Airtable OS',
        'SOP Playbooks',
        'AI Workflow Design',
        'Context Vaults & QA',
      ],
    },
  ] as SkillGroup[],
  certifications: [
    {
      year: '2025',
      title: 'Applied AI Workflow & Prompt Systems Architecture',
      issuer: 'Independent Practitioner Track',
    },
    {
      year: '2024',
      title: 'Notion Systems & Workspace Architecture',
      issuer: 'Workspace Operations Credential',
    },
    {
      year: '2023',
      title: 'Content Strategy & Editorial Systems',
      issuer: 'Digital Marketing & Narrative Intensive',
    },
  ] as CertificationItem[],
};

// ---------------------------------------------------------------------------
// 2. MY WORK (Filterable Case Studies: Problem / System / Outcome)
// ---------------------------------------------------------------------------

export type WorkTag = 'All' | 'Strategy' | 'Content' | 'Systems' | 'AI Ops';

export interface WorkCaseStudy {
  id: string;
  accession: string;
  title: string;
  client: string;
  year: string;
  role: string;
  tags: Exclude<WorkTag, 'All'>[];
  image?: string;
  imageAlt: string;
  problem: string;
  system: string;
  outcome: string;
  artifacts: string[];
}

export const WORK_TAGS: WorkTag[] = ['All', 'Strategy', 'Content', 'Systems', 'AI Ops'];

export const WORK_CASE_STUDIES: WorkCaseStudy[] = [
  {
    id: 'solis-monograph',
    accession: 'W-01',
    title: 'Brand Positioning & Launch Monograph',
    client: 'Solis Architectural Studio',
    year: '2025',
    role: 'Lead Brand & Narrative Strategist',
    tags: ['Strategy', 'Content'],
    image: '/src/assets/images/archive_brand_campaign_1797591157983.jpg',
    imageAlt: 'Linen-bound brand monograph and terracotta cloth swatch on a travertine plinth',
    problem:
      'Five years of referral-led growth left an acclaimed spatial practice with overlapping service copy and no unified thesis when pitching institutional briefs.',
    system:
      'Interviewed all four partners and past clients to author a 42-page Positioning Monograph, a messaging matrix across web and press, and a modular credentials deck built for 30-minute assembly.',
    outcome:
      'Aligned leadership on a single market narrative, cut bespoke proposal prep from multi-day rewrites to modular assembly, and supported entry into larger cultural commissions.',
    artifacts: ['Positioning Monograph', 'Messaging Hierarchy', 'Modular Pitch Deck'],
  },
  {
    id: 'kanso-content-engine',
    accession: 'W-02',
    title: 'Multi-Channel Editorial Content Engine',
    client: 'Kanso Living Collective',
    year: '2025',
    role: 'Creative & Content Strategist',
    tags: ['Content', 'Systems'],
    image: '/src/assets/images/archive_content_editorial_1797591158114.jpg',
    imageAlt: 'Editorial publication proofs, olive linen folder, and brass caliper on limestone',
    problem:
      'Strong aesthetic instincts were undermined by sporadic publishing—intense launch sprints followed by weeks of quiet across journal, email, and social channels.',
    system:
      'Designed a monthly flagship-to-micro editorial refraction workflow: one deep essay cascades cleanly into weekly dispatches, visual layout templates, and social series inside a shared calendar OS.',
    outcome:
      'Shifted from reactive posting to a calm, sustainable weekly publishing rhythm run smoothly by a lean three-person marketing team.',
    artifacts: ['Editorial Playbook', 'Refraction Matrix', 'Production Workspace'],
  },
  {
    id: 'northstar-ops-os',
    accession: 'W-03',
    title: 'Cross-Functional Creative & Marketing Ops OS',
    client: 'Northstar Advisory Group',
    year: '2024',
    role: 'Operations & Process Architect',
    tags: ['Systems', 'Strategy'],
    image: '/src/assets/images/archive_systems_architecture_1797591161070.jpg',
    imageAlt: 'Oak desk trays, archival folios, and terracotta sculpture arranged in structured order',
    problem:
      'Rapid team expansion scattered briefs across email, chat, and disconnected spreadsheets—causing ambiguous ownership, duplicated revisions, and limited capacity visibility.',
    system:
      'Audited six weeks of live delivery to build a single relational workspace linking Goals, Campaigns, Deliverables, and 18 visual SOP playbooks with structured intake forms.',
    outcome:
      'Established one team-wide source of truth, reduced brief-driven revision loops, and replaced ad-hoc shadowing with self-guided onboarding playbooks.',
    artifacts: ['Relational Notion OS', 'Intake Protocol', '18 Visual SOPs'],
  },
  {
    id: 'meridian-ai-desk',
    accession: 'W-04',
    title: 'Human-in-the-Loop AI Operations Desk',
    client: 'Meridian Strategy Partners',
    year: '2025',
    role: 'AI Operations & Workflow Lead',
    tags: ['AI Ops', 'Systems'],
    image: '/src/assets/images/archive_ai_workflow_studio_1797591160003.jpg',
    imageAlt: 'Sculptural frosted glass plates, terracotta arch, and bronze rods on a sand plinth',
    problem:
      'Individual experimentation with AI tools produced uneven brand tone, repetitive context pasting, and extra editing overhead for senior strategists.',
    system:
      'Built a structured Brand & Client Context Vault paired with versioned prompt chains for discovery transcript synthesis, brief scaffolding, and a mandatory human editorial QA rubric.',
    outcome:
      'Compressed raw interview synthesis into minutes while preserving nuanced brand voice and giving strategists a practical, jargon-free daily toolkit.',
    artifacts: ['Context & Voice Vault', 'Prompt Workflow Library', 'Editorial QA Rubric'],
  },
  {
    id: 'vela-launch-deck',
    accession: 'W-05',
    title: 'Integrated Launch Narrative & Executive Deck',
    client: 'Vela Boutique Hospitality',
    year: '2024',
    role: 'Campaign & Presentation Director',
    tags: ['Strategy', 'Content'],
    imageAlt: 'Typographic monograph deck preview plate for Vela Boutique Hospitality',
    problem:
      'Opening a boutique hospitality space meant speaking to press, prospective partners, and early guests simultaneously without fragmenting the brand story.',
    system:
      'Unified architectural atmosphere and business thesis into a 28-plate narrative deck, press dossier, and phased pre-opening invitation dispatch sequence.',
    outcome:
      'Delivered one unmistakable voice across press outreach, partnership pitches, and pre-opening waitlist momentum.',
    artifacts: ['28-Plate Narrative Deck', 'Press Dossier', 'Pre-Opening Sequence'],
  },
];

// ---------------------------------------------------------------------------
// 3. SCHOOL (Dedicated MMDC — Mapúa Malayan Digital College Hub)
// ---------------------------------------------------------------------------

export interface MmdcModule {
  code: string;
  title: string;
  term: 'Term 1' | 'Term 2' | 'Term 3';
  status: 'Completed' | 'In Progress';
  artifact: string;
  studyNote: string;
  takeaway: string;
}

export interface MmdcMilestone {
  label: string;
  title: string;
  detail: string;
}

export const SCHOOL_MMDC_DATA = {
  institution: 'Mapúa Malayan Digital College (MMDC)',
  program: 'BS Information Technology · Digital Business & Systems',
  learningModel: 'Projects, Problems & Cases (PPC) — Synchronous Studio + Async Deep Work',
  overview:
    'My academic studio at MMDC bridges formal computing fundamentals with real-world operational systems—turning coursework directly into documented frameworks, prototypes, and clear technical thinking.',
  milestones: [
    {
      label: 'Academic Standing',
      title: 'Dean’s List Recognition',
      detail: 'Consistent high standing across project-based milestones and collaborative sprint defenses.',
    },
    {
      label: 'Scholarship & Merit',
      title: 'Digital Pioneer & Leadership Track',
      detail: 'Active contributor in peer study synthesis, documentation standards, and project architecture reviews.',
    },
    {
      label: 'Applied Transfer',
      title: 'Theory Directly Into Practice',
      detail: 'Translating database modeling, UX systems, and workflow automation directly into live client operations.',
    },
  ] as MmdcMilestone[],
  modules: [
    {
      code: 'MO-IT101',
      title: 'Computer Programming & Problem Decomposition',
      term: 'Term 1',
      status: 'Completed',
      artifact: 'Modular CLI Ledger & Flow Specification',
      studyNote:
        'Breaking ambiguous requirements into deterministic state transitions mirrors strategic briefing: edge cases reveal whether the core model is truly sound.',
      takeaway: 'Clean mental models beat clever syntax every time.',
    },
    {
      code: 'MO-IT103',
      title: 'Human-Computer Interaction & Interface Systems',
      term: 'Term 1',
      status: 'Completed',
      artifact: 'Heuristic Usability Audit & Wireframe Prototype',
      studyNote:
        'Mapped cognitive load, visual hierarchy, and navigation clarity across multi-step service workflows using museum signage principles as inspiration.',
      takeaway: 'Legibility and orientation are ethical responsibilities of design.',
    },
    {
      code: 'MO-IT110',
      title: 'Data Structures & Relational Information Design',
      term: 'Term 2',
      status: 'Completed',
      artifact: 'Normalized Operations Schema & Entity Map',
      studyNote:
        'Modeled clean many-to-many relationships between campaigns, deliverables, owners, and knowledge records—eliminating redundant spreadsheets.',
      takeaway: 'Good relational structure makes complex operations feel effortless.',
    },
    {
      code: 'MO-IT114',
      title: 'Systems Analysis, Architecture & Documentation',
      term: 'Term 2',
      status: 'Completed',
      artifact: 'End-to-End Business Process Blueprint',
      studyNote:
        'Documented as-is vs. to-be operational pipelines with clear swimlanes, QA checkpoints, and stakeholder sign-off matrices.',
      takeaway: 'A process nobody reads is a process nobody follows.',
    },
    {
      code: 'MO-IT122',
      title: 'Web Technologies & Interactive Frontend Craft',
      term: 'Term 3',
      status: 'In Progress',
      artifact: 'Spatial Interactive Web Exhibition Prototype',
      studyNote:
        'Exploring TypeScript component architecture, accessible interaction states, and real-time 3D scene choreography for narrative web experiences.',
      takeaway: 'Code is a tactile editorial medium when treated with restraint.',
    },
    {
      code: 'MO-IT128',
      title: 'Applied AI Systems & Workflow Ethics',
      term: 'Term 3',
      status: 'In Progress',
      artifact: 'Human-in-the-Loop Evaluation & Context Rubric',
      studyNote:
        'Studying structured context design, prompt reliability testing, and practical governance boundaries for creative and knowledge teams.',
      takeaway: 'Human editorial judgment remains the non-negotiable final gate.',
    },
  ] as MmdcModule[],
};

// ---------------------------------------------------------------------------
// 4. SIDEQUESTS (Filterable Archive: All / Projects / Prose / Poetry + Reader)
// ---------------------------------------------------------------------------

export type SidequestCategory = 'All' | 'Projects' | 'Prose' | 'Poetry';

export interface SidequestEntry {
  id: string;
  category: Exclude<SidequestCategory, 'All'>;
  year: string;
  title: string;
  excerpt: string;
  readTime: string;
  medium: string;
  body: string[]; // Paragraphs for prose/projects, or stanzas (with \n) for poetry
  footnote?: string;
}

export const SIDEQUEST_CATEGORIES: SidequestCategory[] = [
  'All',
  'Projects',
  'Prose',
  'Poetry',
];

export const SIDEQUEST_ENTRIES: SidequestEntry[] = [
  {
    id: 'quiet-brief-generator',
    category: 'Projects',
    year: '2025',
    title: 'The One-Page Calm Brief',
    excerpt:
      'A minimalist Notion & markdown template that compresses rambling kickoff notes into five sharp alignment questions.',
    readTime: 'Experiment · Toolkit',
    medium: 'Template Architecture',
    body: [
      'Born after reading one too many twelve-page creative briefs that still failed to state what decision the work was meant to change. The One-Page Calm Brief forces every project onto a single visible screen before production begins.',
      'It holds exactly five blocks: The Tension (what is currently unclear), The Audience Moment (where they meet this work), The Single Job (what shifts if we succeed), The Non-Negotiables (constraints and voice rules), and The Definition of Done.',
      'Teams using it routinely cut kickoff meetings in half—because once the five blocks sit side by side, missing assumptions become immediately obvious.',
    ],
    footnote: 'Built iteratively across client workshops and MMDC sprint documentation.',
  },
  {
    id: 'sunday-index',
    category: 'Projects',
    year: '2024',
    title: 'Museum Placard Study',
    excerpt:
      'A personal typography & visual curation notebook collecting physical gallery labels, exhibition catalogs, and spatial signage.',
    readTime: 'Archive · Visual Study',
    medium: 'Editorial Collection',
    body: [
      'Whenever I walk through a contemporary gallery, I pay as much attention to the wall labels as to the works themselves. A great wall placard achieves something rare in modern interfaces: it gives you just enough context to see deeper, then steps quietly out of the way.',
      'This personal index catalogs layout proportions, serif-to-sans hierarchy, accession numbering, and lighting thresholds—directly inspiring the spatial grammar behind The Faye Experience.',
    ],
    footnote: 'Ongoing visual field study of print monographs and contemporary spaces.',
  },
  {
    id: 'clarity-as-kindness',
    category: 'Prose',
    year: '2025',
    title: 'On Clarity as a Form of Kindness',
    excerpt:
      'Why thoughtful structure, honest naming, and clean handoffs are quietly radical acts inside fast-moving creative teams.',
    readTime: '3 min read',
    medium: 'Short Essay',
    body: [
      'We often talk about systems in cold, mechanical language—pipelines, throughput, optimization—as if order were the enemy of warmth. Yet anyone who has worked inside a chaotic team knows the opposite is true: ambiguity is exhausting.',
      'When nobody knows where the latest draft lives, or who owns the final call, or what "good" actually looks like, people spend their best creative energy playing detective instead of making meaningful work.',
      'Clarity is not bureaucracy. Writing a crisp brief, documenting a recurring workflow once so nobody has to guess at midnight, naming things plainly—these are quiet acts of care. They protect attention, preserve taste, and leave room for people to think.',
    ],
    footnote: 'From personal studio notebooks, Spring 2025.',
  },
  {
    id: 'between-two-rooms',
    category: 'Prose',
    year: '2024',
    title: 'Notes From the Corridor Between Strategy and Craft',
    excerpt:
      'Living comfortably as a generalist in a world that keeps asking you to pick just one room.',
    readTime: '2 min read',
    medium: 'Reflection',
    body: [
      'For years I thought being pulled toward both narrative essays and relational spreadsheets meant I was split in two directions. Strategists told me to stay high-level; operators told me to stick to execution; creatives told me to protect the mess.',
      'Eventually I realized the corridor between those rooms is its own discipline. Someone has to translate a fragile idea into a clear thesis, then into tangible craft, then into a rhythm that survives ordinary Tuesdays. That translation layer is where I do my happiest work.',
    ],
  },
  {
    id: 'light-on-travertine',
    category: 'Poetry',
    year: '2025',
    title: 'Afternoon on Travertine',
    excerpt: 'A quiet study on late sun, unfinished notebooks, and the patience of stone.',
    readTime: 'Poem · 3 stanzas',
    medium: 'Verse',
    body: [
      'Four o’clock arrives without announcing itself,\nfolding a warm parallelogram across the stone,\nturning dust motes into small deliberate orbits\nabove the open spine of a notebook.',
      'Nothing in the room is rushing to be finished.\nThe brass ruler keeps its cool edge,\nthe ceramic cup holds the last warmth of tea,\nand the margin waits for a cleaner sentence.',
      'Maybe sense is never forced into shape—\nmaybe it is only noticed once the noise settles,\nand the shadow lines tell you\nwhere the wall has been standing all along.',
    ],
  },
  {
    id: 'inventory-of-small-engines',
    category: 'Poetry',
    year: '2024',
    title: 'Inventory of Small Engines',
    excerpt: 'On the unseen hinges, indexes, and quiet habits that keep creative days afloat.',
    readTime: 'Poem · 3 stanzas',
    medium: 'Verse',
    body: [
      'A sharpened pencil beside an empty list,\na brass clip holding three cotton proofs together,\nthe five quiet minutes before the first message lands—\nthese are the small engines nobody applauds.',
      'We praise the finished arch, the spotlighted room,\nthe sentence that arrives sounding effortless,\nforgetting the scaffolding folded neatly backstage\nonce the doors swing open.',
      'Give me the grace to build both:\nthe song worth listening to,\nand the steady wooden bench\nthat lets the hands stay calm enough to play it.',
    ],
  },
];

// ---------------------------------------------------------------------------
// 5. CONTACT
// ---------------------------------------------------------------------------

export const CONTACT_DATA = {
  email: 'hello@fayebautista.studio',
  availability: 'Open to select advisory, strategy, content & AI operations collaborations.',
  scopes: [
    'Brand & Strategic Direction',
    'Content Engine & Editorial',
    'Operations & AI Workflows',
    'Full-Time / Advisory Role',
  ],
  links: [
    { label: 'LinkedIn', detail: 'Professional profile & career history', href: 'https://www.linkedin.com' },
    { label: 'GitHub', detail: 'Experiments & digital builds', href: 'https://github.com' },
    { label: 'Direct Email', detail: 'hello@fayebautista.studio', href: 'mailto:hello@fayebautista.studio' },
  ],
};
