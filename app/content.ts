// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for every word on the site.
//
// Sources: Sukumar_Patra_Resume.pdf (Dec 2026 revision) and the previous
// portfolio (ventures, case studies). Keep it factual — never add clients,
// metrics, testimonials or credentials that are not verified. Fields marked
// `placeholder` render visibly as "to be supplied" in the UI.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: 'Sukumar Patra',
  role: 'Technical Business Analyst · Data & Applied AI',
  url: 'https://sukumarpatra.github.io',
  email: 'sukumarp225@gmail.com',
  phone: '+91 90369 97527',
  phoneHref: 'tel:+919036997527',
  // As printed on the Dec 2026 resume.
  linkedin: 'https://www.linkedin.com/in/sukumar-patra-683a62166/',
  linkedinLabel: 'in/sukumar-patra',
  github: 'https://github.com/sukumarpatra',
  githubLabel: 'sukumarpatra',
  resume: '/Sukumar_Patra_Resume.pdf',
  location: 'Bengaluru, India',
  timeZone: 'Asia/Kolkata',
};

export const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'contact', label: 'Contact' },
] as const;

export const hero = {
  status: 'Building intelligent digital experiences.',
  headline:
    'I build intelligent systems, digital products and experiences that move businesses forward.',
  statement:
    'I work at the intersection of artificial intelligence, software engineering and business innovation, transforming complex ideas into practical digital solutions.',
};

// ─── Work ────────────────────────────────────────────────────────────────────

export type VisualKind =
  | 'agents'
  | 'zerohuman'
  | 'procurement'
  | 'crofters'
  | 'compliance'
  | 'dashboard'
  | 'audit'
  | 'operations'
  | 'folo'
  | 'petpal';

export type Project = {
  id: string;
  title: string;
  summary: string;
  category: string;
  context: string; // where the work happened
  status: string;
  tags: string[];
  visual: VisualKind;
  tone: 'light' | 'stone' | 'dark' | 'violet' | 'sage' | 'sand';
  overview: string;
  problem: string;
  solution: string;
  architecture: string[]; // ordered system components / flow
  implementation: string[];
  outcomes: string[]; // verified only — empty array renders an honest note
  /**
   * What the visual's numbers are: 'verified' = real published figures,
   * 'sample' = realistic interface with sample values. Omitted = pure illustration.
   */
  visualData?: 'verified' | 'sample';
  /** Short stage labels (one per architecture step) for compact stage strips. */
  stages?: string[];
  /** Attribution for third-party imagery used in the visual. */
  visualCredit?: { text: string; href: string };
};

