import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { INITIAL_SERVICES, type ServiceItem } from '../data/services';
import { INITIAL_PROJECTS, type ProjectItem } from '../data/projects';
import { INITIAL_ARTICLES, type ArticleItem } from '../data/insights';
import { INITIAL_POSTS, type PostItem } from '../data/posts';
import {
  INITIAL_COURSES,
  INITIAL_ROADMAPS,
  INITIAL_COHORTS,
  INITIAL_CERTIFICATES,
  ACADEMY_INSTRUCTORS,
  type CourseItem,
  type RoadmapTrack,
  type CohortItem,
  type CertificateRecord,
  type InstructorProfile,
} from '../data/academy';
import {
  INITIAL_COMPANY_INFO,
  INITIAL_TEAM,
  type CompanyInfo,
  type TeamMember,
} from '../data/company';

export type ApplicationStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Accepted'
  | 'Awaiting Payment'
  | 'Payment Submitted'
  | 'Payment Rejected'
  | 'Payment Verified'
  | 'Enrollment Confirmed'
  | 'Rejected'
  | 'Cancelled';

export interface AcademyRegistration {
  id: string;
  referenceCode: string;
  courseId: string;
  courseTitle: string;
  preferredCohort: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  organization?: string;
  educationLevel: string;
  fieldOfStudy: string;
  institution?: string;
  previousExperience: string;
  experienceLevel: string;
  motivation: string;
  expectations: string;
  discoverySource: string;
  additionalNotes?: string;
  consentAccepted: boolean;
  paymentMethod: string;
  paymentReference: string;
  receiptFileName?: string;
  receiptUrl?: string;
  paymentVerified: boolean;
  status: ApplicationStatus;
  adminNote?: string;
  submittedAt: string;
}

export interface WaitlistEntry {
  id: string;
  courseId: string;
  courseTitle: string;
  fullName: string;
  email: string;
  phone?: string;
  submittedAt: string;
}

export interface ContactInquiry {
  id: string;
  mode: 'General' | 'Project' | 'Partnership';
  fullName: string;
  email: string;
  phone?: string;
  organization?: string;
  inquiryType: string;
  subject: string;
  message: string;
  projectName?: string;
  timeline?: string;
  budget?: string;
  status: 'New' | 'Reviewed';
  submittedAt: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  date: string;
  active: boolean;
}

export interface PaymentMethodConfig {
  id: string;
  name: string;
  accountNumber: string;
  accountName: string;
  instructions: string;
  active: boolean;
}

