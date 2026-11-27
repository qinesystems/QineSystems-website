export type ProjectCategory =
  | 'Websites'
  | 'Web Applications'
  | 'Mobile Applications'
  | 'Software Solutions'
  | 'AI Projects'
  | 'Experimental Projects'
  | 'Company Products';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  status: 'Completed' | 'Ongoing' | 'Upcoming';
  featured: boolean;
  overview: string;
  description: string;
  image: string;
  features: string[];
  technologies: string[];
  objectives: string[];
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
  outcomes: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Websites',
  'Web Applications',
  'Mobile Applications',
  'Software Solutions',
  'AI Projects',
  'Experimental Projects',
  'Company Products',
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'prj-nexus',
    slug: 'nexus-ops-platform',
    title: 'NexusOps Enterprise Platform',
    category: 'Web Applications',
    status: 'Completed',
    featured: true,
    overview:
      'Unified operations, project tracking, and client billing web platform engineered for multi-team service organizations.',
    description:
      'NexusOps centralizes project milestones, resource allocation, automated invoicing, and executive reporting into a single real-time web application. Built to replace fragmented spreadsheets and disconnected SaaS subscriptions.',
    image: '/images/project-platform.jpg',
    features: [
      'Role-based executive, manager, and client portals',
      'Real-time project milestone and resource utilization tracking',
      'Automated invoice generation and payment status ledger',
      'Audit-ready activity logs and CSV/PDF executive exports',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Redis'],
    objectives: [
      'Consolidate 4 separate operational tools into one cohesive web platform',
      'Provide real-time visibility into project margins and delivery timelines',
      'Ensure strict role-based data isolation across client accounts',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Slow reporting queries when aggregating multi-year operational records.',
        solution: 'Implemented indexed materialized views and Redis caching, cutting dashboard load times under 180ms.',
      },
      {
        challenge: 'Complex permission rules across internal staff and external client stakeholders.',
        solution: 'Designed a declarative policy-based access layer verified by automated integration tests.',
      },
    ],
    outcomes: [
      '42% reduction in weekly administrative reporting overhead',
      '99.95% uptime across production deployments',
      'Adopted by 120+ daily active operational users',
    ],
    liveUrl: 'https://qinesystems.com/projects/nexus-ops-platform',
  },
  {
    id: 'prj-synthesis',
    slug: 'synthesis-ai-copilot',
    title: 'Synthesis AI Knowledge Copilot',
    category: 'AI Projects',
    status: 'Completed',
    featured: true,
    overview:
      'Grounded enterprise document intelligence and semantic search assistant for technical and operational teams.',
    description:
      'Synthesis enables teams to query internal technical specifications, SOPs, and policy documents using natural language—returning cited, verifiable answers without exposing proprietary data to public model training.',
    image: '/images/hero-tech.jpg',
    features: [
      'Semantic vector search with source-page citations',
      'Automated PDF, Markdown, and DOCX ingestion pipeline',
      'Role-scoped document access and query audit trail',
      'Confidence scoring with fallback to human escalation',
    ],
    technologies: ['Python', 'FastAPI', 'TypeScript', 'React', 'pgvector', 'OpenAI API'],
    objectives: [
      'Reduce time spent searching across large internal knowledge repositories',
      'Eliminate ungrounded AI hallucinations through strict citation enforcement',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Technical tables and multi-column PDFs lost structure during naive text chunking.',
        solution: 'Built a layout-aware document parser preserving table headers and section hierarchy.',
      },
    ],
    outcomes: [
      '65% faster onboarding and technical lookup for engineering teams',
      'Zero unverified claims in benchmarked QA evaluations',
    ],
    repoUrl: 'https://github.com/qinesystems',
  },
  {
    id: 'prj-aetheris',
    slug: 'aetheris-corporate-portal',
    title: 'Aetheris Digital Corporate Flagship',
    category: 'Websites',
    status: 'Completed',
    featured: true,
    overview:
      'High-conversion corporate website and interactive service showcase for a regional engineering consultancy.',
    description:
      'Designed and engineered from the ground up with a focus on architectural clarity, sub-second page transitions, and structured lead qualification.',
    image: '/images/academy-studio.jpg',
    features: [
      'Custom responsive design system with dark/light section rhythm',
      'Interactive service scoping and consultation intake flow',
      'Technical SEO schema and 99 Lighthouse performance score',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    objectives: [
      'Establish immediate enterprise credibility for international partners',
      'Increase qualified inbound consultation requests',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Balancing rich architectural visuals with fast mobile load times.',
        solution: 'Used responsive image sizing, inline SVG geometry, and route-level code splitting.',
      },
    ],
    outcomes: [
      '2.8x increase in qualified consultation inquiries within 60 days',
      '99/100 Lighthouse Performance & Accessibility scores',
    ],
    liveUrl: 'https://qinesystems.com',
  },
  {
    id: 'prj-pulse-mobile',
    slug: 'pulse-field-mobile',
    title: 'PulseField Mobile Operations App',
    category: 'Mobile Applications',
    status: 'Completed',
    featured: false,
    overview:
      'Offline-first Android and cross-platform mobile application for field inspection teams and logistics coordinators.',
    description:
      'PulseField empowers field technicians to capture structured inspection reports, scan asset barcodes, and sync updates automatically when connectivity resumes.',
    image: '/images/project-platform.jpg',
    features: [
      'Offline-first local SQLite storage with conflict-safe sync',
      'Barcode/QR asset scanning and photo annotation',
      'Real-time supervisor dispatch notifications',
    ],
    technologies: ['React Native', 'TypeScript', 'SQLite', 'Node.js'],
    objectives: [
      'Eliminate paper inspection forms in low-connectivity environments',
      'Provide instant visibility to central dispatch once synced',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Simultaneous edits by field staff and dispatchers caused sync conflicts.',
        solution: 'Implemented timestamped operation queues with deterministic merge resolution.',
      },
    ],
    outcomes: [
      'Eliminated 100% of manual paper-to-digital transcription',
      '35% faster daily inspection turnaround',
    ],
  },
  {
    id: 'prj-qineflow',
    slug: 'qineflow-automation-suite',
    title: 'QineFlow — Workflow Automation Core',
    category: 'Company Products',
    status: 'Ongoing',
    featured: false,
    overview:
      'Internal QineSystems product in active development: a visual webhook and business-rule automation engine for growing teams.',
    description:
      'QineFlow is being developed as a modular, self-hostable automation product that connects CRM events, billing triggers, and AI classification steps without vendor lock-in.',
    image: '/images/hero-tech.jpg',
    features: [
      'Visual node-based trigger and action builder (in development)',
      'Webhook verification and retry queue architecture',
      'Built-in AI classification and summarization nodes',
    ],
    technologies: ['TypeScript', 'Go', 'PostgreSQL', 'React'],
    objectives: [
      'Create a lightweight, transparent alternative to expensive enterprise automation SaaS',
      'Power internal QineSystems client integrations reliably',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Ensuring idempotent execution when external webhooks fire multiple times.',
        solution: 'Designing a deduplication key store and dead-letter replay queue.',
      },
    ],
    outcomes: [
      'Core execution engine in internal alpha testing',
      'Planned public beta release in upcoming product cycle',
    ],
  },
  {
    id: 'prj-sentinel',
    slug: 'sentinel-telemetry-lab',
    title: 'Sentinel API Telemetry Experiment',
    category: 'Experimental Projects',
    status: 'Upcoming',
    featured: false,
    overview:
      'Upcoming R&D initiative exploring lightweight anomaly detection for microservice latency and API security.',
    description:
      'An experimental research project by QineSystems Labs investigating low-overhead edge telemetry collectors combined with statistical anomaly detection.',
    image: '/images/academy-studio.jpg',
    features: [
      'Zero-dependency edge request profiler (planned)',
      'Automated latency spike and payload anomaly alerts',
    ],
    technologies: ['Rust', 'Python', 'OpenTelemetry'],
    objectives: [
      'Explore sub-millisecond observability overhead for high-throughput APIs',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Balancing high-frequency metric capture with minimal memory footprint.',
        solution: 'Prototyping ring-buffer sampling in Rust.',
      },
    ],
    outcomes: ['Currently in R&D scoping and architecture phase'],
  },
];
