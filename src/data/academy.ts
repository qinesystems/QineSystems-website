export type CourseCategory =
  | 'Software Development'
  | 'Databases'
  | 'Artificial Intelligence'
  | 'Cybersecurity';

export type CourseStatus =
  | 'Registration Open'
  | 'Upcoming'
  | 'Coming Soon'
  | 'Registration Closed'
  | 'Currently Running'
  | 'Completed';

export interface CourseModule {
  title: string;
  summary: string;
  topics: string[];
}

export interface CourseItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  category: CourseCategory;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  format: string;
  instructorId: string;
  price: string;
  upcomingStartDate: string;
  registrationDeadline?: string;
  cohortName: string;
  enrollmentStatus: CourseStatus;
  targetAudience: string;
  learningObjectives: string[];
  coreModules?: CourseModule[];
  curriculum: string[];
  weeklySchedule: string;
  prerequisites: string;
  teachingApproach: string[];
  practicalAssignments: string[];
  projects: string[];
  liveSessionInfo: string;
  paymentDetails: string;
  faqs: { question: string; answer: string }[];
}

export interface RoadmapTopic {
  id: string;
  name: string;
  explanation: string;
  importance: string;
  essential: boolean;
  resources: { label: string; url: string; free: boolean }[];
  practiceSuggestion: string;
}

export interface RoadmapStage {
  id: string;
  stageNumber: number;
  title: string;
  summary: string;
  checkpoint: string;
  projectSuggestion?: string;
  topics: RoadmapTopic[];
}

export interface RoadmapTrack {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  intendedAudience: string;
  difficulty: 'Beginner' | 'Beginner to Intermediate' | 'Intermediate' | 'All Levels';
  prerequisites: string;
  estimatedDuration: string;
  expectedOutcomes: string[];
  recommendedTools: string[];
  commonMistakes: string[];
  relatedRoadmaps: string[];
  relatedCourseSlug?: string;
  published: boolean;
  stages: RoadmapStage[];
}

export interface InstructorProfile {
  id: string;
  name: string;
  role: string;
  background: string;
  skills: string[];
  experience: string;
  specialization: string;
  avatarInitials: string;
  avatarUrl?: string;
  portfolioUrl: string;
}

export interface CohortItem {
  id: string;
  name: string;
  courseId: string;
  courseTitle: string;
  registrationPeriod: string;
  startDate: string;
  endDate: string;
  instructorName: string;
  capacity: number;
  enrolledCount: number;
  schedule: string;
  fee: string;
  status: 'Registration Open' | 'Upcoming' | 'Currently Running' | 'Completed';
}

export interface CertificateRecord {
  id: string;
  certificateId: string;
  studentName: string;
  courseTitle: string;
  certificateType: string;
  issueDate: string;
  issuingOrganization: string;
  authorizedSignatory: string;
  status: 'VALID' | 'REVOKED';
}

export const COURSE_CATEGORIES: CourseCategory[] = [
  'Software Development',
  'Databases',
  'Artificial Intelligence',
  'Cybersecurity',
];

export const ACADEMY_INSTRUCTORS: InstructorProfile[] = [
  {
    id: 'inst-1',
    name: 'Dawit Mekonnen',
    role: 'Lead Frontend Architect & Academy Director',
    background:
      '7+ years architecting production web applications, design systems, and mentoring software engineering cohorts.',
    skills: ['HTML5', 'CSS3', 'JavaScript / TypeScript', 'React', 'Git & GitHub'],
    experience: '7+ Years Industry & Mentorship',
    specialization: 'Frontend Engineering & Web Architecture',
    avatarInitials: 'DM',
    portfolioUrl: 'https://github.com/qinesystems',
  },
  {
    id: 'inst-2',
    name: 'Abenezer Kebede',
    role: 'Principal Systems & AI Architect',
    background:
      'Systems engineer focused on scalable backend architectures, Python services, databases, and applied AI systems.',
    skills: ['Python', 'Node.js', 'PostgreSQL', 'System Design', 'Applied AI'],
    experience: '8+ Years Enterprise Engineering',
    specialization: 'Backend, Full-Stack & AI Systems',
    avatarInitials: 'AK',
    portfolioUrl: 'https://github.com/qinesystems',
  },
  {
    id: 'inst-3',
    name: 'Selamawit Tadesse',
    role: 'Lead Security & Cloud Engineer',
    background:
      'Security specialist guiding teams on network defense, web application security, and cloud hardening.',
    skills: ['Network Security', 'Web Security', 'Linux', 'Cloud Infrastructure', 'AppSec'],
    experience: '6+ Years Cybersecurity & Cloud',
    specialization: 'Cybersecurity & Resilient Infrastructure',
    avatarInitials: 'ST',
    portfolioUrl: 'https://github.com/qinesystems',
  },
];

// Helper to create concise structured topics
function t(
  id: string,
  name: string,
  explanation: string,
  importance: string,
  practiceSuggestion: string,
  essential = true,
  resourceLabel = 'MDN / Official Docs',
  resourceUrl = 'https://developer.mozilla.org'
): RoadmapTopic {
  return {
    id,
    name,
    explanation,
    importance,
    essential,
    resources: [{ label: resourceLabel, url: resourceUrl, free: true }],
    practiceSuggestion,
  };
}

