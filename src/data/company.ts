export interface TeamMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  expertise: string[];
  avatarInitials: string;
  avatarUrl?: string;
  linkedin?: string;
  github?: string;
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  summary: string;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  xTwitter: string;
}

export const INITIAL_COMPANY_INFO: CompanyInfo = {
  name: 'QineSystems',
  tagline: "Building Digital Solutions. Creating What's Next.",
  email: 'contact@qinesystems.com',
  phone: '+251 11 000 4820',
  location: 'Addis Ababa, Ethiopia · Remote Global Delivery',
  github: 'https://github.com/qinesystems',
  linkedin: 'https://linkedin.com/company/qinesystems',
  xTwitter: 'https://x.com/qinesystems',
};

export const CORE_VALUES = [
  {
    title: 'Innovation',
    description: 'Exploring emerging technologies and practical engineering methods to solve complex problems.',
  },
  {
    title: 'Excellence',
    description: 'Holding every architecture, interface, and line of code to rigorous professional standards.',
  },
  {
    title: 'Integrity',
    description: 'Communicating transparently, honoring commitments, and building trustworthy digital systems.',
  },
  {
    title: 'Creativity',
    description: 'Combining analytical precision with original product thinking and purposeful design.',
  },
  {
    title: 'Collaboration',
    description: 'Partnering closely with clients, engineers, and learners to achieve shared outcomes.',
  },
  {
    title: 'Growth',
    description: 'Advancing continuous learning across our engineering teams and QineSystems Academy.',
  },
  {
    title: 'Reliability',
    description: 'Delivering resilient, secure, and maintainable technology that organizations can depend on.',
  },
];

export const WHY_QINESYSTEMS = [
  {
    title: 'Innovation-Driven Thinking',
    description: 'We pair modern architectures and AI capabilities with pragmatic business judgment.',
  },
  {
    title: 'Practical Solutions',
    description: 'Every product and service is engineered to solve real operational challenges—not add complexity.',
  },
  {
    title: 'Professional Approach',
    description: 'Structured scoping, transparent communication, and disciplined delivery milestones.',
  },
  {
    title: 'Quality & Reliability',
    description: 'Clean codebases, thorough testing, and security-conscious infrastructure from day one.',
  },
  {
    title: 'Continuous Learning',
    description: 'Our active R&D and QineSystems Academy keep our engineering culture sharp and current.',
  },
  {
    title: 'True Collaboration',
    description: 'We work alongside your stakeholders as long-term technology partners, not distant vendors.',
  },
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Abenezer Kebede',
    position: 'Founder & Chief Technology Architect',
    bio: 'Leads QineSystems technology strategy, systems architecture, and enterprise digital product delivery with a focus on scalable web platforms and AI integration.',
    expertise: ['Systems Architecture', 'Full-Stack Engineering', 'AI Integration', 'Product Strategy'],
    avatarInitials: 'AK',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
  },
  {
    id: 'tm-2',
    name: 'Dawit Mekonnen',
    position: 'Head of Engineering & Academy Lead',
    bio: 'Oversees frontend and full-stack engineering standards while directing curriculum design and live technical mentorship at QineSystems Academy.',
    expertise: ['Frontend Architecture', 'TypeScript & React', 'Engineering Mentorship', 'UI Systems'],
    avatarInitials: 'DM',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
  },
  {
    id: 'tm-3',
    name: 'Selamawit Tadesse',
    position: 'Lead Security & Cloud Engineer',
    bio: 'Specializes in cloud infrastructure, API security, and resilient backend systems for high-availability business applications.',
    expertise: ['Cloud Architecture', 'Cybersecurity', 'Backend Systems', 'DevOps'],
    avatarInitials: 'ST',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
  },
  {
    id: 'tm-4',
    name: 'Hanna Girma',
    position: 'Principal Product & UI/UX Designer',
    bio: 'Crafts intuitive user experiences, interactive prototypes, and cohesive design systems for web, mobile, and enterprise software products.',
    expertise: ['UI/UX Design', 'Design Systems', 'Prototyping', 'User Research'],
    avatarInitials: 'HG',
    linkedin: 'https://linkedin.com',
  },
];

export const CAREERS: CareerRole[] = [
  {
    id: 'car-1',
    title: 'Full-Stack Software Engineer',
    department: 'Engineering',
    type: 'Full-Time · Hybrid / Remote',
    location: 'Addis Ababa / Remote',
    summary: 'Build scalable web applications, APIs, and custom client platforms using TypeScript, React, and Node.js/Python.',
  },
  {
    id: 'car-2',
    title: 'UI/UX Product Designer',
    department: 'Design',
    type: 'Full-Time / Contract',
    location: 'Remote',
    summary: 'Design clean corporate interfaces, interactive prototypes, and component libraries for client products.',
  },
  {
    id: 'car-3',
    title: 'Technical Instructor (Frontend / Python)',
    department: 'QineSystems Academy',
    type: 'Part-Time · Cohort-Based',
    location: 'Hybrid / Live Online',
    summary: 'Lead practical live sessions, review student projects, and mentor aspiring software engineers.',
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    id: 'test-1',
    quote:
      'QineSystems transformed our fragmented operations into a unified web platform. Their engineering discipline and communication exceeded expectations.',
    author: 'Yohannes Tesfaye',
    role: 'Operations Director, Meridian Logistics',
    type: 'Client',
  },
  {
    id: 'test-2',
    quote:
      'From UI/UX prototyping to production deployment, QineSystems delivered a fast, credible digital flagship that immediately elevated our brand.',
    author: 'Marta Alemu',
    role: 'Managing Partner, Aetheris Advisory',
    type: 'Client',
  },
];

export const GENERAL_FAQS = [
  {
    question: 'What does QineSystems specialize in?',
    answer:
      'QineSystems is an independent technology company specializing in Website Development, Web & Mobile Applications, Custom Software, UI/UX Design, AI & Automation, IT Consulting, and professional technology education through QineSystems Academy.',
  },
  {
    question: 'How is QineSystems Academy related to QineSystems?',
    answer:
      'QineSystems Academy is the professional technology education division of QineSystems, offering structured engineering roadmaps and practical training programs led by industry practitioners.',
  },
  {
    question: 'How can organizations start a project or partnership with QineSystems?',
    answer:
      'You can submit a Project Inquiry or Partnership request directly through our Contact page, and our team will schedule a discovery consultation.',
  },
];