export const INITIAL_PAYMENT_METHODS: PaymentMethodConfig[] = [
  {
    id: 'pm-cbe',
    name: 'Bank Transfer (CBE)',
    accountNumber: '1000482910384',
    accountName: 'QineSystems',
    instructions: 'Transfer tuition and include your Application Reference in the remark.',
    active: true,
  },
  {
    id: 'pm-telebirr',
    name: 'Telebirr',
    accountNumber: '+251 911 000 000',
    accountName: 'QineSystems Academy',
    instructions: 'Send via Telebirr and upload your transaction screenshot.',
    active: true,
  },
];

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface StoreContextValue {
  companyInfo: CompanyInfo;
  setCompanyInfo: React.Dispatch<React.SetStateAction<CompanyInfo>>;
  services: ServiceItem[];
  setServices: React.Dispatch<React.SetStateAction<ServiceItem[]>>;
  projects: ProjectItem[];
  setProjects: React.Dispatch<React.SetStateAction<ProjectItem[]>>;
  articles: ArticleItem[];
  setArticles: React.Dispatch<React.SetStateAction<ArticleItem[]>>;
  posts: PostItem[];
  setPosts: React.Dispatch<React.SetStateAction<PostItem[]>>;
  reactToPost: (postId: string, type: 'like' | 'celebrate' | 'insightful', delta: 1 | -1) => Promise<void>;
  courses: CourseItem[];
  setCourses: React.Dispatch<React.SetStateAction<CourseItem[]>>;
  roadmaps: RoadmapTrack[];
  setRoadmaps: React.Dispatch<React.SetStateAction<RoadmapTrack[]>>;
  cohorts: CohortItem[];
  setCohorts: React.Dispatch<React.SetStateAction<CohortItem[]>>;
  certificates: CertificateRecord[];
  issueCertificate: (
    cert: Omit<CertificateRecord, 'id' | 'certificateId' | 'status'>
  ) => Promise<CertificateRecord>;
  toggleCertificateStatus: (id: string) => Promise<void>;
  team: TeamMember[];
  setTeam: React.Dispatch<React.SetStateAction<TeamMember[]>>;
  instructors: InstructorProfile[];
  setInstructors: React.Dispatch<React.SetStateAction<InstructorProfile[]>>;
  registrations: AcademyRegistration[];
  addRegistration: (
    reg: Omit<
      AcademyRegistration,
      'id' | 'referenceCode' | 'status' | 'submittedAt' | 'paymentVerified'
    >
  ) => Promise<AcademyRegistration>;
  updateRegistrationStatus: (id: string, status: ApplicationStatus) => Promise<void>;
  submitPaymentReceipt: (
    referenceCode: string,
    paymentMethod: string,
    paymentReference: string,
    receiptFile?: File | null
  ) => Promise<AcademyRegistration | null>;
  verifyRegistrationPayment: (id: string, approved: boolean, note?: string) => Promise<void>;
  waitlist: WaitlistEntry[];
  addWaitlistEntry: (entry: Omit<WaitlistEntry, 'id' | 'submittedAt'>) => Promise<WaitlistEntry>;
  completedTopics: string[];
  toggleCompletedTopic: (topicId: string) => void;
  inquiries: ContactInquiry[];
  addInquiry: (inq: Omit<ContactInquiry, 'id' | 'status' | 'submittedAt'>) => Promise<ContactInquiry>;
  updateInquiryStatus: (id: string, status: ContactInquiry['status']) => Promise<void>;
  announcements: AnnouncementItem[];
  setAnnouncements: React.Dispatch<React.SetStateAction<AnnouncementItem[]>>;
  paymentMethods: PaymentMethodConfig[];
  setPaymentMethods: React.Dispatch<React.SetStateAction<PaymentMethodConfig[]>>;
  newsletterEmails: string[];
  subscribeNewsletter: (email: string) => Promise<void>;
  searchOpen: boolean;
  setSearchOpen: React.Dispatch<React.SetStateAction<boolean>>;
  adminToken: string | null;
  adminUser: AdminUser | null;
  loginAdmin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => void;
  loadAdminDashboard: () => Promise<void>;
  syncCollection: (
    key: 'companyInfo' | 'projects' | 'articles' | 'courses' | 'announcements' | 'paymentMethods' | 'team' | 'instructors' | 'posts',
    value: unknown
  ) => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>(() =>
    loadState('qs_company', INITIAL_COMPANY_INFO)
  );
  const [services, setServices] = useState<ServiceItem[]>(() =>
    loadState('qs_services', INITIAL_SERVICES)
  );
  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    loadState('qs_projects', INITIAL_PROJECTS)
  );
  const [articles, setArticles] = useState<ArticleItem[]>(() =>
    loadState('qs_articles', INITIAL_ARTICLES)
  );
  const [posts, setPosts] = useState<PostItem[]>(() =>
    loadState('qs_posts', INITIAL_POSTS)
  );
  const [courses, setCourses] = useState<CourseItem[]>(() =>
    loadState('qs_courses_v2', INITIAL_COURSES)
  );
  const [roadmaps, setRoadmaps] = useState<RoadmapTrack[]>(() =>
    loadState('qs_roadmaps_v2', INITIAL_ROADMAPS)
  );
  const [cohorts, setCohorts] = useState<CohortItem[]>(() =>
    loadState('qs_cohorts', INITIAL_COHORTS)
  );
  const [certificates, setCertificates] = useState<CertificateRecord[]>(() =>
    loadState('qs_certificates', INITIAL_CERTIFICATES)
  );
  const [team, setTeam] = useState<TeamMember[]>(() =>
    loadState('qs_team', INITIAL_TEAM)
  );
  const [instructors, setInstructors] = useState<InstructorProfile[]>(() =>
    loadState('qs_instructors', ACADEMY_INSTRUCTORS)
  );
  const [registrations, setRegistrations] = useState<AcademyRegistration[]>(() =>
    loadState('qs_registrations_v2', [])
  );
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>(() =>
    loadState('qs_waitlist', [])
  );
  const [completedTopics, setCompletedTopics] = useState<string[]>(() =>
    loadState('qs_completed_topics', [])
  );
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() =>
    loadState('qs_inquiries', [])
  );
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(() =>
    loadState('qs_announcements', [
      {
        id: 'ann-1',
        title: 'QineSystems Academy Frontend Development Cohort — Registration Open',
        date: '2026-11-20',
        active: true,
      },
    ])
  );
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodConfig[]>(() =>
    loadState('qs_payment_methods', INITIAL_PAYMENT_METHODS)
  );
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);

  const [adminToken, setAdminToken] = useState<string | null>(() =>
    localStorage.getItem('qs_admin_token')
  );
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() =>
    loadState('qs_admin_user', null)
  );

  // Hydrate public data from backend API on startup
  useEffect(() => {
    fetch('/api/bootstrap')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        if (data.companyInfo) setCompanyInfo(data.companyInfo);
        if (data.projects) setProjects(data.projects);
        if (data.articles) setArticles(data.articles);
        if (data.courses) setCourses(data.courses);
        if (data.announcements) setAnnouncements(data.announcements);
        if (data.paymentMethods) setPaymentMethods(data.paymentMethods);
        if (data.team) setTeam(data.team);
        if (data.instructors) setInstructors(data.instructors);
        if (data.posts) setPosts(data.posts);
      })
      .catch(() => {
        // Offline / static fallback already initialized
      });
  }, []);

  useEffect(() => { localStorage.setItem('qs_completed_topics', JSON.stringify(completedTopics)); }, [completedTopics]);

  const loadAdminDashboard = useCallback(async () => {
    if (!adminToken) return;
    try {
      const res = await fetch('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.status === 401) {
        setAdminToken(null);
        setAdminUser(null);
        localStorage.removeItem('qs_admin_token');
        localStorage.removeItem('qs_admin_user');
        return;
      }
      if (!res.ok) return;
      const data = await res.json();
      setRegistrations(data.registrations || []);
      setWaitlist(data.waitlist || []);
      setInquiries(data.inquiries || []);
      setCertificates(data.certificates || []);
      setNewsletterEmails(data.newsletterEmails || []);
    } catch {
      // ignore network error
    }
  }, [adminToken]);

  useEffect(() => {
    if (adminToken) {
      loadAdminDashboard();
    }
  }, [adminToken, loadAdminDashboard]);

  const loginAdmin = async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false, error: data.error || 'Login failed' };
      }
      setAdminToken(data.token);
      setAdminUser(data.user);
      localStorage.setItem('qs_admin_token', data.token);
      localStorage.setItem('qs_admin_user', JSON.stringify(data.user));
      return { ok: true };
    } catch {
      return { ok: false, error: 'Cannot reach API server. Make sure `npm run server` is running.' };
    }
  };

  const logoutAdmin = () => {
    setAdminToken(null);
    setAdminUser(null);
    localStorage.removeItem('qs_admin_token');
    localStorage.removeItem('qs_admin_user');
  };

  const syncCollection = async (
    key: 'companyInfo' | 'projects' | 'articles' | 'courses' | 'announcements' | 'paymentMethods' | 'team' | 'instructors' | 'posts',
    value: unknown
  ) => {
    if (!adminToken) return;
    await fetch(`/api/admin/collections/${key}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ value }),
    }).catch(() => {});
  };

  const addRegistration: StoreContextValue['addRegistration'] = async (reg) => {
    const res = await fetch('/api/registrations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reg),
    });
    const created: AcademyRegistration = await res.json();
    setRegistrations((prev) => [created, ...prev]);
    return created;
  };

  const updateRegistrationStatus = async (id: string, status: ApplicationStatus) => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/registrations/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const updated = await res.json();
      setRegistrations((prev) => prev.map((r) => (r.id === id ? updated : r)));
    }
  };

  const submitPaymentReceipt = async (
    referenceCode: string,
    paymentMethod: string,
    paymentReference: string,
    receiptFile?: File | null
  ) => {
    const form = new FormData();
    form.append('paymentMethod', paymentMethod);
    form.append('paymentReference', paymentReference);
    if (receiptFile) {
      form.append('receipt', receiptFile);
    }
    const res = await fetch(
      `/api/registrations/${encodeURIComponent(referenceCode.trim())}/receipt`,
      { method: 'POST', body: form }
    );
    if (!res.ok) return null;
    const updated: AcademyRegistration = await res.json();
    setRegistrations((prev) =>
      prev.map((r) => (r.referenceCode === updated.referenceCode ? updated : r))
    );
    return updated;
  };

  const verifyRegistrationPayment = async (id: string, approved: boolean, note?: string) => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/registrations/${id}/verify-payment`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ approved, note }),
    });
    if (res.ok) {
      const updated = await res.json();
      setRegistrations((prev) => prev.map((r) => (r.id === id ? updated : r)));
    }
  };

  const addWaitlistEntry: StoreContextValue['addWaitlistEntry'] = async (entry) => {
    const res = await fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    });
    const created: WaitlistEntry = await res.json();
    setWaitlist((prev) => [created, ...prev]);
    return created;
  };

  const toggleCompletedTopic = (topicId: string) => {
    setCompletedTopics((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const issueCertificate: StoreContextValue['issueCertificate'] = async (cert) => {
    const res = await fetch('/api/admin/certificates', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify(cert),
    });
    const created: CertificateRecord = await res.json();
    setCertificates((prev) => [created, ...prev]);
    return created;
  };

  const toggleCertificateStatus = async (id: string) => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/certificates/${id}/toggle`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (res.ok) {
      const updated = await res.json();
      setCertificates((prev) => prev.map((c) => (c.id === id ? updated : c)));
    }
  };

  const addInquiry: StoreContextValue['addInquiry'] = async (inq) => {
    const res = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inq),
    });
    const created: ContactInquiry = await res.json();
    setInquiries((prev) => [created, ...prev]);
    return created;
  };

  const updateInquiryStatus = async (id: string, status: ContactInquiry['status']) => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/inquiries/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const updated = await res.json();
      setInquiries((prev) => prev.map((i) => (i.id === id ? updated : i)));
    }
  };

  const subscribeNewsletter = async (email: string) => {
    if (!email.trim()) return;
    await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    }).catch(() => {});
  };

  const reactToPost = async (
    postId: string,
    type: 'like' | 'celebrate' | 'insightful',
    delta: 1 | -1
  ) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const curr = p.reactions || { like: 0, celebrate: 0, insightful: 0 };
        return {
          ...p,
          reactions: {
            ...curr,
            [type]: Math.max(0, (curr[type] || 0) + delta),
          },
        };
      })
    );
    await fetch(`/api/posts/${encodeURIComponent(postId)}/react`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, delta, snapshot: posts }),
    }).catch(() => {});
  };

  return (
    <StoreContext.Provider
      value={{
        companyInfo,
        setCompanyInfo,
        services,
        setServices,
        projects,
        setProjects,
        articles,
        setArticles,
        posts,
        setPosts,
        reactToPost,
        courses,
        setCourses,
        roadmaps,
        setRoadmaps,
        cohorts,
        setCohorts,
        certificates,
        issueCertificate,
        toggleCertificateStatus,
        team,
        setTeam,
        instructors,
        setInstructors,
        registrations,
        addRegistration,
        updateRegistrationStatus,
        submitPaymentReceipt,
        verifyRegistrationPayment,
        waitlist,
        addWaitlistEntry,
        completedTopics,
        toggleCompletedTopic,
        inquiries,
        addInquiry,
        updateInquiryStatus,
        announcements,
        setAnnouncements,
        paymentMethods,
        setPaymentMethods,
        newsletterEmails,
        subscribeNewsletter,
        searchOpen,
        setSearchOpen,
        adminToken,
        adminUser,
        loginAdmin,
        logoutAdmin,
        loadAdminDashboard,
        syncCollection,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