export const INITIAL_ROADMAPS: RoadmapTrack[] = [
  {
    id: 'rm-beginners',
    slug: 'absolute-beginner',
    name: 'Absolute Beginner Roadmap',
    tagline: 'Never written a line of code? Start here with clear, unhurried foundations.',
    description:
      'Designed specifically for newcomers with zero prior programming experience. Introduces how technology works, foundational programming logic, specialization choices, and practical starter habits without overwhelming jargon.',
    intendedAudience: 'Complete beginners, career switchers, and newcomers to software engineering',
    difficulty: 'Beginner',
    prerequisites: 'Basic computer literacy and curiosity to learn',
    estimatedDuration: '6–8 Weeks (Estimated)',
    expectedOutcomes: [
      'Understand how websites, apps, and programming languages work',
      'Write simple programs using variables, conditions, loops, and functions',
      'Use a code editor, terminal, and Git/GitHub basics confidently',
      'Choose a clear specialization track (Frontend, Backend, Python, AI, or Cybersecurity)',
    ],
    recommendedTools: ['VS Code', 'Modern Web Browser (Chrome/Firefox)', 'Git & GitHub'],
    commonMistakes: [
      'Jumping straight into complex frameworks before learning basic programming logic',
      'Watching tutorials passively without typing and testing code yourself',
      'Trying to memorize syntax instead of understanding problem-solving steps',
    ],
    relatedRoadmaps: ['Frontend Developer Roadmap', 'Python Developer Roadmap'],
    relatedCourseSlug: 'frontend-development',
    published: true,
    stages: [
      {
        id: 'ab-s1',
        stageNumber: 1,
        title: 'Understanding Technology',
        summary: 'Demystify how software, websites, and developer tools work together.',
        checkpoint: 'Explain what happens when you type a URL and open a website.',
        topics: [
          t('ab-1-1', 'What is Programming & Software Development?', 'Giving precise step-by-step instructions to a computer to solve problems and build useful tools.', 'Forms the mental model for everything you will build.', 'Write down the step-by-step algorithm for making tea or logging into an app.'),
          t('ab-1-2', 'How Websites & Applications Work', 'Understanding clients (browsers), servers, HTTP requests, and responses.', 'Helps you see where frontend, backend, and databases fit.', 'Open Browser DevTools Network tab on any website and observe requests.'),
          t('ab-1-3', 'Installing Basic Development Tools', 'Setting up VS Code, organizing project folders, and using basic terminal commands.', 'Creates a clean, professional workspace from day one.', 'Create a folder via terminal and open it in VS Code.'),
        ],
      },
      {
        id: 'ab-s2',
        stageNumber: 2,
        title: 'Programming Foundations',
        summary: 'Core building blocks shared across almost every programming language.',
        checkpoint: 'Write a small program that takes input, makes a decision, and loops.',
        projectSuggestion: 'Simple Number Guessing Game or Unit Converter',
        topics: [
          t('ab-2-1', 'Variables, Data Types & Operators', 'Storing text, numbers, and booleans and performing calculations or comparisons.', 'Every program stores and transforms data.', 'Create variables for a user profile and print formatted output.'),
          t('ab-2-2', 'Conditions & Loops', 'Using if/else branches to make decisions and loops to repeat tasks cleanly.', 'Enables dynamic logic instead of static scripts.', 'Write a loop that prints even numbers from 1 to 50.'),
          t('ab-2-3', 'Functions & Basic Problem-Solving', 'Grouping reusable logic into named functions and breaking big problems into small steps.', 'Essential for writing readable, maintainable code.', 'Write a function that calculates a discounted price.'),
        ],
      },
      {
        id: 'ab-s3',
        stageNumber: 3,
        title: 'Choosing a Direction',
        summary: 'Explore the major technology specializations and pick your primary path.',
        checkpoint: 'Select one primary specialization roadmap to pursue next.',
        topics: [
          t('ab-3-1', 'Frontend vs. Backend vs. Full-Stack', 'Visual user interfaces (Frontend) vs. server logic & databases (Backend) vs. combining both.', 'Prevents aimless switching between unrelated tutorials.', 'Compare 3 job descriptions for Frontend and Backend roles.'),
          t('ab-3-2', 'Python, AI & Cybersecurity Paths', 'Automation and data/AI engineering with Python, or protecting systems in Cybersecurity.', 'Helps align your interests with market demand.', 'Read the overview of our Python, AI, and Cybersecurity roadmaps.'),
        ],
      },
      {
        id: 'ab-s4',
        stageNumber: 4,
        title: 'Learning Through Practice',
        summary: 'Build muscle memory through small exercises, Git, and your first portfolio.',
        checkpoint: 'Push your first beginner project to a public GitHub repository.',
        projectSuggestion: 'Personal Bio & Links Webpage on GitHub Pages',
        topics: [
          t('ab-4-1', 'Small Exercises & Beginner Projects', 'Applying concepts immediately in 30–60 minute mini-builds.', 'Active recall cements programming syntax far faster than reading.', 'Complete 5 small logic challenges without looking at solutions first.'),
          t('ab-4-2', 'Git, GitHub & Personal Portfolio', 'Saving code history with Git commits and publishing a simple starter portfolio.', 'Demonstrates real progress to instructors and future collaborators.', 'Initialize a Git repo, commit 3 changes, and push to GitHub.'),
        ],
      },
      {
        id: 'ab-s5',
        stageNumber: 5,
        title: 'Moving Forward',
        summary: 'Transition smoothly into your chosen specialization roadmap or Academy cohort.',
        checkpoint: 'Enroll in or begin Stage 1 of your chosen specialization.',
        topics: [
          t('ab-5-1', 'Selecting Your Specialization Roadmap', 'Following a structured path (e.g., Frontend Development) with clear weekly goals.', 'Consistency over 10–12 weeks produces job-ready fundamentals.', 'Review the QineSystems Frontend Development course syllabus.'),
        ],
      },
    ],
  },
  {
    id: 'rm-frontend',
    slug: 'frontend',
    name: 'Frontend Developer Roadmap',
    tagline: 'Master HTML, CSS, JavaScript, Git & GitHub, and modern component architecture.',
    description:
      'A complete progression from web fundamentals and semantic HTML/CSS to JavaScript interactivity, version control, React/TypeScript, and deployment.',
    intendedAudience: 'Beginners and aspiring web interface engineers',
    difficulty: 'Beginner to Intermediate',
    prerequisites: 'Basic computer usage (or Absolute Beginner Roadmap)',
    estimatedDuration: '12–16 Weeks (Estimated)',
    expectedOutcomes: [
      'Build responsive, accessible websites using semantic HTML5 and modern CSS',
      'Create interactive browser applications with JavaScript and Fetch APIs',
      'Collaborate cleanly using Git branches and GitHub pull requests',
      'Progress into TypeScript, React, and production deployment',
    ],
    recommendedTools: ['VS Code', 'Chrome DevTools', 'Git & GitHub', 'Node.js / npm'],
    commonMistakes: [
      'Skipping CSS Flexbox/Grid fundamentals and relying purely on copy-pasted snippets',
      'Jumping into React before understanding JavaScript DOM events and async Fetch',
      'Neglecting accessibility (semantic tags, contrast, keyboard navigation)',
    ],
    relatedRoadmaps: ['Absolute Beginner Roadmap', 'Full-Stack Developer Roadmap'],
    relatedCourseSlug: 'frontend-development',
    published: true,
    stages: [
      {
        id: 'fe-s1',
        stageNumber: 1,
        title: 'Web Fundamentals',
        summary: 'Understand browsers, HTTP/HTTPS, domains, and hosting.',
        checkpoint: 'Inspect HTTP status codes and headers in Chrome DevTools.',
        topics: [
          t('fe-1-1', 'How the Internet & Websites Work', 'DNS lookup, HTTP/HTTPS requests, and how browsers render HTML/CSS/JS.', 'Foundational knowledge for debugging network and loading issues.', 'Trace a webpage load in DevTools Network panel.'),
        ],
      },
      {
        id: 'fe-s2',
        stageNumber: 2,
        title: 'HTML — Structure & Semantics',
        summary: 'Author clean, accessible document structures.',
        checkpoint: 'Build a multi-section semantic page with forms and proper heading hierarchy.',
        topics: [
          t('fe-2-1', 'Semantic HTML, Forms & Accessibility', 'Using header, nav, main, section, forms, labels, and ARIA basics.', 'Improves SEO, screen-reader usability, and maintainability.', 'Build an accessible registration form using native HTML5 validation.'),
        ],
      },
      {
        id: 'fe-s3',
        stageNumber: 3,
        title: 'CSS — Layout & Responsive Design',
        summary: 'Style interfaces with Flexbox, CSS Grid, and responsive media queries.',
        checkpoint: 'Recreate a responsive 3-column landing layout that adapts to mobile.',
        projectSuggestion: 'Responsive Corporate Landing Page',
        topics: [
          t('fe-3-1', 'Box Model, Flexbox & CSS Grid', 'Mastering spacing, alignment, and two-dimensional page layouts.', 'Solves 95% of real-world layout challenges cleanly.', 'Build a responsive card grid using CSS Grid and Flexbox.'),
          t('fe-3-2', 'Responsive Design & Transitions', 'Mobile-first breakpoints, fluid typography, and subtle UI transitions.', 'Ensures your sites look sharp on phones, tablets, and desktops.', 'Test your page at 375px, 768px, and 1280px viewports.'),
        ],
      },
      {
        id: 'fe-s4',
        stageNumber: 4,
        title: 'JavaScript — Interactivity & APIs',
        summary: 'Bring pages to life with DOM manipulation, events, and async data.',
        checkpoint: 'Fetch live JSON data from an API and render it dynamically.',
        projectSuggestion: 'Interactive Task Manager or Weather Dashboard',
        topics: [
          t('fe-4-1', 'Core JavaScript, DOM & Events', 'Variables, functions, arrays/objects, querySelector, and event listeners.', 'Turns static pages into interactive web applications.', 'Build a live filterable search list with vanilla JavaScript.'),
          t('fe-4-2', 'Asynchronous JS & Fetch API', 'Promises, async/await, and handling API responses and errors.', 'Connects frontend interfaces to real backend data.', 'Fetch and display public API data with loading and error states.'),
        ],
      },
      {
        id: 'fe-s5',
        stageNumber: 5,
        title: 'Version Control (Git & GitHub)',
        summary: 'Track changes, branch safely, and collaborate via pull requests.',
        checkpoint: 'Create a feature branch, commit changes, and merge a PR on GitHub.',
        topics: [
          t('fe-5-1', 'Git Repositories, Commits & Branches', 'Init, status, add, commit, branch, merge, and resolving conflicts.', 'Standard requirement in every professional software team.', 'Practice branching and merging on a sample repository.'),
        ],
      },
      {
        id: 'fe-s6',
        stageNumber: 6,
        title: 'Modern Frontend Development',
        summary: 'Scale into package managers, TypeScript, and React components.',
        checkpoint: 'Build a multi-view React + TypeScript app.',
        topics: [
          t('fe-6-1', 'npm, TypeScript & React Components', 'Reusable UI components, props, state, hooks, and type safety.', 'Industry standard for modern web applications.', 'Convert a vanilla JS widget into a typed React component.', false),
        ],
      },
      {
        id: 'fe-s7',
        stageNumber: 7,
        title: 'Practical Projects & Portfolio',
        summary: 'Consolidate skills into polished portfolio pieces.',
        checkpoint: 'Complete 3 deployed frontend projects.',
        projectSuggestion: 'Complete Personal Portfolio + API Web App',
        topics: [
          t('fe-7-1', 'Portfolio & Real-World UI Builds', 'Combining clean design, responsiveness, and interactive logic.', 'Proves practical capability to clients and employers.', 'Deploy your portfolio live and document each project in README.md.'),
        ],
      },
      {
        id: 'fe-s8',
        stageNumber: 8,
        title: 'Deployment & Career Preparation',
        summary: 'Ship to production, audit code quality, and prepare for interviews.',
        checkpoint: 'Pass a Lighthouse audit and review common frontend interview questions.',
        topics: [
          t('fe-8-1', 'Deployment, Code Quality & Interviews', 'Static/CDN hosting, performance optimization, and technical communication.', 'Bridges the gap from learner to practicing engineer.', 'Deploy a site and run a Lighthouse performance & accessibility check.'),
        ],
      },
    ],
  },
  {
    id: 'rm-backend',
    slug: 'backend',
    name: 'Backend Developer Roadmap',
    tagline: 'Engineer APIs, relational databases, authentication, and reliable server systems.',
    description:
      'Covers server-side programming, HTTP APIs, SQL/PostgreSQL data modeling, authentication, security, testing, and cloud deployment.',
    intendedAudience: 'Learners with basic programming familiarity aiming for server-side engineering',
    difficulty: 'Intermediate',
    prerequisites: 'Basic programming logic (variables, functions, loops)',
    estimatedDuration: '12–16 Weeks (Estimated)',
    expectedOutcomes: [
      'Design and build structured RESTful APIs in Node.js or Python',
      'Model relational databases and write efficient SQL queries',
      'Implement secure authentication, authorization, and error handling',
    ],
    recommendedTools: ['Node.js or Python', 'PostgreSQL', 'Postman / Insomnia', 'Docker'],
    commonMistakes: [
      'Neglecting input validation and proper HTTP status codes',
      'Writing N+1 database queries without understanding indexes or joins',
      'Storing plaintext passwords or committing API secrets to Git',
    ],
    relatedRoadmaps: ['Full-Stack Developer Roadmap', 'Python Developer Roadmap'],
    relatedCourseSlug: 'backend-development',
    published: true,
    stages: [
      {
        id: 'be-s1',
        stageNumber: 1,
        title: 'Programming & Backend Foundations',
        summary: 'Data structures, client-server architecture, HTTP methods, and APIs.',
        checkpoint: 'Explain GET, POST, PUT, PATCH, DELETE and common status codes.',
        topics: [
          t('be-1-1', 'Client-Server, HTTP & REST Concepts', 'Request/response lifecycle, headers, JSON payloads, and status codes.', 'Core protocol behind all web and mobile backends.', 'Test public REST endpoints using curl or Postman.'),
        ],
      },
      {
        id: 'be-s2',
        stageNumber: 2,
        title: 'Backend Language & Databases (SQL)',
        summary: 'Choose Node.js or Python and master relational databases with PostgreSQL/MySQL.',
        checkpoint: 'Design a normalized 3-table schema with foreign keys and JOIN queries.',
        topics: [
          t('be-2-1', 'Node.js / Python Server Programming', 'Routing, middleware, environment variables, and clean service layers.', 'Powers business logic and integrations.', 'Build a basic Express or FastAPI server with 3 routes.'),
          t('be-2-2', 'Relational Databases & SQL', 'Tables, primary/foreign keys, JOINs, indexes, and transactions.', 'Reliable data persistence is the heart of backend systems.', 'Write SQL queries to aggregate orders per customer.'),
        ],
      },
      {
        id: 'be-s3',
        stageNumber: 3,
        title: 'Auth, Security, Testing & Deployment',
        summary: 'Protect endpoints, write integration tests, and deploy cleanly.',
        checkpoint: 'Deploy a tested CRUD + Auth API with environment configuration.',
        projectSuggestion: 'Authenticated Task & Inventory REST API',
        topics: [
          t('be-3-1', 'Authentication, Authorization & Security', 'Password hashing (bcrypt/argon2), JWT/sessions, RBAC, and validation.', 'Prevents unauthorized data access and common vulnerabilities.', 'Implement login + protected route middleware.'),
          t('be-3-2', 'Testing, Caching & Production Deployment', 'Automated API tests, Redis caching basics, Docker, and log monitoring.', 'Ensures confidence when shipping updates.', 'Write integration tests for your auth and CRUD endpoints.'),
        ],
      },
    ],
  },
  {
    id: 'rm-fullstack',
    slug: 'fullstack',
    name: 'Full-Stack Developer Roadmap',
    tagline: 'Combine frontend interfaces, backend APIs, databases, and cloud deployment.',
    description:
      'A unified path taking you from HTML/CSS/JS and React through backend APIs, SQL databases, full-stack integration, and production deployment.',
    intendedAudience: 'Aspiring product engineers building complete end-to-end applications',
    difficulty: 'Intermediate',
    prerequisites: 'Basic web or programming fundamentals',
    estimatedDuration: '20–24 Weeks (Estimated)',
    expectedOutcomes: [
      'Architect and ship complete full-stack web applications solo',
      'Connect React/TypeScript frontends to authenticated PostgreSQL APIs',
      'Manage full-stack deployments, environment configs, and CI/CD',
    ],
    recommendedTools: ['TypeScript', 'React', 'Node.js / Express', 'PostgreSQL', 'Git & Docker'],
    commonMistakes: [
      'Trying to learn every frontend and backend framework simultaneously',
      'Skipping type contracts and validation between client and server',
    ],
    relatedRoadmaps: ['Frontend Developer Roadmap', 'Backend Developer Roadmap'],
    relatedCourseSlug: 'fullstack-development',
    published: true,
    stages: [
      {
        id: 'fs-s1',
        stageNumber: 1,
        title: 'Frontend Foundations & Git',
        summary: 'Web fundamentals, HTML, CSS, JavaScript, Git/GitHub, and React.',
        checkpoint: 'Build a responsive React UI.',
        topics: [
          t('fs-1-1', 'HTML, CSS, JavaScript & React', 'Mastering UI structure, styling, state, and Git collaboration.', 'Forms the user-facing half of full-stack products.', 'Build a multi-page React frontend with clean routing.'),
        ],
      },
      {
        id: 'fs-s2',
        stageNumber: 2,
        title: 'Backend APIs & SQL Databases',
        summary: 'Server programming, REST APIs, PostgreSQL, and authentication.',
        checkpoint: 'Connect your API to PostgreSQL with user auth.',
        topics: [
          t('fs-2-1', 'Backend Services & PostgreSQL', 'Modeling tables, building CRUD endpoints, and securing routes.', 'Powers persistent multi-user data.', 'Build an authenticated backend API.'),
        ],
      },
      {
        id: 'fs-s3',
        stageNumber: 3,
        title: 'Full-Stack Integration & Deployment',
        summary: 'End-to-end communication, error handling, hosting, and capstone delivery.',
        checkpoint: 'Deploy a live full-stack management platform.',
        projectSuggestion: 'Full-Stack Client & Project Management System',
        topics: [
          t('fs-3-1', 'Integration, Hosting & Capstone', 'Connecting UI to APIs, CORS, env configs, and production hosting.', 'Demonstrates true end-to-end engineering ownership.', 'Deploy both frontend and backend and verify end-to-end flows.'),
        ],
      },
    ],
  },
  {
    id: 'rm-python',
    slug: 'python',
    name: 'Python Developer Roadmap',
    tagline: 'Versatile programming for automation, backend web APIs, and data/AI.',
    description:
      'Step-by-step Python mastery from syntax and data structures to OOP, testing, virtual environments, and specialized tracks.',
    intendedAudience: 'Beginners, automation builders, and aspiring backend or AI engineers',
    difficulty: 'Beginner to Intermediate',
    prerequisites: 'None (starts from programming fundamentals)',
    estimatedDuration: '10–14 Weeks (Estimated)',
    expectedOutcomes: [
      'Write clean, modular Python code using OOP and standard libraries',
      'Manage virtual environments, packages, and automated tests with pytest',
      'Build automation scripts, CLI utilities, or FastAPI web services',
    ],
    recommendedTools: ['Python 3.12+', 'VS Code', 'venv / uv', 'pytest', 'Git'],
    commonMistakes: [
      'Installing packages globally instead of using virtual environments',
      'Ignoring exception handling and automated unit tests',
    ],
    relatedRoadmaps: ['Artificial Intelligence Roadmap', 'Backend Developer Roadmap'],
    relatedCourseSlug: 'python-programming',
    published: true,
    stages: [
      {
        id: 'py-s1',
        stageNumber: 1,
        title: 'Python Basics & Data Structures',
        summary: 'Syntax, variables, conditions, loops, functions, lists, dicts, sets, and tuples.',
        checkpoint: 'Build a CLI calculator and contact book.',
        topics: [
          t('py-1-1', 'Syntax, Control Flow & Collections', 'Mastering Pythonic loops, comprehensions, dictionaries, and functions.', 'Core fluency required for any Python specialization.', 'Write a script that counts word frequencies in a text file.', true, 'Python Docs', 'https://docs.python.org/3/tutorial/'),
        ],
      },
      {
        id: 'py-s2',
        stageNumber: 2,
        title: 'Intermediate Python & Engineering Practices',
        summary: 'File handling, exceptions, OOP, virtual environments, Git, and pytest.',
        checkpoint: 'Write a tested OOP Python module inside a clean virtual environment.',
        topics: [
          t('py-2-1', 'OOP, Exceptions, venv & Testing', 'Classes, inheritance, try/except, pip/venv, and pytest unit tests.', 'Turns hobby scripts into reliable software.', 'Create a file-organizer tool with unit tests.'),
        ],
      },
      {
        id: 'py-s3',
        stageNumber: 3,
        title: 'Specialization & Practical Projects',
        summary: 'Branch into Backend (FastAPI/Django), Automation, or Data Science / AI.',
        checkpoint: 'Ship a database-backed FastAPI service or automation pipeline.',
        projectSuggestion: 'Automated CSV/API Reporting Tool or FastAPI Service',
        topics: [
          t('py-3-1', 'Backend APIs, Automation or Data/AI', 'Choosing your Python focus and building a real-world capstone.', 'Aligns your Python skills with career opportunities.', 'Build a FastAPI endpoint connected to SQLite/PostgreSQL.'),
        ],
      },
    ],
  },
  {
    id: 'rm-ai',
    slug: 'artificial-intelligence',
    name: 'Artificial Intelligence Roadmap',
    tagline: 'From Python and math foundations to Machine Learning, Deep Learning, and LLMs.',
    description:
      'A grounded progression covering Python, essential linear algebra/probability, NumPy/Pandas, Scikit-learn, neural networks, and modern LLM/RAG applications.',
    intendedAudience: 'Developers and technical learners entering AI and Machine Learning',
    difficulty: 'Intermediate',
    prerequisites: 'Python programming fundamentals',
    estimatedDuration: '16–20 Weeks (Estimated)',
    expectedOutcomes: [
      'Clean, analyze, and visualize datasets using NumPy and Pandas',
      'Train and evaluate supervised/unsupervised ML models with Scikit-learn',
      'Build grounded AI applications using modern LLM APIs and RAG',
    ],
    recommendedTools: ['Python', 'Jupyter / VS Code', 'NumPy & Pandas', 'Scikit-learn', 'PyTorch'],
    commonMistakes: [
      'Training models on uncleaned or leaking datasets without proper train/test splits',
      'Deploying LLM wrappers without evaluation benchmarks or citation guardrails',
    ],
    relatedRoadmaps: ['Python Developer Roadmap'],
    relatedCourseSlug: 'ai-and-machine-learning',
    published: true,
    stages: [
      {
        id: 'ai-s1',
        stageNumber: 1,
        title: 'Python, Math & Data Foundations',
        summary: 'Python fluency, linear algebra, probability, statistics, NumPy, and Pandas.',
        checkpoint: 'Clean a messy CSV dataset and produce summary visualizations.',
        topics: [
          t('ai-1-1', 'Math Foundations & Data Handling', 'Vectors/matrices, probability distributions, Pandas DataFrames, and data cleaning.', 'Garbage in, garbage out—data quality drives model accuracy.', 'Clean and visualize a public tabular dataset in Jupyter.'),
        ],
      },
      {
        id: 'ai-s2',
        stageNumber: 2,
        title: 'Machine Learning & Deep Learning',
        summary: 'Supervised/unsupervised learning, evaluation metrics, and neural networks.',
        checkpoint: 'Train and evaluate a classification model with Scikit-learn.',
        topics: [
          t('ai-2-1', 'Scikit-Learn, Neural Networks & Evaluation', 'Regression, trees, precision/recall, and PyTorch/TensorFlow basics.', 'Core toolkit for predictive modeling.', 'Build a customer churn or housing price predictor.'),
        ],
      },
      {
        id: 'ai-s3',
        stageNumber: 3,
        title: 'Modern AI, LLMs & Applied Projects',
        summary: 'NLP, Computer Vision, Large Language Models, embeddings, and RAG apps.',
        checkpoint: 'Build a grounded Q&A assistant over custom documents.',
        projectSuggestion: 'Grounded Document Q&A AI Application',
        topics: [
          t('ai-3-1', 'LLMs, Generative AI & AI APIs', 'Embeddings, vector search, prompt engineering, and responsible AI guardrails.', 'High-demand skill for modern software products.', 'Build a small RAG prototype with source citations.'),
        ],
      },
    ],
  },
  {
    id: 'rm-cyber',
    slug: 'cybersecurity',
    name: 'Cybersecurity Roadmap',
    tagline: 'Defend networks, operating systems, and web applications ethically.',
    description:
      'Covers computer & networking fundamentals, Linux/Windows administration, scripting, CIA triad, web security, and defensive labs in authorized environments.',
    intendedAudience: 'Aspiring security analysts, sysadmins, and security-minded developers',
    difficulty: 'Beginner to Intermediate',
    prerequisites: 'Basic computer literacy',
    estimatedDuration: '14–18 Weeks (Estimated)',
    expectedOutcomes: [
      'Understand TCP/IP, DNS, HTTP/HTTPS, and network traffic analysis',
      'Navigate Linux permissions, processes, and shell scripting confidently',
      'Identify and remediate common web and system vulnerabilities ethically',
    ],
    recommendedTools: ['Linux (Ubuntu/Kali VM)', 'Wireshark', 'Nmap (Authorized Labs)', 'Python/Bash'],
    commonMistakes: [
      'Testing tools on unauthorized targets instead of controlled lab environments',
      'Skipping networking and OS fundamentals to chase flashy hacking tools',
    ],
    relatedRoadmaps: ['Backend Developer Roadmap', 'Python Developer Roadmap'],
    relatedCourseSlug: 'cybersecurity-fundamentals',
    published: true,
    stages: [
      {
        id: 'cy-s1',
        stageNumber: 1,
        title: 'Computer, Networking & OS Fundamentals',
        summary: 'IP, DNS, TCP/UDP, HTTP/HTTPS, Linux CLI, permissions, and Bash/Python scripting.',
        checkpoint: 'Configure Linux file permissions and inspect network connections.',
        topics: [
          t('cy-1-1', 'Networking & Linux Fundamentals', 'OSI/TCP-IP layers, ports, DNS, Linux shell, and process management.', 'You cannot defend a network or OS you do not understand.', 'Practice Linux permissions and trace DNS/TCP packets in a local VM.'),
        ],
      },
      {
        id: 'cy-s2',
        stageNumber: 2,
        title: 'Security Principles & Specializations',
        summary: 'CIA triad, encryption, auth, OWASP Top 10 web security, and defensive security.',
        checkpoint: 'Audit a sample vulnerable lab app for XSS and SQL injection.',
        topics: [
          t('cy-2-1', 'CIA Triad, Encryption & Web Security', 'Confidentiality, Integrity, Availability, TLS, and OWASP Top 10.', 'Core framework for securing modern digital systems.', 'Complete an authorized OWASP Juice Shop or TryHackMe starter lab.'),
        ],
      },
      {
        id: 'cy-s3',
        stageNumber: 3,
        title: 'Controlled Labs & Professional Defense',
        summary: 'Authorized practice environments, incident response, and risk assessment.',
        checkpoint: 'Write a structured vulnerability remediation & risk report.',
        projectSuggestion: 'Hardened Web Server & Security Assessment Report',
        topics: [
          t('cy-3-1', 'Authorized Labs, Incident Response & Hardening', 'Controlled defensive exercises, log auditing, and security documentation.', 'All security practice must remain strictly within authorized environments.', 'Document a server hardening checklist and incident response plan.'),
        ],
      },
    ],
  },
];

