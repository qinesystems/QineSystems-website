export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  iconName: 'Globe' | 'Layers' | 'Smartphone' | 'Cpu' | 'Palette' | 'BrainCircuit' | 'Compass';
  highlights: string[];
  introduction: string;
  problemsAddressed: string[];
  offerings: string[];
  benefits: string[];
  deliverables: string[];
  relevantProjectSlugs: string[];
  faqs: ServiceFAQ[];
}

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-web-dev',
    slug: 'website-development',
    name: 'Website Development',
    shortDescription:
      'High-performance corporate, business, portfolio, and e-commerce websites engineered for credibility, speed, and conversion.',
    iconName: 'Globe',
    highlights: [
      'Business & Corporate Websites',
      'Portfolio & Brand Platforms',
      'E-Commerce Websites',
      'High-Converting Landing Pages',
      'Custom Website Solutions',
    ],
    introduction:
      'Your website is the primary digital storefront of your organization. QineSystems designs and builds fast, accessible, and search-optimized websites that communicate authority and convert visitors into clients.',
    problemsAddressed: [
      'Outdated or slow websites that undermine brand credibility',
      'Poor mobile responsiveness and inconsistent cross-browser rendering',
      'Low search visibility and unclear user conversion paths',
      'Rigid templates that cannot scale with new business offerings',
    ],
    offerings: [
      'Business & Corporate Websites',
      'Portfolio Websites',
      'E-Commerce Websites',
      'Product & Campaign Landing Pages',
      'Custom CMS & Website Solutions',
    ],
    benefits: [
      'Sub-second page load performance and Core Web Vitals optimization',
      'Responsive architecture tailored for desktop, tablet, and mobile',
      'Clean semantic markup and technical SEO foundations',
      'Maintainable content workflows for internal teams',
    ],
    deliverables: [
      'Responsive production website & source repository',
      'Content management setup & editorial guide',
      'Technical SEO & analytics configuration',
      'Deployment, SSL, and performance audit report',
    ],
    relevantProjectSlugs: ['aetheris-corporate-portal', 'veridian-commerce-engine'],
    faqs: [
      {
        question: 'How long does a corporate website project typically take?',
        answer:
          'Most corporate and business websites are delivered within 3 to 6 weeks, depending on content readiness, custom integrations, and review cycles.',
      },
      {
        question: 'Will our team be able to update pages and articles independently?',
        answer:
          'Yes. Every website we deliver includes a clean content management workflow and documentation so your team can publish updates without engineering bottlenecks.',
      },
    ],
  },
  {
    id: 'srv-web-app',
    slug: 'web-application-development',
    name: 'Web Application Development',
    shortDescription:
      'Scalable custom web applications, business management platforms, client portals, and administrative systems built for reliability.',
    iconName: 'Layers',
    highlights: [
      'Custom Web Applications',
      'Business Management Platforms',
      'Administrative Systems',
      'Client & Partner Portals',
      'Interactive Digital Platforms',
    ],
    introduction:
      'When off-the-shelf tools fall short, QineSystems architects full-stack web applications tailored to your operational workflows, security requirements, and growth trajectory.',
    problemsAddressed: [
      'Fragmented spreadsheets and manual operational processes',
      'Lack of real-time visibility into business metrics and client activity',
      'Security and role-based access gaps in legacy internal tools',
      'Performance bottlenecks as user concurrency grows',
    ],
    offerings: [
      'Custom Web Applications',
      'Business Management Platforms',
      'Administrative & Operations Dashboards',
      'Client & Vendor Portals',
      'Interactive Digital Platforms',
    ],
    benefits: [
      'Modular, API-first architecture ready for future integrations',
      'Granular role-based access control and audit logging',
      'Real-time data synchronization and responsive dashboards',
      'Automated testing and CI/CD deployment pipelines',
    ],
    deliverables: [
      'Full-stack web application & documented REST/GraphQL APIs',
      'Database schema, migrations, and backup strategy',
      'Role-based admin console & user onboarding flows',
      'Automated test suite and cloud deployment configuration',
    ],
    relevantProjectSlugs: ['nexus-ops-platform', 'kinetix-client-portal'],
    faqs: [
      {
        question: 'Can you integrate with our existing ERP, CRM, or payment providers?',
        answer:
          'Yes. We design clean integration layers that connect securely with third-party REST/GraphQL APIs, payment gateways, and identity providers.',
      },
      {
        question: 'How do you handle application security?',
        answer:
          'We implement strict authentication, role-based authorization, input validation, encrypted transport, and regular dependency auditing from day one.',
      },
    ],
  },
  {
    id: 'srv-mobile',
    slug: 'mobile-application-development',
    name: 'Mobile Application Development',
    shortDescription:
      'Native Android and cross-platform mobile applications engineered for smooth UX, offline resilience, and dependable performance.',
    iconName: 'Smartphone',
    highlights: [
      'Android Applications',
      'Cross-Platform Applications',
      'Enterprise & Business Apps',
      'Custom Mobile Solutions',
    ],
    introduction:
      'QineSystems builds intuitive mobile experiences that put your services and operational tools directly in the hands of customers and field teams.',
    problemsAddressed: [
      'Inconsistent mobile web experiences for frequent on-the-go users',
      'High maintenance costs from separate, unaligned mobile codebases',
      'Unreliable connectivity in field or remote environments',
    ],
    offerings: [
      'Native Android Applications',
      'Cross-Platform iOS & Android Applications',
      'Business & Field Operations Apps',
      'Custom Mobile Backend & Push Notification Systems',
    ],
    benefits: [
      'Consistent 60fps UI responsiveness and native device integration',
      'Offline-first caching and background synchronization',
      'Streamlined release management for Google Play and App Store',
    ],
    deliverables: [
      'Production Android / cross-platform mobile builds',
      'Mobile API integration & push notification service',
      'Store submission assets and release documentation',
    ],
    relevantProjectSlugs: ['pulse-field-mobile'],
    faqs: [
      {
        question: 'Should we choose native Android or cross-platform development?',
        answer:
          'If you need deep Android-specific hardware access, native is ideal. For reaching both iOS and Android efficiently with shared business logic, cross-platform frameworks deliver faster time to market.',
      },
    ],
  },
  {
    id: 'srv-custom-software',
    slug: 'custom-software-development',
    name: 'Custom Software Development',
    shortDescription:
      'Tailored software systems, business automation engines, and digital workflow platforms designed around your exact operations.',
    iconName: 'Cpu',
    highlights: [
      'Tailored Software Solutions',
      'Business Automation Systems',
      'Management Platforms',
      'Digital Workflow Solutions',
    ],
    introduction:
      'We engineer bespoke software systems that eliminate repetitive manual overhead, unify disconnected data, and give organizations full ownership of their core technology.',
    problemsAddressed: [
      'High recurring licensing fees for rigid enterprise software',
      'Error-prone manual data entry across departments',
      'Inability to customize third-party tools for specialized workflows',
    ],
    offerings: [
      'Tailored Software Architecture & Engineering',
      'Business Process Automation Systems',
      'Resource & Inventory Management Platforms',
      'Digital Workflow & Approval Engines',
    ],
    benefits: [
      '100% ownership of intellectual property and source code',
      'Workflows modeled directly on your operational rules',
      'Measurable reduction in processing time and human error',
    ],
    deliverables: [
      'Custom software system & complete source code',
      'Technical architecture documentation',
      'Team training & post-launch support plan',
    ],
    relevantProjectSlugs: ['nexus-ops-platform', 'meridian-workflow-core'],
    faqs: [
      {
        question: 'Do we own the source code for custom software built by QineSystems?',
        answer:
          'Yes. Upon project completion, full intellectual property and source code ownership transfer to your organization.',
      },
    ],
  },
  {
    id: 'srv-uiux',
    slug: 'ui-ux-design',
    name: 'UI/UX Design',
    shortDescription:
      'Human-centered interface design, interactive prototyping, and cohesive design systems that make complex software effortless to use.',
    iconName: 'Palette',
    highlights: [
      'User Interface (UI) Design',
      'User Experience (UX) Architecture',
      'Website & Application Design',
      'Interactive Prototyping',
      'Design Systems & Product Design',
    ],
    introduction:
      'Great engineering deserves equally thoughtful design. QineSystems crafts clean, purposeful interfaces grounded in user research, visual hierarchy, and accessibility.',
    problemsAddressed: [
      'Confusing navigation and high user drop-off rates',
      'Inconsistent visual language across product screens',
      'Costly engineering rework caused by unclear requirements',
    ],
    offerings: [
      'User Research & Information Architecture',
      'Wireframing & Interactive Prototyping',
      'High-Fidelity Web & Mobile UI Design',
      'Component Libraries & Design Systems',
    ],
    benefits: [
      'Validated user flows before a single line of production code is written',
      'Accessible typography, contrast, and interaction patterns',
      'Reusable design tokens that accelerate frontend engineering',
    ],
    deliverables: [
      'Interactive clickable prototypes',
      'Complete UI design system & component specifications',
      'Developer-ready handoff assets and style guidelines',
    ],
    relevantProjectSlugs: ['kinetix-client-portal', 'aetheris-corporate-portal'],
    faqs: [
      {
        question: 'Can QineSystems redesign an existing product without disrupting users?',
        answer:
          'Yes. We audit existing usage patterns, identify friction points, and deliver phased UI/UX improvements that modernize the experience smoothly.',
      },
    ],
  },
  {
    id: 'srv-ai',
    slug: 'ai-and-automation',
    name: 'Artificial Intelligence and Automation',
    shortDescription:
      'Practical AI-powered applications, intelligent workflow automation, and custom AI integrations that deliver measurable operational value.',
    iconName: 'BrainCircuit',
    highlights: [
      'AI-Powered Applications',
      'LLM & Model Integration',
      'Intelligent Process Automation',
      'AI-Assisted Business Solutions',
      'Custom AI-Based Tools',
    ],
    introduction:
      'QineSystems helps organizations move beyond AI hype to deploy reliable, grounded, and secure AI systems—from document intelligence and semantic search to automated customer and internal workflows.',
    problemsAddressed: [
      'Time-consuming document review, triage, and knowledge retrieval',
      'Disconnected manual workflows that slow down response times',
      'Uncertainty around how to integrate AI safely with private data',
    ],
    offerings: [
      'AI-Powered Web & Internal Applications',
      'Retrieval-Augmented Generation (RAG) Knowledge Systems',
      'Intelligent Workflow & Support Automation',
      'Custom AI Copilots & Decision-Support Tools',
    ],
    benefits: [
      'Grounded responses backed by your verified organizational data',
      'Human-in-the-loop guardrails and privacy-conscious architecture',
      'Significant acceleration in research, triage, and reporting tasks',
    ],
    deliverables: [
      'Production AI service & evaluation benchmarks',
      'Data ingestion & indexing pipeline',
      'Safety guardrails, logging, and monitoring dashboard',
    ],
    relevantProjectSlugs: ['synthesis-ai-copilot', 'sentinel-doc-intelligence'],
    faqs: [
      {
        question: 'How do you keep our company data private when building AI solutions?',
        answer:
          'We design architectures with strict tenant isolation, enterprise APIs that do not train on your data, and optional self-hosted model deployments.',
      },
    ],
  },
  {
    id: 'srv-consulting',
    slug: 'it-consulting-and-technology-solutions',
    name: 'IT Consulting and Technology Solutions',
    shortDescription:
      'Strategic technology advisory, digital transformation roadmaps, software architecture planning, and technical problem-solving.',
    iconName: 'Compass',
    highlights: [
      'Technology Consultation',
      'Digital Transformation Guidance',
      'Software Architecture Planning',
      'Technical Problem-Solving',
      'Technology Strategy & Audits',
    ],
    introduction:
      'Making the right architectural and tooling decisions early saves months of costly rework. QineSystems partners with leadership teams to chart clear, pragmatic technology roadmaps.',
    problemsAddressed: [
      'Unclear technical roadmap or stalled software initiatives',
      'Scaling bottlenecks, technical debt, and vendor lock-in',
      'Need for objective technical due diligence before major investments',
    ],
    offerings: [
      'Digital Transformation Strategy',
      'Software Architecture & Stack Selection',
      'Codebase, Security & Performance Audits',
      'Technical Project Scoping & Feasibility Studies',
    ],
    benefits: [
      'Clear, actionable engineering roadmaps aligned with business goals',
      'Reduced technical risk before committing full build budgets',
      'Objective guidance from experienced systems architects',
    ],
    deliverables: [
      'Technology assessment & architecture blueprint',
      'Phased implementation roadmap & cost estimation',
      'Risk register and vendor/stack recommendations',
    ],
    relevantProjectSlugs: ['nexus-ops-platform'],
    faqs: [
      {
        question: 'Can we engage QineSystems for consulting before committing to a full build?',
        answer:
          'Absolutely. Many clients begin with a focused architecture and discovery engagement to validate scope, timeline, and technical approach.',
      },
    ],
  },
];