export const projects: Project[] = [
  {
    id: 'llm-agents',
    title: 'LLM Agents in Production',
    summary:
      'WhatsApp and email agents that draft every reply with retrieval and memory — and never send one without human approval.',
    category: 'Agentic AI',
    context: 'Etidhi Solutions · Applied AI',
    status: 'In production',
    tags: ['n8n', 'LangChain', 'RAG', 'PGVector'],
    visual: 'agents',
    tone: 'dark',
    visualData: 'sample',
    overview:
      'Designed and deployed LLM-driven agents that handle customer conversations across WhatsApp and email, orchestrated on n8n with LangChain.',
    problem:
      'Customer conversations on WhatsApp and email needed to be automated — without any machine-written reply reaching a customer unchecked.',
    solution:
      'Agents on n8n with LangChain orchestration, retrieval over a Postgres/PGVector knowledge base, persistent chat memory, and a human-approval gate in front of every customer-facing send.',
    architecture: [
      'WhatsApp · Email inbound',
      'n8n orchestration',
      'LangChain agent',
      'RAG over Postgres / PGVector',
      'Persistent chat memory',
      'Human approval gate',
      'Customer-facing send',
    ],
    implementation: [
      'Modelled the conversation flows for both channels on n8n.',
      'Built LangChain orchestration with retrieval over a Postgres/PGVector knowledge base.',
      'Added persistent chat memory so context carries across conversations.',
      'Placed a human-approval step before any reply is sent to a customer.',
    ],
    outcomes: [
      'Running in production, with human approval required before any customer-facing send.',
    ],
  },
  {
    id: 'zerohuman',
    title: 'ZeroHuman',
    summary:
      'An AI-powered ROI platform for healthcare that turns medical records, diagnostics and health data into actionable insight.',
    category: 'Healthcare AI',
    context: 'Venture · HealthTech',
    status: 'Building',
    tags: ['RAG', 'Medical records', 'Insight engine'],
    visual: 'zerohuman',
    tone: 'violet',
    visualData: 'sample',
    overview:
      'A bootstrapped healthcare venture applying retrieval-augmented generation to clinical and operational health data.',
    problem:
      'Medical records, diagnostics and health data hold insight that is slow and costly to extract by hand.',
    solution:
      'A RAG-based platform that retrieves across medical records, diagnostics and health data to surface actionable, ROI-focused insights.',
    architecture: [
      'Medical records',
      'Diagnostics',
      'Health data',
      'Retrieval (RAG)',
      'Actionable insights',
    ],
    implementation: [
      'Bootstrap model under active development.',
      'RAG pipeline over medical records, diagnostics and health data.',
    ],
    outcomes: [],
  },
  {
    id: 'hospital-procurement',
    title: 'Hospital Network Procurement Intelligence',
    summary:
      '₹243 Cr of revenue and 18,504 SKUs across six hospital units — brought into one executive BI and SCM view.',
    category: 'Healthcare Technology',
    context: 'Etidhi Solutions · Multi-unit hospital network',
    status: 'Delivered',
    tags: ['Discovery design', 'Executive BI', 'Supply chain'],
    visual: 'procurement',
    tone: 'stone',
    visualData: 'verified',
    overview:
      'Analytics engagement for a multi-unit hospital network, from stakeholder discovery through to executive and operational dashboards.',
    problem:
      'Procurement and supply-chain data spread across the network’s units had to be understood as one picture by clinical, procurement and finance leaders.',
    solution:
      'A 36-question discovery framework across six stakeholder personas, followed by an executive BI dashboard and an SCM operations view.',
    architecture: [
      'Clinical · procurement · finance discovery',
      'Procurement & supply-chain data',
      'Analysis & modelling',
      'Executive BI dashboard',
      'SCM operations view',
    ],
    implementation: [
      'Designed a 36-question discovery framework spanning six stakeholder personas.',
      'Analysed procurement and supply-chain data across six units — ₹243 Cr revenue, 18,504 SKUs.',
      'Built an executive BI dashboard and an SCM operations view.',
    ],
    outcomes: [
      'Surfaced vendor-rationalisation and consolidation opportunities across the network.',
    ],
  },
  {
    id: 'crofters',
    title: 'Crofters India',
    summary:
      'An agri-tech ecosystem pairing YOLO-based crop disease detection with IoT sensor dashboards and an integrated supply chain.',
    category: 'Computer Vision',
    context: 'Venture · Agri-tech',
    status: 'Active',
    tags: ['YOLO', 'IoT dashboards', 'Supply chain'],
    visual: 'crofters',
    visualCredit: {
      text: 'Field photo: “Early blight on tomato leaves” by Dwight Sipler, CC BY 2.0 — representative imagery, not Crofters footage.',
      href: 'https://commons.wikimedia.org/wiki/File:Early_blight_on_tomato_leaves_(7871930010).jpg',
    },
    tone: 'sage',
    visualData: 'sample',
    overview:
      'An agri-tech ecosystem for farm managers that brings computer vision and sensor data into everyday farm operations.',
    problem:
      'Farm managers need to spot crop disease early and see field conditions and supply in one place.',
    solution:
      'YOLO-based disease detection, IoT sensor dashboards and an integrated supply chain, designed around the farm manager.',
    architecture: [
      'Field imagery',
      'YOLO disease detection',
      'IoT sensors',
      'Monitoring dashboards',
      'Integrated supply chain',
    ],
    implementation: [
      'Computer-vision disease detection built on YOLO.',
      'IoT sensor dashboards for field monitoring.',
      'Supply-chain workflows integrated for farm managers.',
    ],
    outcomes: [],
  },
  {
    id: 'tea-board',
    title: 'Statutory Compliance Platform',
    summary:
      '3,333 sample-testing records from three regional offices, reconciled into one 60-parameter model for TMCO 2003 compliance.',
    category: 'Public Sector',
    context: 'Etidhi Solutions · Tea Board of India, South Zone',
    status: 'Phased implementation',
    tags: ['Requirements', 'Data modelling', 'Acceptance criteria'],
    visual: 'compliance',
    tone: 'sand',
    visualData: 'verified',
    overview:
      'Requirements and data architecture for a statutory compliance monitoring platform for the Tea Board of India, South Zone.',
    problem:
      'Sample-testing registers from three regional offices (3,333 records) were kept in divergent schemas, making statutory monitoring hard to consolidate.',
    solution:
      'Translated the Tea Marketing Control Order 2003 into platform requirements and designed a canonical data model that reconciles the regional registers.',
    architecture: [
      'TMCO 2003 regulation',
      'Platform requirements',
      'Regional sample-testing registers',
      'Canonical data model',
      'Compliance monitoring',
    ],
    implementation: [
      'Translated the Tea Marketing Control Order 2003 into requirements.',
      'Defined a 60-parameter canonical model reconciling 3,333 records from three offices.',
      'Wrote acceptance criteria for phased implementation.',
    ],
    outcomes: [
      'One 60-parameter canonical model across three regional offices, with acceptance criteria for phased implementation.',
    ],
  },
  {
    id: 'executive-dashboard',
    title: 'CSAT & RMT Executive Dashboard',
    summary:
      'A unified Power BI leadership view consolidating KPIs from four source systems — retiring a manual reporting cycle.',
    category: 'Enterprise BI',
    context: 'Tech Mahindra · Business Analyst',
    status: 'Delivered',
    tags: ['Power BI', 'DAX', 'KPI design'],
    visual: 'dashboard',
    tone: 'light',
    visualData: 'sample',
    overview:
      'Part of enterprise Agile delivery at Tech Mahindra: a single executive view of CSAT and RMT performance.',
    problem:
      'Leadership KPIs lived in four separate source systems and were compiled through a manual weekly reporting cycle.',
    solution:
      'Architected a unified CSAT and RMT executive dashboard in Power BI that consolidates all four sources into one leadership view.',
    architecture: [
      'Four source systems',
      'Data consolidation',
      'KPI model',
      'Power BI executive view',
    ],
    implementation: [
      'Mapped KPIs across the four source systems.',
      'Consolidated the data into a single model.',
      'Delivered a Power BI leadership view replacing the manual cycle.',
    ],
    outcomes: [
      'Replaced a manual reporting cycle of ~18 analyst-hours per week.',
      'KPIs from four source systems consolidated into one leadership view.',
    ],
  },
];