export const INITIAL_COURSES: CourseItem[] = [
  {
    id: 'crs-frontend',
    slug: 'frontend-development',
    title: 'Frontend Development',
    shortDescription:
      'Learn how to build modern, responsive and interactive websites from the ground up. Develop practical frontend skills through structured lessons, instructor guidance and real-world projects.',
    detailedDescription:
      'Our flagship professional training program designed to take you from core web foundations to building responsive, accessible, production-quality frontend interfaces and collaborating cleanly with Git and GitHub.',
    category: 'Software Development',
    level: 'Beginner',
    duration: '10 Weeks',
    format: 'Hybrid (Live Google Meet + Recorded Lessons + Telegram)',
    instructorId: 'inst-1',
    price: '4,500 ETB',
    upcomingStartDate: 'December 15, 2026',
    registrationDeadline: 'December 12, 2026',
    cohortName: 'Cohort 01 · Winter 2026',
    enrollmentStatus: 'Registration Open',
    targetAudience: 'Beginners, aspiring web developers, and designers transitioning into frontend code.',
    learningObjectives: [
      'Author semantic, accessible HTML5 structures, tables, and forms',
      'Build responsive layouts using CSS Flexbox, Grid, and transitions',
      'Write modular JavaScript (ES6+) for DOM manipulation and interactivity',
      'Collaborate professionally using Git branching, commits, and GitHub',
      'Deliver a personal webpage, landing page, interactive site, and final portfolio',
    ],
    coreModules: [
      {
        title: 'Module 1: HTML',
        summary: 'Semantic document architecture, accessibility landmarks, media, and structured forms.',
        topics: [
          'Introduction to web development',
          'HTML structure',
          'Elements and attributes',
          'Text and links',
          'Images and media',
          'Lists and tables',
          'Forms',
          'Semantic HTML',
        ],
      },
      {
        title: 'Module 2: CSS',
        summary: 'Modern layout systems, responsive breakpoints, typography, and visual polish.',
        topics: [
          'CSS fundamentals',
          'Selectors',
          'Colors and typography',
          'Box model',
          'Layout',
          'Flexbox',
          'CSS Grid',
          'Responsive design',
          'Transitions and animations',
        ],
      },
      {
        title: 'Module 3: JavaScript',
        summary: 'Core programming logic, DOM manipulation, events, and practical browser interactivity.',
        topics: [
          'Introduction to JavaScript',
          'Variables and data types',
          'Operators',
          'Conditions & Loops',
          'Functions',
          'Arrays and objects',
          'DOM manipulation',
          'Events & Practical interactivity',
        ],
      },
      {
        title: 'Module 4: Git and GitHub',
        summary: 'Industry version control, branching workflows, and publishing projects.',
        topics: [
          'Version control fundamentals',
          'Git installation and setup',
          'Repositories & Commits',
          'Branches',
          'GitHub',
          'Publishing projects',
          'Collaborative development basics',
        ],
      },
      {
        title: 'Module 5: Practical Projects',
        summary: 'Apply everything learned into four progressive portfolio deliverables.',
        topics: [
          'Personal webpage',
          'Responsive landing page',
          'Interactive website',
          'Final portfolio project',
        ],
      },
    ],
    curriculum: [
      'Module 1: HTML (Structure, Semantics, Forms, Tables & Media)',
      'Module 2: CSS (Box Model, Flexbox, CSS Grid, Responsive Design & Transitions)',
      'Module 3: JavaScript (Logic, Functions, Arrays/Objects, DOM & Events)',
      'Module 4: Git and GitHub (Repositories, Commits, Branches & Collaboration)',
      'Module 5: Practical Projects (Landing Page, Interactive Site & Final Portfolio)',
    ],
    weeklySchedule: 'Tue & Thu (6:30 PM – 8:30 PM EAT) Live on Google Meet + Weekly Assignments',
    prerequisites: 'No prior programming experience required. A personal laptop and reliable internet connection are needed.',
    teachingApproach: [
      'Organized recorded video lessons for flexible review',
      'Live instructor-led sessions via Google Meet',
      'Private Telegram cohort group for daily Q&A and announcements',
      'Practical assignments and final portfolio project presentation',
    ],
    practicalAssignments: [
      'Personal Webpage (HTML)',
      'Responsive Landing Page (CSS Flexbox & Grid)',
      'Interactive Website (JavaScript DOM & Events)',
      'Final Portfolio Project hosted via GitHub',
    ],
    projects: ['Personal Webpage', 'Responsive Landing Page', 'Interactive Website', 'Final Portfolio Project'],
    liveSessionInfo: 'Live classes conducted via Google Meet; recorded replays and private Telegram group access shared upon enrollment confirmation.',
    paymentDetails: 'Tuition: 4,500 ETB. Official bank/mobile payment instructions and receipt upload are provided after application acceptance.',
    faqs: [
      {
        question: 'Do I receive a certificate upon completing Frontend Development?',
        answer: 'Yes. Eligible graduates who satisfy attendance, assignment, and final project requirements receive an official verifiable QineSystems Academy certificate.',
      },
    ],
  },
  {
    id: 'crs-backend',
    slug: 'backend-development',
    title: 'Backend Development',
    shortDescription:
      'Learn to develop the server-side logic, APIs, database operations and application functionality that power modern software applications.',
    detailedDescription:
      'A comprehensive backend engineering program covering server-side architecture, RESTful APIs, relational databases, authentication, and production deployment.',
    category: 'Software Development',
    level: 'Intermediate',
    duration: '12 Weeks (Expected)',
    format: 'Hybrid (Google Meet + Recorded Lessons + Telegram)',
    instructorId: 'inst-2',
    price: '5,500 ETB (Estimated)',
    upcomingStartDate: 'Q1 2027 (Coming Soon)',
    cohortName: 'Upcoming Cohort',
    enrollmentStatus: 'Coming Soon',
    targetAudience: 'Developers with basic JavaScript or programming foundations.',
    learningObjectives: [
      'Architect clean REST APIs with validation and error handling',
      'Design normalized SQL schemas and database operations',
      'Implement secure authentication and role-based authorization',
    ],
    curriculum: [
      'Server-Side Runtime & HTTP Architecture',
      'REST APIs, Validation & Business Logic',
      'Database Operations & SQL',
      'Authentication, Security & Deployment',
    ],
    weeklySchedule: 'Expected: 2–3 Evening Live Sessions / Week',
    prerequisites: 'Basic programming fundamentals recommended.',
    teachingApproach: ['Live Google Meet workshops', 'API labs', 'Capstone backend build'],
    practicalAssignments: ['REST API Service', 'Auth System'],
    projects: ['Database-Driven REST API'],
    liveSessionInfo: 'Delivered via Google Meet and private Telegram cohort support.',
    paymentDetails: 'Registration and payment details will open upon official cohort launch.',
    faqs: [],
  },
  {
    id: 'crs-fullstack',
    slug: 'fullstack-development',
    title: 'Full-Stack Development',
    shortDescription:
      'Develop complete web applications by combining frontend interfaces, backend functionality, databases and application deployment.',
    detailedDescription:
      'End-to-end product engineering uniting responsive frontend interfaces, backend APIs, relational databases, and production deployment.',
    category: 'Software Development',
    level: 'Intermediate',
    duration: '16 Weeks (Expected)',
    format: 'Hybrid (Google Meet + Recorded Lessons + Telegram)',
    instructorId: 'inst-1',
    price: '7,500 ETB (Estimated)',
    upcomingStartDate: 'Q1 2027 (Coming Soon)',
    cohortName: 'Upcoming Cohort',
    enrollmentStatus: 'Coming Soon',
    targetAudience: 'Learners ready to build complete end-to-end web applications.',
    learningObjectives: [
      'Build responsive frontend interfaces and connect them to custom APIs',
      'Design database-backed server applications with authentication',
      'Deploy full-stack applications to production',
    ],
    curriculum: [
      'Frontend Interfaces & API Integration',
      'Backend Services & Authentication',
      'Relational Databases & CRUD Systems',
      'Deployment & Full-Stack Capstone',
    ],
    weeklySchedule: 'Expected: 3 Sessions / Week',
    prerequisites: 'Frontend Development or equivalent HTML/CSS/JS experience.',
    teachingApproach: ['Live engineering sprints', 'Code reviews', 'Full-stack capstone'],
    practicalAssignments: ['Full-Stack CRUD App'],
    projects: ['Complete Web Management Platform'],
    liveSessionInfo: 'Google Meet live classes + Telegram cohort channel.',
    paymentDetails: 'Opening soon.',
    faqs: [],
  },
  {
    id: 'crs-python',
    slug: 'python-programming',
    title: 'Python Programming',
    shortDescription:
      'Build a strong Python programming foundation and progress toward practical applications in software development, automation and data-related fields.',
    detailedDescription:
      'Structured Python engineering training from syntax and data structures to object-oriented programming, automation, and real-world applications.',
    category: 'Software Development',
    level: 'Beginner',
    duration: '8 Weeks (Expected)',
    format: 'Hybrid (Google Meet + Recorded Lessons + Telegram)',
    instructorId: 'inst-2',
    price: '4,200 ETB (Estimated)',
    upcomingStartDate: 'Q1 2027 (Coming Soon)',
    cohortName: 'Upcoming Cohort',
    enrollmentStatus: 'Coming Soon',
    targetAudience: 'Beginners and professionals looking to automate workflows or prepare for backend/AI.',
    learningObjectives: [
      'Master Python syntax, data structures, and object-oriented programming',
      'Automate file handling and real-world workflows',
      'Build tested Python utilities and API scripts',
    ],
    curriculum: [
      'Python Core & Data Structures',
      'Functions, Modules & OOP',
      'File Handling, Exceptions & Testing',
      'Automation & Application Projects',
    ],
    weeklySchedule: 'Expected: 2 Live Sessions / Week',
    prerequisites: 'No prior programming experience required.',
    teachingApproach: ['Recorded drills', 'Live Google Meet workshops', 'Guided projects'],
    practicalAssignments: ['Automation Script', 'CLI Tool'],
    projects: ['Automated Data & File Utility'],
    liveSessionInfo: 'Google Meet + private Telegram support.',
    paymentDetails: 'Opening soon.',
    faqs: [],
  },
  {
    id: 'crs-sql',
    slug: 'sql-and-database-development',
    title: 'SQL and Database Development',
    shortDescription:
      'Learn how to design, manage and query databases while developing the skills needed to work with structured data and database-driven applications.',
    detailedDescription:
      'Practical database engineering covering relational modeling, PostgreSQL/MySQL, complex SQL queries, indexing, and data integrity.',
    category: 'Databases',
    level: 'Beginner',
    duration: '6 Weeks (Expected)',
    format: 'Hybrid (Google Meet + Recorded Lessons + Telegram)',
    instructorId: 'inst-2',
    price: '3,800 ETB (Estimated)',
    upcomingStartDate: 'Q1 2027 (Coming Soon)',
    cohortName: 'Upcoming Cohort',
    enrollmentStatus: 'Coming Soon',
    targetAudience: 'Aspiring backend engineers, analysts, and software developers.',
    learningObjectives: [
      'Design normalized relational database schemas',
      'Write expressive SQL queries using JOINs, aggregations, and subqueries',
      'Ensure data integrity and optimize query performance',
    ],
    curriculum: [
      'Database Fundamentals & Data Modeling',
      'Core & Advanced SQL Querying',
      'PostgreSQL Operations & Integrity',
    ],
    weeklySchedule: 'Expected: 2 Live Sessions / Week',
    prerequisites: 'Basic computer literacy.',
    teachingApproach: ['Hands-on SQL labs', 'Schema design reviews'],
    practicalAssignments: ['Business Schema Design', 'Reporting Queries'],
    projects: ['Database-Driven Application Schema'],
    liveSessionInfo: 'Google Meet + Telegram.',
    paymentDetails: 'Opening soon.',
    faqs: [],
  },
  {
    id: 'crs-ai',
    slug: 'ai-and-machine-learning',
    title: 'Artificial Intelligence and Machine Learning',
    shortDescription:
      'Explore the foundations of artificial intelligence, data science and machine learning through structured learning and practical applications.',
    detailedDescription:
      'Structured introduction to data science, machine learning workflows, model evaluation, and practical AI-assisted applications.',
    category: 'Artificial Intelligence',
    level: 'Intermediate',
    duration: '12 Weeks (Expected)',
    format: 'Hybrid (Google Meet + Recorded Lessons + Telegram)',
    instructorId: 'inst-2',
    price: '6,000 ETB (Estimated)',
    upcomingStartDate: 'Q2 2027 (Coming Soon)',
    cohortName: 'Upcoming Cohort',
    enrollmentStatus: 'Coming Soon',
    targetAudience: 'Developers and technical learners with Python basics.',
    learningObjectives: [
      'Prepare and analyze datasets with NumPy and Pandas',
      'Train and evaluate machine learning models',
      'Build practical AI-powered applications responsibly',
    ],
    curriculum: [
      'Data Foundations (NumPy & Pandas)',
      'Machine Learning & Model Evaluation',
      'Modern AI & Practical Applications',
    ],
    weeklySchedule: 'Expected: 2 Live Sessions / Week',
    prerequisites: 'Basic Python programming recommended.',
    teachingApproach: ['Conceptual briefings', 'Applied labs', 'Capstone project'],
    practicalAssignments: ['Classification Project'],
    projects: ['Real-World AI Application'],
    liveSessionInfo: 'Google Meet + Telegram.',
    paymentDetails: 'Opening soon.',
    faqs: [],
  },
  {
    id: 'crs-cyber',
    slug: 'cybersecurity-fundamentals',
    title: 'Cybersecurity Fundamentals',
    shortDescription:
      'Develop foundational cybersecurity knowledge, understand digital threats and learn the principles of protecting systems and information.',
    detailedDescription:
      'Practitioner-led introduction to networking, Linux security, web vulnerabilities, and defensive security in authorized environments.',
    category: 'Cybersecurity',
    level: 'Beginner',
    duration: '10 Weeks (Expected)',
    format: 'Hybrid (Google Meet + Recorded Lessons + Telegram)',
    instructorId: 'inst-3',
    price: '5,200 ETB (Estimated)',
    upcomingStartDate: 'Q2 2027 (Coming Soon)',
    cohortName: 'Upcoming Cohort',
    enrollmentStatus: 'Coming Soon',
    targetAudience: 'Beginners and IT professionals entering cybersecurity.',
    learningObjectives: [
      'Understand networking, OS permissions, and the CIA triad',
      'Identify and mitigate common web and system vulnerabilities',
      'Practice defensive security exclusively in controlled lab environments',
    ],
    curriculum: [
      'Networking & Operating System Security',
      'Security Fundamentals & Encryption',
      'Web Security & Controlled Defensive Labs',
    ],
    weeklySchedule: 'Expected: 2 Live Sessions / Week',
    prerequisites: 'Basic familiarity with computers and the internet.',
    teachingApproach: ['Controlled security labs', 'Defensive case studies'],
    practicalAssignments: ['Security Hardening Checklist'],
    projects: ['Defensive Audit & Hardening Report'],
    liveSessionInfo: 'Google Meet + Telegram.',
    paymentDetails: 'Opening soon.',
    faqs: [],
  },
];

