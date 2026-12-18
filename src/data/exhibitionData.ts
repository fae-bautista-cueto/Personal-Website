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
// 1. ABOUT ME (Flagship Animated Editorial CV Page)
// Swap any `image` path below with final high-res scans or role artifacts —
// zero layout edits required.
// ---------------------------------------------------------------------------

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  focusTag: string;
  summary: string;
  highlights: string[];
  expandedDetails?: string[];
  tools?: string[];
  /** Optional artifact/workplace image URL; falls back cleanly to an editorial artifact plate */
  image?: string;
  imageAlt: string;
  artifactCaption: string;
}

export interface EducationItem {
  id: string;
  period: string;
  program: string;
  institution: string;
  honors: string;
  focus: string;
  note?: string;
}

export interface CertificationItem {
  id: string;
  year: string;
  title: string;
  issuer: string;
  issuerGroup: 'AI & Data' | 'Operations & PM' | 'Marketing & CRM' | 'Policy & Readiness';
  credentialCode: string;
  summary: string;
  /** Optional real certificate image/screenshot URL; falls back cleanly to a bespoke archival plate */
  image?: string;
  imageAlt: string;
}

export interface ToolProficiencyGroup {
  category: string;
  items: string[];
}

export const CERT_ISSUER_GROUPS = [
  'All',
  'AI & Data',
  'Operations & PM',
  'Marketing & CRM',
  'Policy & Readiness',
] as const;

export type CertIssuerGroupFilter = (typeof CERT_ISSUER_GROUPS)[number];