// Secondary index — shown as an editorial list beneath the grid.
export const moreProjects: Project[] = [
  {
    id: 'dashboard-audit',
    title: 'Dashboard Validation Audit',
    summary:
      '133,989 source rows reconciled — revealing a ₹8.84 Cr inventory figure that was really ₹11.72 Cr.',
    category: 'Data Validation',
    context: 'Etidhi Solutions · Manufacturing',
    status: 'Delivered',
    tags: ['Reconciliation', 'BOM integrity', 'Audit report'],
    visual: 'audit',
    stages: ['Source', 'Reconcile', 'BOM', 'Report'],
    tone: 'light',
    visualData: 'verified',
    overview:
      'An independent validation of a manufacturer’s management dashboard against source data.',
    problem:
      'Leadership relied on a management dashboard whose figures had not been checked against source.',
    solution:
      'A row-level audit of the dashboard against 133,989 rows of source data, delivered as a formal validation report.',
    architecture: [
      'Source data',
      'Row-level reconciliation',
      'BOM integrity checks',
      'Formal validation report',
    ],
    implementation: [
      'Reconciled the dashboard to 133,989 rows of source data.',
      'Checked bill-of-materials integrity across finished-goods codes.',
      'Delivered a formal validation report.',
    ],
    outcomes: [
      'Found the reported ₹8.84 Cr inventory position was a mixed-period valuation; the actual latest-month figure was ₹11.72 Cr.',
      'Identified BOM integrity gaps affecting roughly half of finished-goods codes.',
    ],
  },
  {
    id: 'operations-analytics',
    title: 'Multi-site Operations Analytics',
    summary:
      'A financial master dataset reconciling invoices to ledger entries across locations.',
    category: 'Business Intelligence',
    context: 'Etidhi Solutions · Operations',
    status: 'Delivered',
    tags: ['Reconciliation', 'Unit economics', 'ROI'],
    visual: 'operations',
    stages: ['Invoices', 'Ledger', 'Reconcile', 'Dataset', 'Profit'],
    tone: 'stone',
    overview:
      'A multi-location financial dataset built to answer one question: which units are actually profitable?',
    problem:
      'Unit-level profitability across several locations could not be read from the books as they stood.',
    solution:
      'Built a multi-location financial master dataset that reconciles invoices to ledger entries.',
    architecture: [
      'Invoices',
      'Ledger entries',
      'Reconciliation',
      'Financial master dataset',
      'Unit-level profitability',
    ],
    implementation: [
      'Built the multi-location financial master dataset.',
      'Reconciled invoices to ledger entries.',
      'Established unit-level profitability.',
    ],
    outcomes: [
      'Flagged unbilled receivables.',
      'Corrected ROI on deployed capital.',
    ],
  },
  {
    id: 'folo',
    title: 'FOLO',
    summary:
      'An AI-first neobank for India’s gig economy, with Mitra — a Hinglish AI assistant.',
    category: 'Fintech',
    context: 'Venture · AI Neobank',
    status: 'Building',
    tags: ['KYC flow', 'FOLO Score', 'Auto-Skim', 'Mitra AI'],
    visual: 'folo',
    stages: ['KYC', 'Score', 'Auto-Skim', 'Mitra'],
    tone: 'violet',
    overview: 'An AI-first neobank concept designed for gig workers in India.',
    problem:
      'Gig workers have irregular income and are poorly served by conventional banking products.',
    solution:
      'A neobank with a KYC flow, the FOLO Score, Auto-Skim savings and Mitra — a Hinglish AI assistant.',
    architecture: [
      'KYC flow',
      'FOLO Score',
      'Auto-Skim savings',
      'Mitra — Hinglish AI assistant',
    ],
    implementation: ['Product design in progress.'],
    outcomes: [],
  },
  {
    id: 'petpal-plus',
    title: 'PetPal+',
    summary:
      'A pet-specific social platform for owners to share life with their companions.',
    category: 'Digital Product',
    context: 'Venture · Bengaluru',
    status: 'Inactive',
    tags: ['Community', 'Social', 'Product'],
    visual: 'petpal',
    stages: ['Profiles', 'Pets', 'Feed'],
    tone: 'sand',
    overview:
      'A social platform built around the love and excitement pet owners share with their companions.',
    problem:
      'Pet owners had no dedicated space to share and connect around their companions.',
    solution:
      'A pet-specific social platform focused on community, connection and companionship.',
    architecture: ['Owner profiles', 'Pet companions', 'Community feed'],
    implementation: ['Venture currently inactive.'],
    outcomes: [],
  },
];