export const INITIAL_COHORTS: CohortItem[] = [
  {
    id: 'coh-fe-01',
    name: 'Frontend Cohort 01 · Winter 2026',
    courseId: 'crs-frontend',
    courseTitle: 'Frontend Development',
    registrationPeriod: 'Nov 15 – Dec 12, 2026',
    startDate: '2026-12-15',
    endDate: '2027-02-23',
    instructorName: 'Dawit Mekonnen',
    capacity: 30,
    enrolledCount: 14,
    schedule: 'Tue & Thu, 6:30 PM – 8:30 PM EAT (Google Meet)',
    fee: '4,500 ETB',
    status: 'Registration Open',
  },
  {
    id: 'coh-be-01',
    name: 'Backend Cohort 01 · Q1 2027',
    courseId: 'crs-backend',
    courseTitle: 'Backend Development',
    registrationPeriod: 'Opening Q1 2027',
    startDate: '2027-02-01',
    endDate: '2027-04-26',
    instructorName: 'Abenezer Kebede',
    capacity: 25,
    enrolledCount: 0,
    schedule: 'TBD (Google Meet)',
    fee: '5,500 ETB',
    status: 'Upcoming',
  },
];

export const INITIAL_CERTIFICATES: CertificateRecord[] = [
  {
    id: 'cert-1',
    certificateId: 'QSA-2026-FE-001',
    studentName: 'Bereket Hailu',
    courseTitle: 'Frontend Development',
    certificateType: 'Certificate of Completion',
    issueDate: '2026-10-20',
    issuingOrganization: 'QineSystems Academy',
    authorizedSignatory: 'Dawit Mekonnen · Academy Director',
    status: 'VALID',
  },
  {
    id: 'cert-2',
    certificateId: 'QSA-2026-FE-002',
    studentName: 'Rahel Tesfaye',
    courseTitle: 'Frontend Development',
    certificateType: 'Certificate of Completion with Distinction',
    issueDate: '2026-10-20',
    issuingOrganization: 'QineSystems Academy',
    authorizedSignatory: 'Dawit Mekonnen · Academy Director',
    status: 'VALID',
  },
  {
    id: 'cert-3',
    certificateId: 'QSA-2026-FE-000',
    studentName: 'Test Revoked Record',
    courseTitle: 'Frontend Development',
    certificateType: 'Certificate of Completion',
    issueDate: '2026-09-01',
    issuingOrganization: 'QineSystems Academy',
    authorizedSignatory: 'Dawit Mekonnen · Academy Director',
    status: 'REVOKED',
  },
];