export const ABOUT_ME_DATA = {
  fullName: 'Faye Bautista',
  positioning: 'Startup Operator | Fractional Strategist | Creative Generalist',
  location: 'Batangas, Philippines · Working Globally (Remote)',
  availability: 'Available for fractional strategy, AI operations & startup advisory',
  email: 'hello@fayebautista.studio',
  /** Optional direct PDF URL (e.g. '/Faye-Bautista-CV.pdf'). When empty, Download CV triggers clean print-to-PDF. */
  cvPdfUrl: '' as string,
  summary:
    'I operate across the full arc between sharp strategic thinking, editorial storytelling, and calm operational execution. Over the past several years, I have partnered with founders, international tourism teams, nonprofits, and growing digital startups to untangle messy workflows, clarify brand voice, and build human-centered AI and operations systems that teams genuinely enjoy using.',
  pillars: [
    {
      label: 'Think',
      title: 'Fractional Strategy',
      detail: 'Positioning, research synthesis, executive clarity, and calm decision framing.',
    },
    {
      label: 'Create',
      title: 'Narrative & Content',
      detail: 'Brand messaging, editorial engines, stakeholder comms, and visual packaging.',
    },
    {
      label: 'Build',
      title: 'Startup & AI Ops',
      detail: 'SOP playbooks, delivery workspaces, Smartsheet/Notion OS, and AI workflows.',
    },
  ],
  experience: [
    {
      id: 'leansprintr-taotter',
      period: '2024 — Present',
      role: 'Startup Operator & Fractional Operations Lead',
      organization: 'Leansprintr / Taotter Corp.',
      location: 'Remote · Global',
      focusTag: 'Operations & AI Systems',
      summary:
        'Leading cross-functional operations architecture, workflow standardization, and AI-assisted delivery systems for fast-moving startup initiatives.',
      highlights: [
        'Architected end-to-end operating playbooks connecting client onboarding, sprint cadences, and QA checkpoints into one calm source of truth.',
        'Designed practical AI workflow toolkits and structured context libraries that accelerated research synthesis and client communications without losing human nuance.',
        'Partnered directly with leadership on resource pacing, delivery bottlenecks, and fractional strategic planning.',
      ],
      expandedDetails: [
        'Introduced modular SOP templates that reduced new-teammate ramp time and eliminated repetitive ad-hoc handoffs.',
        'Built executive reporting snapshots unifying project health, stakeholder updates, and quarterly priorities.',
      ],
      tools: ['Notion OS', 'Claude & AI Workflows', 'Smartsheet', 'Process Mapping'],
      image: '/src/assets/images/archive_systems_architecture_1797591161070.jpg',
      imageAlt: 'Structured studio desk trays and architectural folios representing Leansprintr operations',
      artifactCaption: 'Operations Playbook & Sprint Architecture',
    },
    {
      id: 'sprint-milestone',
      period: '2024',
      role: 'Operations & Strategic Delivery Consultant',
      organization: 'Sprint Milestone Ltd.',
      location: 'Remote · International',
      focusTag: 'Delivery Architecture',
      summary:
        'Structured project delivery workflows, milestone tracking frameworks, and client-facing documentation for international sprint engagements.',
      highlights: [
        'Translated ambiguous project briefs into clear milestone plans, dependency maps, and transparent client checkpoints.',
        'Standardized status reporting and handoff artifacts so distributed contributors stayed aligned across time zones.',
      ],
      expandedDetails: [
        'Audited recurring friction points across sprint cycles and instituted lightweight pre-kickoff readiness gates.',
      ],
      tools: ['Milestone Roadmaps', 'Smartsheet', 'SOP Documentation', 'Stakeholder Alignment'],
      image: '/src/assets/images/archive_ai_workflow_studio_1797591160003.jpg',
      imageAlt: 'Architectural glass plates and terracotta geometry representing Sprint Milestone systems',
      artifactCaption: 'Milestone Delivery & Governance Model',
    },
    {
      id: 'bris-avrohom',
      period: '2023 — 2024',
      role: 'Digital Operations & Communications Coordinator',
      organization: 'Bris Avrohom of Fair Lawn',
      location: 'Remote · New Jersey, USA',
      focusTag: 'Community & Comms Ops',
      summary:
        'Managed community communications, editorial calendars, event coordination workflows, and digital outreach systems.',
      highlights: [
        'Streamlined recurring event announcements, donor/community newsletters, and calendar workflows into a repeatable weekly rhythm.',
        'Coordinated cross-channel messaging and visual assets with sensitivity to community heritage and audience clarity.',
      ],
      expandedDetails: [
        'Documented repeatable campaign checklists covering pre-event promotion, registration tracking, and post-event follow-ups.',
      ],
      tools: ['Editorial Calendars', 'Email Campaigns', 'CRM Hygiene', 'Community Comms'],
      imageAlt: 'Curated communications dossier plate for Bris Avrohom of Fair Lawn',
      artifactCaption: 'Community Editorial & Campaign Rhythm',
    },
    {
      id: 'meaningful-travels-greenland',
      period: '2023',
      role: 'Brand Narrative & Digital Content Strategist',
      organization: 'Meaningful Travels Greenland',
      location: 'Remote · Greenland / Europe',
      focusTag: 'Brand & Travel Narrative',
      summary:
        'Shaped destination storytelling, sustainable travel messaging, and editorial content pipelines for purpose-led Arctic travel experiences.',
      highlights: [
        'Crafted resonant narrative positioning that honored Greenlandic culture, conservation ethos, and slow-travel authenticity.',
        'Built an editorial content bank translating expedition insights into long-form stories, itineraries, and digital campaigns.',
      ],
      expandedDetails: [
        'Created voice guidelines balancing warmth, cultural respect, and practical trip-planning clarity for international travelers.',
      ],
      tools: ['Brand Voice', 'Editorial Storytelling', 'Content Calendars', 'Audience Research'],
      image: '/src/assets/images/archive_brand_campaign_1797591157983.jpg',
      imageAlt: 'Linen-bound brand monograph representing Meaningful Travels Greenland narrative work',
      artifactCaption: 'Destination Positioning & Editorial Bank',
    },
    {
      id: 'eight-media-ph',
      period: '2022 — 2023',
      role: 'Digital Content Strategist & Account Lead',
      organization: 'Eight Media Online Solutions PH',
      location: 'Philippines · Hybrid / Remote',
      focusTag: 'Digital Agency & Content',
      summary:
        'Directed multi-brand content strategy, campaign production, and client communication across diverse SME and digital growth accounts.',
      highlights: [
        'Led content calendars, campaign ideation, and copywriting pipelines across social, web, and performance-aligned brand touchpoints.',
        'Bridged creative teams and client stakeholders with clear briefs, structured feedback loops, and dependable turnaround standards.',
      ],
      expandedDetails: [
        'Developed reusable briefing templates that cut revision cycles and elevated visual-copy alignment across client accounts.',
      ],
      tools: ['Campaign Strategy', 'Copywriting', 'Client Accounts', 'HubSpot'],
      image: '/src/assets/images/archive_content_editorial_1797591158114.jpg',
      imageAlt: 'Editorial proofs and olive linen folder representing Eight Media content pipelines',
      artifactCaption: 'Multi-Brand Content & Brief System',
    },
    {
      id: 'taotter-csm-comms',
      period: '2021 — 2023',
      role: 'Customer Success Manager & Communications Lead',
      organization: 'Taotter Corp.',
      location: 'Remote',
      focusTag: 'Customer Success & Comms',
      summary:
        'Owned client onboarding journeys, executive relationship management, and internal/external communication frameworks.',
      highlights: [
        'Built proactive onboarding sequences and health check-ins that strengthened long-term client retention and trust.',
        'Translated customer feedback directly into product/service refinements, help documentation, and clearer positioning.',
      ],
      expandedDetails: [
        'Unified support escalations, client summaries, and renewal prep inside structured CRM playbooks.',
      ],
      tools: ['Customer Success', 'Lifecycle Comms', 'HubSpot CRM', 'Knowledge Bases'],
      imageAlt: 'Customer success journey map plate for Taotter Corp.',
      artifactCaption: 'Client Lifecycle & Retention Playbook',
    },
    {
      id: 'luxury-leaf-foreign-fork',
      period: 'Selected Engagements',
      role: 'Editorial, Content & Operations Partner',
      organization: 'Luxury Leaf LLC & The Foreign Fork',
      location: 'Remote · US Brands',
      focusTag: 'Fractional Brand & Content',
      summary:
        'Supported niche consumer and editorial brands with structured content production, publishing operations, and brand-consistent storytelling.',
      highlights: [
        'Luxury Leaf LLC: Shaped elevated lifestyle copy, product storytelling, and organized campaign asset tracking for boutique brand launches.',
        'The Foreign Fork: Supported high-volume culinary publishing workflows, editorial organization, and audience-focused content packaging.',
      ],
      expandedDetails: [
        'Demonstrated range across luxury hospitality/lifestyle tone and warm, high-cadence digital food publishing operations.',
      ],
      tools: ['Editorial Ops', 'Brand Copy', 'Publishing Workflows', 'Asset Organization'],
      imageAlt: 'Editorial folio plate for Luxury Leaf LLC and The Foreign Fork',
      artifactCaption: 'Boutique Lifestyle & Culinary Publishing',
    },
  ] as ExperienceItem[],

  certifications: [
    {
      id: 'google-ai-professional',
      year: '2025',
      title: 'Google AI Professional Certificate',
      issuer: 'Google',
      issuerGroup: 'AI & Data',
      credentialCode: 'G-AI-PRO',
      summary:
        'Applied generative AI foundations, responsible workflow design, prompting architecture, and business productivity systems.',
      imageAlt: 'Google AI Professional Certificate credential plate',
    },
    {
      id: 'anthropic-claude-fluency',
      year: '2025',
      title: 'Claude 101 & AI Fluency',
      issuer: 'Anthropic',
      issuerGroup: 'AI & Data',
      credentialCode: 'ANT-CL101',
      summary:
        'Structured prompting, context design, human-in-the-loop collaboration, and ethical AI fluency with Anthropic Claude.',
      imageAlt: 'Anthropic Claude 101 and AI Fluency certificate plate',
    },
    {
      id: 'databricks-genai',
      year: '2025',
      title: 'Generative AI Fundamentals',
      issuer: 'Databricks',
      issuerGroup: 'AI & Data',
      credentialCode: 'DBX-GENAI',
      summary:
        'Core LLM mechanics, enterprise generative AI use cases, retrieval concepts, and governance considerations.',
      imageAlt: 'Databricks Generative AI Fundamentals accreditation plate',
    },
    {
      id: 'smartsheet-university',
      year: '2024',
      title: 'Smartsheet Core & Work Management',
      issuer: 'Smartsheet University',
      issuerGroup: 'Operations & PM',
      credentialCode: 'SSU-OPS',
      summary:
        'Collaborative project grids, automated approval workflows, executive dashboards, and cross-team operational visibility.',
      imageAlt: 'Smartsheet University certification plate',
    },
    {
      id: 'aigpe-belts',
      year: '2024',
      title: 'Process Excellence & Lean Six Sigma Belts',
      issuer: 'AIGPE',
      issuerGroup: 'Operations & PM',
      credentialCode: 'AIGPE-LSS',
      summary:
        'Structured root-cause analysis, continuous process improvement, waste elimination, and measurable operational quality.',
      imageAlt: 'AIGPE Lean Six Sigma and Process Excellence belt certificate plate',
    },
    {
      id: 'hubspot-certifications',
      year: '2024',
      title: 'Content Marketing, Inbound & RevOps Suite',
      issuer: 'HubSpot Academy',
      issuerGroup: 'Marketing & CRM',
      credentialCode: 'HS-REV',
      summary:
        'Full-funnel inbound strategy, editorial content engines, CRM lifecycle architecture, and revenue operations alignment.',
      imageAlt: 'HubSpot Academy marketing and CRM certifications plate',
    },
    {
      id: 'polisync-disasterready',
      year: '2024',
      title: 'Operations Continuity & Crisis Readiness',
      issuer: 'PoliSync / DisasterReady',
      issuerGroup: 'Policy & Readiness',
      credentialCode: 'PS-DR-OPS',
      summary:
        'Policy coordination, humanitarian & organizational readiness frameworks, and structured communication under pressure.',
      imageAlt: 'PoliSync and DisasterReady certification plate',
    },
  ] as CertificationItem[],

  education: [
    {
      id: 'mmdc-bsba',
      period: 'Ongoing',
      program: 'BSBA — Major in AI for Business Strategy & Operations',
      institution: 'Mapúa Malayan Digital College (MMDC)',
      honors: 'Dean’s Lister · Project-Based Digital Scholar',
      focus:
        'Bridging business strategy, operational architecture, data literacy, and applied AI systems through MMDC’s Projects, Problems & Cases (PPC) studio model.',
      note: 'Translating live academic capstones directly into fractional client playbooks and AI operating frameworks.',
    },
    {
      id: 'up-diliman',
      period: 'Academic Foundation',
      program: 'University Studies & Interdisciplinary Inquiry',
      institution: 'University of the Philippines Diliman',
      honors: 'Critical Research & Writing Foundation',
      focus:
        'Honed rigorous analytical reading, research synthesis, editorial argumentation, and cultural perspective across disciplines.',
    },
    {
      id: 'up-rural-hs',
      period: 'Secondary Foundation',
      program: 'Science & Research-Oriented Secondary Curriculum',
      institution: 'University of the Philippines Rural High School (UPRHS)',
      honors: 'UP System Scholarly Heritage · Los Baños, Laguna',
      focus:
        'Built early discipline in structured inquiry, systems thinking, and collaborative student leadership.',
    },
  ] as EducationItem[],

  upskillingPills: [
    'AI Workflow Architecture',
    'Context Engineering',
    'Fractional Startup Ops',
    'Lean Process Design',
    'Editorial Content Engines',
    'Revenue & Lifecycle Comms',
    'Executive Briefing Decks',
    'Human-in-the-Loop QA',
    'Async Team Playbooks',
    'Brand Positioning',
  ],

  toolProficiencies: [
    {
      category: 'AI & Knowledge Systems',
      items: ['Claude', 'Gemini', 'ChatGPT', 'Notion AI', 'Prompt Libraries', 'Context Vaults'],
    },
    {
      category: 'Operations & Delivery',
      items: ['Notion', 'Smartsheet', 'Airtable', 'ClickUp', 'Asana', 'Miro', 'Loom'],
    },
    {
      category: 'Marketing, CRM & Content',
      items: ['HubSpot', 'Google Workspace', 'Canva', 'Figma', 'Mailchimp', 'WordPress'],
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
    title: 'Startup Operating System & AI Sprint Architecture',
    client: 'Leansprintr / Taotter Corp.',
    year: '2024 — Present',
    role: 'Startup Operator & Fractional Operations Lead',
    scope: 'Cross-functional ops architecture, AI workflow toolkits & executive delivery pacing',
    tags: ['Systems & Ops', 'Founder Support'],
    image: '/src/assets/images/archive_systems_architecture_1797591161070.jpg',
    imageAlt: 'Structured oak desk trays and architectural folios representing Leansprintr operating systems',
    context:
      'Rapid multi-initiative growth created scattered client briefs, uneven sprint handoffs, and heavy reliance on founder context to keep projects moving smoothly.',
    systemExecution:
      'Designed an end-to-end operating hub unifying intake protocols, weekly sprint cadences, modular SOP playbooks, and human-in-the-loop AI context vaults for research synthesis and client communications.',
    impactSummary:
      'Established one calm source of truth across leadership and delivery contributors, compressing onboarding friction and freeing founders to focus on high-leverage decisions.',
    impactHighlights: [
      'Unified client onboarding, sprint tracking & QA sign-off inside one OS',
      'Built reusable AI context libraries preserving consistent brand tone',
      'Reduced founder bottlenecking via documented decision & handoff trees',
    ],
    workflows: [
      'Structured Intake → Sprint Scoping → Async QA Gate',
      'Living SOP Playbook & Teammate Ramp Library',
      'Founder Weekly Health Snapshot & Bottleneck Triage',
    ],
    tools: ['Notion OS', 'Smartsheet', 'Claude AI Workflows', 'Loom', 'Google Workspace'],
    artifactsGallery: [
      {
        id: 'ls-os',
        title: 'Relational Operations Hub',
        type: 'Workspace Architecture',
        caption: 'Unified client intake, sprint milestones, and SOP documentation layer.',
        image: '/src/assets/images/archive_systems_architecture_1797591161070.jpg',
        imageAlt: 'Structured oak desk trays representing relational operations hub',
      },
      {
        id: 'ls-ai',
        title: 'AI Context Vault & Prompt Playbook',
        type: 'AI Operations',
        caption: 'Versioned brand/client context cards paired with editorial review checklists.',
        image: '/src/assets/images/archive_ai_workflow_studio_1797591160003.jpg',
        imageAlt: 'Sculptural frosted glass plates representing AI context workflow',
      },
    ],
  },
  {
    id: 'sprint-milestone',
    accession: 'W-02',
    title: 'International Milestone Delivery & Governance Playbook',
    client: 'Sprint Milestone Ltd.',
    year: '2024',
    role: 'Operations & Strategic Delivery Consultant',
    scope: 'Milestone mapping, distributed handoff governance & stakeholder reporting',
    tags: ['Systems & Ops', 'Founder Support'],
    image: '/src/assets/images/archive_ai_workflow_studio_1797591160003.jpg',
    imageAlt: 'Sculptural frosted glass plates and terracotta arch representing Sprint Milestone governance',
    context:
      'Distributed international sprint teams needed sharper pre-kickoff clarity, transparent dependency tracking, and predictable executive reporting across time zones.',
    systemExecution:
      'Audited live delivery friction to introduce pre-kickoff readiness gates, milestone dependency maps, and standardized async client status digests.',
    impactSummary:
      'Replaced reactive check-ins with clear milestone visibility so distributed contributors and client stakeholders always knew what was next and why.',
    impactHighlights: [
      'Translated ambiguous client briefs into deterministic milestone plans',
      'Instituted lightweight pre-kickoff gates eliminating scope surprises',
      'Standardized cross-timezone status briefs and sign-off records',
    ],
    workflows: [
      'Pre-Kickoff Readiness & Dependency Mapping',
      'Async Cross-Timezone Milestone Status Cadence',
      'Client Handoff & Retrospective Sign-Off Protocol',
    ],
    tools: ['Smartsheet', 'Notion', 'Process Mapping', 'Miro', 'Google Workspace'],
    artifactsGallery: [
      {
        id: 'sm-roadmap',
        title: 'Milestone Dependency Blueprint',
        type: 'Delivery Governance',
        caption: 'Phase-by-phase dependency map with clear owner handoff boundaries.',
        image: '/src/assets/images/archive_ai_workflow_studio_1797591160003.jpg',
        imageAlt: 'Sculptural geometric glass plates representing milestone blueprint',
      },
      {
        id: 'sm-digest',
        title: 'Executive Async Digest Template',
        type: 'Founder Reporting',
        caption: 'One-screen weekly status frame highlighting progress, risks, and decisions needed.',
        imageAlt: 'Curved typographic preview plate for Sprint Milestone weekly digest',
      },
    ],
  },
  {
    id: 'bris-avrohom',
    accession: 'W-03',
    title: 'Community Communications & Campaign Operations System',
    client: 'Bris Avrohom of Fair Lawn',
    year: '2023 — 2024',
    role: 'Digital Operations & Communications Coordinator',
    scope: 'Community editorial rhythm, event campaign workflows & outreach coordination',
    tags: ['Systems & Ops', 'Growth & Copy', 'Brand & Campaigns'],
    imageAlt: 'Archival communications dossier plate for Bris Avrohom of Fair Lawn',
    context:
      'High-frequency community programs, holiday campaigns, and recurring events demanded timely, culturally resonant outreach without last-minute production scrambles.',
    systemExecution:
      'Built a repeatable weekly editorial calendar, standardized pre-event promotion checklists, and clean CRM/email segmentation workflows tailored to community milestones.',
    impactSummary:
      'Turned reactive event announcements into a calm, dependable communications engine that honored community heritage while improving audience clarity.',
    impactHighlights: [
      'Established a repeatable weekly community newsletter & calendar cadence',
      'Documented end-to-end event launch, registration & follow-up checklists',
      'Aligned visual collateral and copy tone across email, web & print touchpoints',
    ],
    workflows: [
      'Event Intake → Asset Checklist → Multi-Channel Dispatch',
      'Recurring Community Editorial & Holiday Campaign Calendar',
      'Post-Event Follow-Up & Audience List Hygiene',
    ],
    tools: ['Email Marketing', 'Editorial Calendars', 'CRM Hygiene', 'Canva', 'Google Workspace'],
    artifactsGallery: [
      {
        id: 'ba-calendar',
        title: 'Seasonal Campaign & Event Calendar',
        type: 'Editorial Ops',
        caption: 'Multi-month cultural and community campaign pacing matrix.',
        imageAlt: 'Archival plate for Bris Avrohom seasonal campaign calendar',
      },
      {
        id: 'ba-checklist',
        title: 'Event Comms Runbook',
        type: 'SOP Playbook',
        caption: 'Pre-launch, registration, reminder, and thank-you communication sequence.',
        imageAlt: 'Archival plate for Bris Avrohom event communications runbook',
      },
    ],
  },
  {
    id: 'meaningful-travels-greenland',
    accession: 'W-04',
    title: 'Arctic Brand Positioning & Editorial Storytelling Bank',
    client: 'Meaningful Travels Greenland',
    year: '2023',
    role: 'Brand Narrative & Digital Content Strategist',
    scope: 'Destination positioning, slow-travel voice guidelines & editorial content bank',
    tags: ['Brand & Campaigns', 'Growth & Copy'],
    image: '/src/assets/images/archive_brand_campaign_1797591157983.jpg',
    imageAlt: 'Linen-bound brand monograph representing Meaningful Travels Greenland positioning',
    context:
      'A purpose-led Arctic travel brand needed positioning and digital storytelling that honored Greenlandic heritage and conservation—standing apart from generic bucket-list tourism copy.',
    systemExecution:
      'Authored nuanced brand voice guidelines and a modular editorial content bank translating expedition insights, local partnerships, and seasonal itineraries into cohesive digital narratives.',
    impactSummary:
      'Delivered an authentic, culturally grounded editorial voice that unified website copy, itinerary storytelling, and international traveler outreach.',
    impactHighlights: [
      'Defined slow-travel brand voice balancing warmth, respect & clarity',
      'Structured a reusable expedition content bank across web & social',
      'Paired evocative destination storytelling with clear trip-planning cues',
    ],
    workflows: [
      'Expedition Field Notes → Editorial Story Bank → Multi-Format Publishing',
      'Voice & Cultural Stewardship Messaging Rubric',
      'Seasonal Travel Campaign Narrative Arcs',
    ],
    tools: ['Brand Voice Guidelines', 'Editorial Strategy', 'Content Matrix', 'Notion', 'Canva'],
    artifactsGallery: [
      {
        id: 'mtg-monograph',
        title: 'Destination Positioning & Voice Monograph',
        type: 'Brand Strategy',
        caption: 'Core thesis, lexicon, and storytelling principles for conscious Arctic travel.',
        image: '/src/assets/images/archive_brand_campaign_1797591157983.jpg',
        imageAlt: 'Linen-bound brand monograph on travertine plinth',
      },
      {
        id: 'mtg-bank',
        title: 'Modular Itinerary Story Bank',
        type: 'Content Engine',
        caption: 'Reusable narrative blocks bridging cultural heritage and traveler questions.',
        imageAlt: 'Editorial plate for Meaningful Travels Greenland story bank',
      },
    ],
  },
  {
    id: 'eight-media-ph',
    accession: 'W-05',
    title: 'Multi-Brand Digital Content Engine & Brief Architecture',
    client: 'Eight Media Online Solutions PH',
    year: '2022 — 2023',
    role: 'Digital Content Strategist & Account Lead',
    scope: 'Agency content pipelines, conversion copywriting & multi-account brief workflows',
    tags: ['Growth & Copy', 'Brand & Campaigns'],
    image: '/src/assets/images/archive_content_editorial_1797591158114.jpg',
    imageAlt: 'Editorial proofs and olive linen folder representing Eight Media content pipelines',
    context:
      'Managing parallel digital growth accounts meant creative teams and clients frequently lost time to vague briefs, fragmented feedback threads, and inconsistent turnaround cadence.',
    systemExecution:
      'Introduced standardized creative brief frameworks, monthly content refraction calendars, and structured client review loops aligning copywriters, designers, and account stakeholders.',
    impactSummary:
      'Elevated copy-visual cohesion across diverse SME accounts while cutting unnecessary revision rounds and keeping monthly publishing dependable.',
    impactHighlights: [
      'Directed multi-brand social, web & campaign copy pipelines concurrently',
      'Cut revision friction via crisp one-page creative brief templates',
      'Bridged performance goals with human, brand-true storytelling',
    ],
    workflows: [
      'Monthly Campaign Thesis → Content Calendar → Asset Production',
      'Standardized Client Brief & Structured Feedback Loop',
      'Copy + Design QA Alignment Before Publishing',
    ],
    tools: ['HubSpot', 'Editorial Calendars', 'Copywriting Systems', 'Google Workspace', 'Canva'],
    artifactsGallery: [
      {
        id: 'em-engine',
        title: 'Multi-Account Content Refraction System',
        type: 'Content Pipeline',
        caption: 'Structured monthly campaign calendar cascading into channel-specific copy.',
        image: '/src/assets/images/archive_content_editorial_1797591158114.jpg',
        imageAlt: 'Editorial proofs and olive folder on limestone',
      },
      {
        id: 'em-brief',
        title: 'One-Page Creative Brief Framework',
        type: 'Agency SOP',
        caption: 'Alignment sheet clarifying audience tension, offer angle, and visual cues.',
        imageAlt: 'Archival plate for Eight Media creative brief framework',
      },
    ],
  },
  {
    id: 'luxury-leaf',
    accession: 'W-06',
    title: 'Boutique Lifestyle Copy & Launch Asset Organization',
    client: 'Luxury Leaf LLC',
    year: '2023 — 2024',
    role: 'Fractional Brand Copy & Editorial Partner',
    scope: 'Elevated lifestyle copywriting, product storytelling & launch asset tracking',
    tags: ['Brand & Campaigns', 'Growth & Copy'],
    imageAlt: 'Boutique lifestyle folio plate for Luxury Leaf LLC',
    context:
      'Launching refined lifestyle and botanical-inspired products required sensory, restrained brand copy paired with tidy asset tracking so seasonal campaigns shipped without clutter.',
    systemExecution:
      'Crafted cohesive product narratives, campaign email copy, and a structured creative asset catalog organizing photography, copy variations, and launch schedules.',
    impactSummary:
      'Delivered an elevated, unmistakable boutique voice alongside organized campaign assets ready for quick reuse across launches.',
    impactHighlights: [
      'Shaped tactile, understated lifestyle & product storytelling copy',
      'Organized launch photography, copy variants & campaign schedules',
      'Maintained tonal consistency across product pages, emails & social',
    ],
    workflows: [
      'Product Story Sheet → Multi-Touchpoint Copy Suite',
      'Centralized Campaign Asset & Copy Variant Library',
      'Launch Readiness & Publishing Checklist',
    ],
    tools: ['Brand Copywriting', 'Asset Libraries', 'Notion', 'Email Campaigns'],
    artifactsGallery: [
      {
        id: 'll-copy',
        title: 'Boutique Brand Voice & Product Copy Suite',
        type: 'Brand Copy',
        caption: 'Elevated product descriptions, launch headlines, and email storytelling.',
        imageAlt: 'Curved archival plate for Luxury Leaf LLC brand copy suite',
      },
      {
        id: 'll-assets',
        title: 'Launch Asset & Copy Tracker',
        type: 'Campaign Ops',
        caption: 'Clean catalog pairing visual deliverables with approved copy blocks.',
        imageAlt: 'Curved archival plate for Luxury Leaf LLC asset tracker',
      },
    ],
  },
  {
    id: 'taotter-csm-comms',
    accession: 'W-07',
    title: 'Client Lifecycle Onboarding & Executive Comms Architecture',
    client: 'Taotter Corp. — CSM & Comms Lead',
    year: '2021 — 2023',
    role: 'Customer Success Manager & Communications Lead',
    scope: 'Client onboarding journeys, retention playbooks & executive communications',
    tags: ['Founder Support', 'Systems & Ops', 'Growth & Copy'],
    imageAlt: 'Client lifecycle playbook plate for Taotter Corp. CSM and Comms Lead',
    context:
      'Growing client volume exposed gaps between initial sales handoffs, ongoing account health tracking, and proactive executive communications.',
    systemExecution:
      'Built structured client onboarding sequences, CRM health playbooks, knowledge base articles, and clear renewal/feedback communication loops linking clients directly back to leadership.',
    impactSummary:
      'Strengthened long-term client trust and retention while converting everyday customer insights into cleaner internal documentation and sharper positioning.',
    impactHighlights: [
      'Designed proactive onboarding journeys & milestone health check-ins',
      'Unified escalations, account summaries & renewal prep inside CRM',
      'Turned recurring client questions into self-serve knowledge playbooks',
    ],
    workflows: [
      'Sales-to-Success Handoff → 30/60/90-Day Onboarding Cadence',
      'Account Health Pulse & Executive Summary Loop',
      'Client Feedback Synthesis → Product & Messaging Refinements',
    ],
    tools: ['HubSpot CRM', 'Knowledge Bases', 'Lifecycle Comms', 'Notion', 'Loom'],
    artifactsGallery: [
      {
        id: 'tc-journey',
        title: 'Client Onboarding & Retention Journey Map',
        type: 'Customer Success',
        caption: 'Touchpoint-by-touchpoint onboarding flow with proactive health milestones.',
        imageAlt: 'Curved archival plate for Taotter Corp. onboarding journey map',
      },
      {
        id: 'tc-kb',
        title: 'Executive Comms & Help Playbook',
        type: 'Knowledge Architecture',
        caption: 'Clear stakeholder update templates and self-guided client documentation.',
        imageAlt: 'Curved archival plate for Taotter Corp. executive comms playbook',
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
  title: string;
  checkpointTitle: string;
  term: 'Term 1' | 'Term 2' | 'Term 3';
  status: 'Completed' | 'In Progress';
  artifact: string;
  studyNote: string;
  takeaway: string;
  skillsGained: string[];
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
  learningModel: 'Projects, Problems & Cases (PPC) — Synchronous Studio + Async Deep Work',
  overview:
    'My academic studio at MMDC bridges formal business strategy, operational modeling, and applied AI—turning coursework directly into documented frameworks, workflow prototypes, and sharper executive thinking.',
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
      detail: 'Translating AI governance, operations modeling, and strategic analysis directly into live client workspaces.',
    },
  ] as MmdcMilestone[],
  modules: [
    {
      stopNumber: '01',
      code: 'MO-BA101',
      title: 'Business Systems & Structured Problem Decomposition',
      checkpointTitle: 'Decision Matrix Station',
      term: 'Term 1',
      status: 'Completed',
      artifact: 'Operational Flow & Decision Matrix',
      studyNote:
        'Breaking ambiguous business goals into deterministic operating workflows mirrors fractional advising: edge cases immediately reveal whether a process is resilient.',
      takeaway: 'Clean mental models outlast ad-hoc hustle every time.',
      skillsGained: ['Systems Framing', 'Decision Trees', 'Edge-Case Audits'],
      imageAlt: 'Operational Flow and Decision Matrix studio artifact plate',
    },
    {
      stopNumber: '02',
      code: 'MO-BA104',
      title: 'Human-Centered Service & Interface Design',
      checkpointTitle: 'Wayfinding & UX Station',
      term: 'Term 1',
      status: 'Completed',
      artifact: 'Heuristic Usability Audit & Journey Blueprint',
      studyNote:
        'Mapped cognitive load, visual hierarchy, and onboarding clarity across multi-step client experiences using museum wayfinding principles.',
      takeaway: 'Legibility and orientation are acts of operational care.',
      skillsGained: ['Service Blueprinting', 'Heuristic Review', 'Onboarding Clarity'],
      image: '/src/assets/images/archive_content_editorial_1797591158114.jpg',
      imageAlt: 'Editorial service blueprint and layout proofs on limestone',
    },
    {
      stopNumber: '03',
      code: 'MO-OPS110',
      title: 'Data Modeling & Relational Operations Design',
      checkpointTitle: 'Relational Schema Station',
      term: 'Term 2',
      status: 'Completed',
      artifact: 'Normalized Operations Schema & Entity Map',
      studyNote:
        'Modeled clean relationships between strategic goals, campaigns, deliverables, owners, and SOP records—eliminating fragmented spreadsheets.',
      takeaway: 'Good relational structure makes complex operations feel effortless.',
      skillsGained: ['Entity Modeling', 'Workspace Architecture', 'Data Hygiene'],
      image: '/src/assets/images/archive_systems_architecture_1797591161070.jpg',
      imageAlt: 'Structured desk trays and folios representing relational operations schema',
    },
    {
      stopNumber: '04',
      code: 'MO-OPS114',
      title: 'Process Architecture, Lean QA & Documentation',
      checkpointTitle: 'Playbook & QA Station',
      term: 'Term 2',
      status: 'Completed',
      artifact: 'End-to-End Business Process Blueprint',
      studyNote:
        'Documented as-is vs. to-be operational pipelines with clear swimlanes, QA checkpoints, and stakeholder sign-off matrices.',
      takeaway: 'A playbook nobody reads is a playbook nobody follows.',
      skillsGained: ['Swimlane Mapping', 'Lean QA Gates', 'Living SOPs'],
      imageAlt: 'End-to-End Business Process Blueprint archival studio plate',
    },
    {
      stopNumber: '05',
      code: 'MO-AI122',
      title: 'AI for Business Strategy & Decision Intelligence',
      checkpointTitle: 'AI Strategy Station',
      term: 'Term 3',
      status: 'In Progress',
      artifact: 'Executive AI Readiness & ROI Playbook',
      studyNote:
        'Evaluating where generative AI genuinely compounds team leverage versus where traditional process simplification delivers higher value.',
      takeaway: 'Automate the friction, never the soul of the work.',
      skillsGained: ['AI Readiness Audits', 'ROI Framing', 'Executive Briefings'],
      image: '/src/assets/images/archive_ai_workflow_studio_1797591160003.jpg',
      imageAlt: 'Sculptural frosted glass plates representing AI strategy readiness',
    },
    {
      stopNumber: '06',
      code: 'MO-AI128',
      title: 'Applied AI Operations & Workflow Governance',
      checkpointTitle: 'Context & Governance Station',
      term: 'Term 3',
      status: 'In Progress',
      artifact: 'Human-in-the-Loop Evaluation & Context Rubric',
      studyNote:
        'Designing structured context vaults, prompt reliability benchmarks, and practical governance boundaries for creative and knowledge teams.',
      takeaway: 'Human editorial judgment remains the non-negotiable final gate.',
      skillsGained: ['Context Vaults', 'Evaluation Rubrics', 'AI Governance'],
      imageAlt: 'Human-in-the-Loop Evaluation and Context Rubric archival plate',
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
  image?: string;
  imageAlt?: string;
  body: string[];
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
    image: '/src/assets/images/archive_systems_architecture_1797591161070.jpg',
    imageAlt: 'Structured desk trays and archival folios representing The One-Page Calm Brief template',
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
    image: '/src/assets/images/archive_content_editorial_1797591158114.jpg',
    imageAlt: 'Editorial publication proofs, olive linen folder, and brass caliper on limestone',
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
