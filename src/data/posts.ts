export type PostCategory =
  | 'Company News'
  | 'Product Release'
  | 'Academy Update'
  | 'Engineering Note'
  | 'Event';

export interface PostReactions {
  like: number;
  celebrate: number;
  insightful: number;
}

export interface PostItem {
  id: string;
  title: string;
  category: PostCategory;
  summary: string;
  body: string;
  author: string;
  publishedAt: string;
  pinned?: boolean;
  image?: string;
  reactions?: PostReactions;
}

export const POST_CATEGORIES: PostCategory[] = [
  'Company News',
  'Product Release',
  'Academy Update',
  'Engineering Note',
  'Event',
];

export const INITIAL_POSTS: PostItem[] = [
  {
    id: 'post-1',
    title: 'QineSystems Academy Frontend Development Cohort — Registration Open',
    category: 'Academy Update',
    summary:
      'Applications are open for our 10-week instructor-led Frontend Development cohort covering HTML, CSS, JavaScript, and Git & GitHub.',
    body:
      'We are welcoming learners to our upcoming Frontend Development cohort delivered through live Google Meet sessions, recorded video lessons, and private Telegram cohort mentorship. Eligible graduates receive verifiable certificates with QR verification.',
    author: 'QineSystems Academy',
    publishedAt: '2026-11-24',
    pinned: true,
    image: '/images/academy-studio.jpg',
    reactions: { like: 18, celebrate: 9, insightful: 6 },
  },
  {
    id: 'post-2',
    title: 'Introducing Public QR Certificate Verification',
    category: 'Product Release',
    summary:
      'Employers and institutions can now verify QineSystems Academy certificates instantly via unique Certificate IDs or QR codes.',
    body:
      'Every certificate issued by QineSystems Academy includes a unique ID and scannable QR code linked to our public Verify a Certificate portal—ensuring transparent, tamper-evident credential verification.',
    author: 'QineSystems Engineering',
    publishedAt: '2026-11-20',
    pinned: false,
    image: '/images/project-platform.jpg',
    reactions: { like: 12, celebrate: 5, insightful: 8 },
  },
  {
    id: 'post-3',
    title: 'QineFlow Workflow Automation Core Enters Internal Alpha',
    category: 'Engineering Note',
    summary:
      'Our internal webhook and business-rule automation engine is now running alpha workloads for select operational pipelines.',
    body:
      'QineFlow is designed to give organizations reliable, self-hostable automation across CRM events, billing triggers, and AI classification without vendor lock-in.',
    author: 'QineSystems Labs',
    publishedAt: '2026-11-12',
    pinned: false,
    image: '/images/hero-tech.jpg',
    reactions: { like: 10, celebrate: 3, insightful: 11 },
  },
];