export const ACADEMY_FAQS = [
  {
    question: 'Who can register?',
    answer: 'Anyone motivated to develop practical technology skills—including beginners, students, career switchers, and working professionals.',
  },
  {
    question: 'Do I need previous programming experience?',
    answer: 'No prior programming experience is required for beginner tracks like Frontend Development or our Absolute Beginner Roadmap.',
  },
  {
    question: 'Which course should a beginner choose?',
    answer: 'Beginners should start with our free Absolute Beginner Roadmap and enroll in Frontend Development (HTML, CSS, JavaScript, Git & GitHub) as their first structured cohort.',
  },
  {
    question: 'How are classes delivered?',
    answer: 'Classes are delivered through a structured hybrid model using live Google Meet sessions, private recorded video resources, and private Telegram cohort groups.',
  },
  {
    question: 'Are classes live or recorded?',
    answer: 'Both. You receive organized recorded lessons for foundational review alongside live instructor-led Google Meet sessions for interactive coding and Q&A.',
  },
  {
    question: 'How do I register?',
    answer: 'Select an open course (such as Frontend Development), complete the Professional Registration form, receive your application reference, and follow the payment verification steps.',
  },
  {
    question: 'How do payments work?',
    answer: 'Once your application is accepted, you receive official payment instructions, the tuition amount, and deadline. You submit your transaction reference and receipt for manual admin verification.',
  },
  {
    question: 'How do I receive class access?',
    answer: 'After payment is verified and your enrollment is confirmed, our team sends your onboarding email with the private Telegram group invite, Google Meet schedule, and recorded-resource access.',
  },
  {
    question: 'Are assignments included?',
    answer: 'Yes. Every module includes practical assignments with instructor feedback to reinforce real-world coding habits.',
  },
  {
    question: 'Will I build projects?',
    answer: 'Yes. In Frontend Development, you build a personal webpage, a responsive landing page, an interactive website, and a final portfolio project.',
  },
  {
    question: 'What are the certificate requirements?',
    answer: 'Certificates are issued only to students who satisfy course attendance, practical assignment, and final project presentation requirements.',
  },
  {
    question: 'How can I verify my certificate?',
    answer: 'Visit our public "Verify a Certificate" page (/verify-certificate), enter your unique Certificate ID, or scan the QR code printed on your certificate.',
  },
  {
    question: 'What happens if I miss a live session?',
    answer: 'All live Google Meet sessions are recorded and shared with enrolled cohort members so you can catch up before the next workshop.',
  },
  {
    question: 'Can I join a future cohort?',
    answer: 'Yes. For courses marked Coming Soon, use the "Notify Me / Express Interest" button to be notified when the next cohort opens.',
  },
  {
    question: 'How can I contact an instructor?',
    answer: 'Enrolled students interact with instructors directly during Google Meet sessions and in the private Telegram cohort group. Prospective learners can use the Academy Contact section.',
  },
];

export const ACADEMY_TESTIMONIALS = [
  {
    id: 'at-1',
    quote:
      'The structured HTML, CSS, JavaScript, and Git workflow gave me the confidence to build and deploy real client-ready interfaces from scratch.',
    student: 'Bereket Hailu',
    program: 'Frontend Development Cohort',
    project: 'Responsive Corporate Showcase',
    outcome: 'Completed 4 portfolio projects & verified certificate',
  },
  {
    id: 'at-2',
    quote:
      'Having live Google Meet code reviews, clear roadmaps, and a supportive Telegram cohort made every week purposeful and practical.',
    student: 'Rahel Tesfaye',
    program: 'Frontend Development Cohort',
    project: 'Interactive Analytics UI',
    outcome: 'Certificate of Completion with Distinction',
  },
];
