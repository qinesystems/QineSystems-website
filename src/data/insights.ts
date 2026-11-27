export type InsightCategory =
  | 'Technology Insights'
  | 'Software Development'
  | 'Artificial Intelligence'
  | 'Cybersecurity'
  | 'Company Updates'
  | 'Educational Articles';

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  category: InsightCategory;
  author: string;
  authorRole: string;
  publishedAt: string;
  readingTime: string;
  featured: boolean;
  featuredImage: string;
  excerpt: string;
  content: string[];
}

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  'Technology Insights',
  'Software Development',
  'Artificial Intelligence',
  'Cybersecurity',
  'Company Updates',
  'Educational Articles',
];

export const INITIAL_ARTICLES: ArticleItem[] = [
  {
    id: 'art-1',
    slug: 'architecting-reliable-ai-systems-for-business',
    title: 'Architecting Reliable AI Systems for Real-World Business Operations',
    category: 'Artificial Intelligence',
    author: 'QineSystems Engineering Team',
    authorRole: 'AI & Systems Architecture',
    publishedAt: '2026-11-18',
    readingTime: '6 min read',
    featured: true,
    featuredImage: '/images/hero-tech.jpg',
    excerpt:
      'Why production AI requires grounded retrieval, deterministic guardrails, and human-in-the-loop workflows rather than isolated prompt demos.',
    content: [
      'Many organizations experiment with generative AI prototypes only to discover a wide gap between an impressive demo and a dependable production system. In real business operations, accuracy, auditability, and data privacy are non-negotiable.',
      'At QineSystems, we approach AI integration as a systems engineering discipline. Rather than treating language models as autonomous decision-makers, we embed them within structured workflows backed by verified knowledge bases (Retrieval-Augmented Generation) and strict schema validation.',
      'Key principles we apply in every AI engagement include: isolating tenant data, enforcing source citations on every synthesized answer, logging confidence scores, and designing seamless human escalation paths for edge cases.',
      'When built with these guardrails, AI becomes a practical force multiplier—accelerating document triage, technical search, and operational reporting while keeping organizations in full control.',
    ],
  },
  {
    id: 'art-2',
    slug: 'modern-frontend-foundations-why-fundamentals-still-win',
    title: 'Modern Frontend Engineering: Why Core Fundamentals Still Win',
    category: 'Software Development',
    author: 'Dawit Mekonnen',
    authorRole: 'Lead Frontend Architect',
    publishedAt: '2026-11-10',
    readingTime: '5 min read',
    featured: true,
    featuredImage: '/images/project-platform.jpg',
    excerpt:
      'Frameworks evolve rapidly, but semantic HTML, CSS layout mastery, JavaScript fluency, and disciplined Git workflows remain the bedrock of great software.',
    content: [
      'Every year brings new frontend tooling, meta-frameworks, and build optimizers. Yet the engineers who consistently ship fast, accessible, and maintainable interfaces share one trait: deep command of core web fundamentals.',
      'Semantic HTML ensures accessibility and search clarity out of the box. Modern CSS Grid and Flexbox eliminate fragile layout hacks. Clean TypeScript and JavaScript state management prevent subtle UI bugs before they reach production.',
      'This exact philosophy shapes both our client engineering standards and the curriculum at QineSystems Academy, where our Frontend Development track anchors students in HTML, CSS, JavaScript, and Git & GitHub before layering advanced ecosystems.',
    ],
  },
  {
    id: 'art-3',
    slug: 'qinesystems-academy-launches-frontend-cohort-and-roadmaps',
    title: 'QineSystems Academy Launches Interactive Engineering Roadmaps & Frontend Cohort',
    category: 'Company Updates',
    author: 'QineSystems Editorial',
    authorRole: 'Company Announcement',
    publishedAt: '2026-11-04',
    readingTime: '4 min read',
    featured: false,
    featuredImage: '/images/academy-studio.jpg',
    excerpt:
      'Introducing structured career roadmaps and our flagship Frontend Development cohort designed for practical, project-based mastery.',
    content: [
      'We are pleased to announce the latest expansion of QineSystems Academy, our professional technology education division.',
      'Visitors can now explore interactive engineering roadmaps across Absolute Beginners, Frontend, Backend, Full-Stack, Python, AI, and Cybersecurity—giving aspiring and practicing technologists a clear, structured view of the skills required in modern industry.',
      'Registration is officially open for our Frontend Development track covering HTML, CSS, JavaScript, and Git & GitHub, with Backend, Full-Stack, Python, and SQL cohorts scheduled for upcoming releases.',
    ],
  },
  {
    id: 'art-4',
    slug: 'zero-trust-api-design-essentials',
    title: 'Zero-Trust API Design Essentials for Growing Web Platforms',
    category: 'Cybersecurity',
    author: 'Selamawit Tadesse',
    authorRole: 'Security & Cloud Lead',
    publishedAt: '2026-10-27',
    readingTime: '7 min read',
    featured: false,
    featuredImage: '/images/hero-tech.jpg',
    excerpt:
      'Practical security controls every engineering team should enforce at the API boundary—from least-privilege tokens to rate limiting and audit trails.',
    content: [
      'As web applications grow into interconnected platforms, the API layer becomes the primary security perimeter. Relying solely on network firewalls is no longer sufficient.',
      'A zero-trust API posture assumes every request must be explicitly authenticated, authorized at the resource level, and validated against strict schemas.',
      'At QineSystems, we bake rate limiting, short-lived tokens, encrypted transport, and immutable audit logs directly into the foundation of every web application we deliver.',
    ],
  },
  {
    id: 'art-5',
    slug: 'choosing-between-custom-software-and-saas',
    title: 'Custom Software vs. Off-the-Shelf SaaS: A Practical Decision Framework',
    category: 'Technology Insights',
    author: 'QineSystems Advisory',
    authorRole: 'IT Consulting Practice',
    publishedAt: '2026-10-15',
    readingTime: '5 min read',
    featured: false,
    featuredImage: '/images/project-platform.jpg',
    excerpt:
      'How growing organizations can evaluate when standard SaaS tools are enough—and when tailored software becomes a strategic advantage.',
    content: [
      'Off-the-shelf SaaS tools are an excellent starting point for standardized functions like email or basic accounting. However, when core operational workflows are forced to bend around rigid software limitations, hidden costs accumulate rapidly.',
      'Custom software makes strategic sense when your workflow is a competitive differentiator, when per-seat SaaS licensing scales faster than revenue, or when data integration across legacy systems becomes brittle.',
      'Through our IT Consulting practice, QineSystems helps leadership teams run clear build-vs-buy assessments before committing engineering budgets.',
    ],
  },
  {
    id: 'art-6',
    slug: 'git-and-github-workflow-guide-for-teams',
    title: 'Clean Git & GitHub Workflows: Branching, Reviews, and Release Discipline',
    category: 'Educational Articles',
    author: 'Dawit Mekonnen',
    authorRole: 'Lead Frontend Architect',
    publishedAt: '2026-10-03',
    readingTime: '6 min read',
    featured: false,
    featuredImage: '/images/academy-studio.jpg',
    excerpt:
      'A practical guide to atomic commits, pull request reviews, and branch hygiene for collaborative software teams.',
    content: [
      'Version control is the backbone of collaborative software engineering. Yet many teams struggle with merge conflicts, unclear commit histories, and unreviewed production changes.',
      'Adopting a clean feature-branch workflow—paired with descriptive commit messages and focused pull requests—transforms codebases into living documentation.',
      'In QineSystems Academy, Git and GitHub are taught hands-on from the very first module so learners build industry-ready collaboration habits early.',
    ],
  },
];