export const allProjects = [...projects, ...moreProjects];

// ─── Expertise ───────────────────────────────────────────────────────────────

export type Capability = {
  id: string;
  title: string;
  description: string;
  items: string[];
  related: { id: string; label: string };
  glyph: 'agents' | 'flow' | 'code' | 'pulse' | 'vision' | 'grid';
  featured?: boolean;
};

export const capabilities: Capability[] = [
  {
    id: 'agentic-ai',
    title: 'Agentic AI & Intelligent Systems',
    description:
      'LLM agents and retrieval pipelines designed for production — grounded in your data, with humans in control.',
    items: [
      'LLM integration — Claude, GPT-4, Gemini',
      'RAG pipelines',
      'LangChain',
      'Multi-agent workflow design',
    ],
    related: { id: 'llm-agents', label: 'LLM Agents in Production' },
    glyph: 'agents',
    featured: true,
  },
  {
    id: 'automation',
    title: 'AI Automation & Workflow Engineering',
    description:
      'Retiring repetitive manual work by mapping the process first, then automating what should be automated.',
    items: [
      'n8n automation',
      'AppSheet workflows',
      'Process mapping — BPMN, UML',
      'Human-in-the-loop design',
    ],
    related: {
      id: 'executive-dashboard',
      label: 'CSAT & RMT Executive Dashboard',
    },
    glyph: 'flow',
  },
  {
    id: 'software',
    title: 'Custom Software & Application Development',
    description:
      'Requirements that engineers can build from, and applications that teams actually adopt.',
    items: [
      'BRD / FRD / user stories',
      'AppSheet applications',
      'REST APIs',
      'Acceptance criteria & UAT',
    ],
    related: { id: 'tea-board', label: 'Statutory Compliance Platform' },
    glyph: 'code',
  },
  {
    id: 'healthcare',
    title: 'Healthcare Technology & Digital Transformation',
    description:
      'Discovery, data and AI for healthcare organisations — from procurement intelligence to clinical-data insight.',
    items: [
      'Stakeholder discovery',
      'Procurement & SCM analytics',
      'Executive BI',
      'Healthcare AI',
    ],
    related: {
      id: 'hospital-procurement',
      label: 'Hospital Network Procurement',
    },
    glyph: 'pulse',
  },
  {
    id: 'vision',
    title: 'Computer Vision & Intelligent Monitoring',
    description:
      'Turning images and sensor streams into signals people can act on in the field.',
    items: [
      'YOLO-based detection',
      'IoT sensor dashboards',
      'Monitoring workflows',
      'Data validation',
    ],
    related: { id: 'crofters', label: 'Crofters India' },
    glyph: 'vision',
  },
  {
    id: 'web',
    title: 'Web Experiences & Digital Products',
    description:
      'Product thinking and front-end craft, from first prototype to a fast, dependable interface.',
    items: [
      'JavaScript · HTML5 · CSS3',
      'Figma prototyping',
      'Performance optimisation',
      'Product strategy',
    ],
    related: { id: 'zerohuman', label: 'ZeroHuman' },
    glyph: 'grid',
  },
];

export const foundations = [
  'SQL',
  'Python',
  'Power BI',
  'DAX',
  'Looker Studio',
  'Data modelling',
  'Jira',
  'Confluence',
  'Agile / Scrum',
];

// ─── Workflow ────────────────────────────────────────────────────────────────

export const workflow = {
  headline: 'From the first idea to intelligent execution.',
  intro:
    'Every successful digital product begins with a problem worth solving. I turn complexity into a structured, scalable and practical solution.',
  steps: [
    {
      n: '01',
      title: 'Discover',
      text: 'Understand the business, identify challenges, define objectives and map opportunities.',
      detail: [
        'Stakeholder discovery',
        'Requirements elicitation',
        'Opportunity mapping',
      ],
    },
    {
      n: '02',
      title: 'Architect',
      text: 'Design the system architecture, workflows, technology stack and experience.',
      detail: ['Data modelling', 'Workflow design', 'Solution architecture'],
    },
    {
      n: '03',
      title: 'Build & Evolve',
      text: 'Develop, test, deploy and continuously improve the solution.',
      detail: ['Delivery & UAT', 'Deployment', 'Continuous improvement'],
    },
  ],
};

// ─── About ───────────────────────────────────────────────────────────────────

export const about = {
  headline: 'Curiosity drives the work. Technology makes it possible.',
  lead: 'I’m a Technical Business Analyst working across data and applied AI — nearly four years in business analysis and data, built on an earlier software-development background.',
  body: [
    'I work the full path from requirements elicitation and data modelling to the production dashboard and AI workflow, rather than handing off at the spec.',
    'That has meant enterprise Agile delivery at Tech Mahindra and analytics consulting for healthcare, manufacturing and public-sector clients — comfortable presenting findings to CXO and government stakeholders.',
  ],
  interests: [
    'AI and emerging technologies',
    'Digital product development',
    'Business problem-solving',
    'Software and system architecture',
    'Intelligent automation',
    'Building practical solutions',
  ],
};

export const experience = [
  {
    role: 'Analytics & Solutions Consultant',
    org: 'Etidhi Solutions Pvt Ltd',
    period: 'Jul 2026 — Present',
  },
  {
    role: 'Business Analyst',
    org: 'Tech Mahindra',
    period: 'Mar 2023 — Jul 2026',
  },
  { role: 'Front-End Developer', org: 'PetPal', period: 'Jul 2019 — Dec 2021' },
];

export const credentials = [
  {
    title: 'Google Data Analytics Professional Certificate',
    detail: 'Google / Coursera',
  },
  {
    title: 'Business Administration coursework (Business & Finance)',
    detail: 'IAME · 2017 – 2019 · two years completed, degree not conferred',
  },
  {
    title: 'Pre-University — Business, Accounts & Mathematics',
    detail: 'Christ College, Bengaluru · 2015 – 2017',
  },
];

export const languages = ['English', 'Hindi', 'Bengali'];

// ─── Highlights (replaces testimonials — none on record) ────────────────────

export const highlights = [
  {
    value: 300,
    prefix: '$',
    suffix: 'K',
    label:
      'Enterprise program owned end-to-end — shipped on schedule and 8% under budget.',
    source: 'Tech Mahindra',
  },
  {
    value: 18,
    prefix: '~',
    suffix: 'h',
    label:
      'Analyst-hours a week returned by replacing a manual reporting cycle with one Power BI view.',
    source: 'Tech Mahindra',
  },
  {
    value: 3,
    prefix: '',
    suffix: '',
    label:
      'Agile product squads supported through requirements, acceptance criteria and UAT sign-off.',
    source: 'Tech Mahindra',
  },
  {
    value: 30,
    prefix: '~',
    suffix: '%',
    label:
      'Faster mobile page loads on an e-commerce storefront that sustained 3× traffic spikes.',
    source: 'PetPal',
  },
];

export const contact = {
  headline: 'Have an interesting problem? Let’s build something meaningful.',
  enquirySubject: 'Project enquiry',
  enquiryBody:
    'Hi Sukumar,\n\nI’d like to talk about a project.\n\nWhat we’re building:\nTimeline:\nHow you can help:\n',
};
