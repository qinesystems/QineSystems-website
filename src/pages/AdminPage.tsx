import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  Shield,
  Building2,
  FolderKanban,
  FileText,
  GraduationCap,
  Inbox,
  Users,
  CheckCircle2,
  Plus,
  Award,
  Download,
  ExternalLink,
  LogOut,
  Lock,
  CreditCard,
  Trash2,
  Pencil,
  Image as ImageIcon,
  AlertTriangle,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { useStore, type ApplicationStatus } from '../context/StoreContext';
import type { ProjectCategory } from '../data/projects';
import type { InsightCategory } from '../data/insights';
import type { CourseCategory, CourseStatus } from '../data/academy';
import type { PostCategory } from '../data/posts';

type AdminTab =
  | 'overview'
  | 'registrations'
  | 'certificates'
  | 'courses'
  | 'inquiries'
  | 'projects'
  | 'articles'
  | 'posts'
  | 'company';

const APPLICATION_STATUSES: ApplicationStatus[] = [
  'Submitted',
  'Under Review',
  'Accepted',
  'Awaiting Payment',
  'Payment Submitted',
  'Payment Rejected',
  'Payment Verified',
  'Enrollment Confirmed',
  'Rejected',
  'Cancelled',
];

export const AdminPage: React.FC = () => {
  const {
    companyInfo,
    setCompanyInfo,
    projects,
    setProjects,
    articles,
    setArticles,
    posts,
    setPosts,
    courses,
    setCourses,
    cohorts,
    certificates,
    issueCertificate,
    toggleCertificateStatus,
    registrations,
    updateRegistrationStatus,
    verifyRegistrationPayment,
    waitlist,
    inquiries,
    updateInquiryStatus,
    team,
    setTeam,
    instructors,
    setInstructors,
    announcements,
    setAnnouncements,
    paymentMethods,
    setPaymentMethods,
    newsletterEmails,
    adminToken,
    adminUser,
    loginAdmin,
    logoutAdmin,
    loadAdminDashboard,
    syncCollection,
  } = useStore();

  // Login state
  const [loginEmail, setLoginEmail] = useState('admin@qinesystems.com');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<AdminTab>('overview');
  const [savedNotice, setSavedNotice] = useState('');
  const [regSearch, setRegSearch] = useState('');
  const [paymentNotes, setPaymentNotes] = useState<Record<string, string>>({});
  const [confirmDelete, setConfirmDelete] = useState<{
    label: string;
    onConfirm: () => Promise<void> | void;
  } | null>(null);

  const uploadAdminImage = async (file: File): Promise<string | null> => {
    const form = new FormData();
    form.append('image', file);
    const res = await fetch('/api/admin/upload-image', {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: form,
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.url || null;
  };

  // Quick issue certificate
  const [certStudent, setCertStudent] = useState('');
  const [certCourse, setCertCourse] = useState('Frontend Development');
  const [certType, setCertType] = useState('Certificate of Completion');

  // Project CRUD state
  const [editingProjId, setEditingProjId] = useState<string | null>(null);
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjCategory, setNewProjCategory] = useState<ProjectCategory>('Web Applications');
  const [newProjStatus, setNewProjStatus] = useState<'Completed' | 'Ongoing' | 'Upcoming'>('Completed');
  const [newProjOverview, setNewProjOverview] = useState('');
  const [newProjTech, setNewProjTech] = useState('TypeScript, React');
  const [newProjImage, setNewProjImage] = useState('/images/project-platform.jpg');

  // Article CRUD state
  const [editingArtId, setEditingArtId] = useState<string | null>(null);
  const [newArtTitle, setNewArtTitle] = useState('');
  const [newArtCategory, setNewArtCategory] = useState<InsightCategory>('Technology Insights');
  const [newArtExcerpt, setNewArtExcerpt] = useState('');
  const [newArtImage, setNewArtImage] = useState('/images/hero-tech.jpg');

  // Post CRUD state
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<PostCategory>('Company News');
  const [newPostSummary, setNewPostSummary] = useState('');
  const [newPostBody, setNewPostBody] = useState('');
  const [newPostImage, setNewPostImage] = useState('/images/hero-tech.jpg');

  // Quick announcement
  const [newAnn, setNewAnn] = useState('');

  // Telegram Bot state
  const [tgBotUsername, setTgBotUsername] = useState('');
  const [tgChatId, setTgChatId] = useState('');
  const [tgChats, setTgChats] = useState<{ id: string; title: string; type: string }[]>([]);
  const [tgFeedback, setTgFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  // Certificate Signatures state
  const [techLeadSigFile, setTechLeadSigFile] = useState<File | null>(null);
  const [ceoSigFile, setCeoSigFile] = useState<File | null>(null);
  const [techLeadName, setTechLeadName] = useState('');
  const [ceoName, setCeoName] = useState('');
  const [techLeadTitle, setTechLeadTitle] = useState('Technical Lead');
  const [ceoTitle, setCeoTitle] = useState('Founder & CEO');

  // New Payment Method form state
  const [pmName, setPmName] = useState('');
  const [pmAccountNumber, setPmAccountNumber] = useState('');
  const [pmAccountName, setPmAccountName] = useState('');
  const [pmInstructions, setPmInstructions] = useState('');

  // New Course form state
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCourseCategory, setNewCourseCategory] = useState<CourseCategory>('Software Development');
  const [newCourseLevel, setNewCourseLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [newCourseDuration, setNewCourseDuration] = useState('10 Weeks');
  const [newCoursePrice, setNewCoursePrice] = useState('4,500 ETB');
  const [newCourseStart, setNewCourseStart] = useState('');
  const [newCourseDeadline, setNewCourseDeadline] = useState('');
  const [newCourseDesc, setNewCourseDesc] = useState('');
  const [newCourseStatus, setNewCourseStatus] = useState<CourseStatus>('Registration Open');

  const notify = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    const result = await loginAdmin(loginEmail, loginPassword);
    setLoggingIn(false);
    if (!result.ok) {
      setLoginError(result.error || 'Authentication failed');
    } else {
      setLoginPassword('');
    }
  };

  if (!adminToken) {
    return (
      <div className="bg-slate-50 min-h-screen flex flex-col">
        <header className="border-b border-slate-800 bg-[#090D16] px-4 py-3.5 sm:px-8 flex items-center justify-between">
          <Logo variant="dark" division="Admin Console" size="sm" />
          <Link
            to="/"
            className="text-xs font-medium text-slate-300 hover:text-cyan-300 inline-flex items-center gap-1"
          >
            Public Website <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </header>
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
          <div className="space-y-2">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#090D16] text-cyan-400">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-900">
              QineSystems Admin Sign In
            </h1>
            <p className="text-xs text-slate-600">
              Authorized administrators only. Sign in to manage Academy registrations,
              payment verification, certificates, and website content.
            </p>
          </div>

          {loginError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? 'Signing In...' : 'Sign In to Portal'}
            </button>
          </form>

        </div>
        </div>
      </div>
    );
  }

  const handleIssueCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!certStudent.trim()) return;
    const created = await issueCertificate({
      studentName: certStudent.trim(),
      courseTitle: certCourse,
      certificateType: certType,
      issueDate: new Date().toISOString().slice(0, 10),
      issuingOrganization: 'QineSystems Academy',
      authorizedSignatory: 'Dawit Mekonnen · Academy Director',
    });
    setCertStudent('');
    notify(`Issued certificate ${created.certificateId}`);
  };

  const handleExportRegistrations = () => {
    const header = 'Reference,Name,Email,Phone,Course,Status,PaymentVerified,Date\n';
    const rows = registrations
      .map(
        (r) =>
          `"${r.referenceCode}","${r.fullName}","${r.email}","${r.phone}","${r.courseTitle}","${r.status}",${r.paymentVerified},"${r.submittedAt}"`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qinesystems-academy-registrations.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim()) return;
    const slug = newProjTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const techList = newProjTech
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const next = editingProjId
      ? projects.map((p) =>
          p.id === editingProjId
            ? {
                ...p,
                title: newProjTitle.trim(),
                category: newProjCategory,
                status: newProjStatus,
                overview: newProjOverview.trim() || p.overview,
                description: newProjOverview.trim() || p.description,
                technologies: techList.length ? techList : p.technologies,
                image: newProjImage.trim() || p.image,
              }
            : p
        )
      : [
          {
            id: `prj-${Date.now()}`,
            slug,
            title: newProjTitle.trim(),
            category: newProjCategory,
            status: newProjStatus,
            featured: false,
            overview: newProjOverview.trim() || 'Custom QineSystems engineering solution.',
            description: newProjOverview.trim() || 'Custom QineSystems engineering solution.',
            image: newProjImage.trim() || '/images/project-platform.jpg',
            features: ['Modern Architecture', 'Responsive UI'],
            technologies: techList.length ? techList : ['TypeScript', 'React'],
            objectives: ['Deliver reliable business value'],
            challengesAndSolutions: [
              { challenge: 'Scalability requirements', solution: 'Modular service design' },
            ],
            outcomes: ['Deployed to production'],
          },
          ...projects,
        ];
    setProjects(next);
    await syncCollection('projects', next);
    setEditingProjId(null);
    setNewProjTitle('');
    setNewProjOverview('');
    setNewProjTech('TypeScript, React');
    setNewProjImage('/images/project-platform.jpg');
    notify(editingProjId ? 'Project updated.' : 'Project published to portfolio.');
  };

  const handleAddArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArtTitle.trim()) return;
    const slug = newArtTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const next = editingArtId
      ? articles.map((a) =>
          a.id === editingArtId
            ? {
                ...a,
                title: newArtTitle.trim(),
                category: newArtCategory,
                excerpt: newArtExcerpt.trim() || a.excerpt,
                content: [newArtExcerpt.trim() || a.excerpt],
                featuredImage: newArtImage.trim() || a.featuredImage,
              }
            : a
        )
      : [
          {
            id: `art-${Date.now()}`,
            slug,
            title: newArtTitle.trim(),
            category: newArtCategory,
            author: 'QineSystems Editorial',
            authorRole: 'Engineering & Strategy',
            publishedAt: new Date().toISOString().slice(0, 10),
            readingTime: '4 min read',
            featured: false,
            featuredImage: newArtImage.trim() || '/images/hero-tech.jpg',
            excerpt: newArtExcerpt.trim() || 'New technical publication from QineSystems.',
            content: [newArtExcerpt.trim() || 'New technical publication from QineSystems.'],
          },
          ...articles,
        ];
    setArticles(next);
    await syncCollection('articles', next);
    setEditingArtId(null);
    setNewArtTitle('');
    setNewArtExcerpt('');
    setNewArtImage('/images/hero-tech.jpg');
    notify(editingArtId ? 'Insight article updated.' : 'Article published to Insights.');
  };

  const handleAddAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnn.trim()) return;
    const next = [
      {
        id: `ann-${Date.now()}`,
        title: newAnn.trim(),
        date: new Date().toISOString().slice(0, 10),
        active: true,
      },
      ...announcements.map((a) => ({ ...a, active: false })),
    ];
    setAnnouncements(next);
    await syncCollection('announcements', next);
    setNewAnn('');
    notify('Homepage announcement updated.');
  };

  const confirmedStudents = registrations.filter(
    (r) => r.status === 'Enrollment Confirmed'
  ).length;
  const pendingPayment = registrations.filter(
    (r) => !r.paymentVerified && r.status !== 'Rejected' && r.status !== 'Cancelled'
  ).length;

  const filteredRegistrations = registrations.filter((r) => {
    const q = regSearch.trim().toLowerCase();
    return (
      !q ||
      r.fullName.toLowerCase().includes(q) ||
      r.referenceCode.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      {/* Dedicated Standalone Admin Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#090D16] text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Logo variant="dark" division="Admin Console" size="sm" />
          </div>
          <div className="flex items-center gap-3">
            {adminUser && (
              <span className="hidden md:inline text-xs text-slate-400">
                {adminUser.name} ({adminUser.email})
              </span>
            )}
            <Link
              to="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400 hover:text-white"
            >
              View Public Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
              <Shield className="h-4 w-4" />
              <span>QineSystems &amp; Academy Administration Portal</span>
            </div>
            <h1 className="mt-1 font-display text-3xl font-bold text-slate-900">
              Operations, Academy &amp; Certification Workspace
            </h1>
          </div>

          {savedNotice && (
            <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow">
              <CheckCircle2 className="h-4 w-4" />
              <span>{savedNotice}</span>
            </div>
          )}
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {[
            { id: 'overview' as const, label: 'Overview', icon: Shield },
            { id: 'registrations' as const, label: `Registrations & Payments (${registrations.length})`, icon: GraduationCap },
            { id: 'certificates' as const, label: `Certificates (${certificates.length})`, icon: Award },
            { id: 'courses' as const, label: `Courses, Cohorts & Waitlist`, icon: Users },
            { id: 'inquiries' as const, label: `Inquiries (${inquiries.length})`, icon: Inbox },
            { id: 'projects' as const, label: 'Projects', icon: FolderKanban },
            { id: 'articles' as const, label: 'Insights', icon: FileText },
            { id: 'posts' as const, label: `Posts (${posts.length})`, icon: FileText },
            { id: 'company' as const, label: 'Company & Alerts', icon: Building2 },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  loadAdminDashboard();
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  tab === item.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-500'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: 'Total Applicants', value: registrations.length },
                { label: 'Confirmed Students', value: confirmedStudents },
                { label: 'Pending Payment Review', value: pendingPayment },
                { label: 'Active Cohorts', value: cohorts.length },
                { label: 'Issued Certificates', value: certificates.length },
                { label: 'Newsletter Subscribers', value: newsletterEmails.length },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <p className="text-xs font-mono text-slate-500">{stat.label}</p>
                  <p className="mt-1 font-display text-3xl font-bold text-slate-900">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
                Team Administrative Role Assignments
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {team.map((m, idx) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div>
                      <p className="font-semibold text-sm text-slate-900">{m.name}</p>
                      <p className="text-xs text-slate-500">{m.position}</p>
                    </div>
                    <span className="rounded-lg bg-blue-100 px-2.5 py-1 font-mono text-xs font-medium text-blue-800">
                      {idx === 0
                        ? 'Super Admin'
                        : idx === 1
                        ? 'Academy & Certificates'
                        : idx === 2
                        ? 'Projects & Security'
                        : 'Design & Content'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* REGISTRATIONS & PAYMENT VERIFICATION */}
        {tab === 'registrations' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <input
                type="text"
                value={regSearch}
                onChange={(e) => setRegSearch(e.target.value)}
                placeholder="Search applicants by name, email, or reference..."
                className="w-full sm:w-80 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm"
              />
              <button
                type="button"
                onClick={handleExportRegistrations}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 cursor-pointer"
              >
                <Download className="h-4 w-4" /> Export CSV
              </button>
            </div>

            {filteredRegistrations.map((reg) => (
              <div
                key={reg.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-cyan-300">
                        {reg.referenceCode}
                      </span>
                      <span className="rounded bg-blue-100 px-2 py-0.5 font-mono text-[11px] text-blue-800">
                        {reg.courseTitle}
                      </span>
                      <span className="font-semibold text-slate-900 text-sm">
                        {reg.fullName}
                      </span>
                      <span className="text-xs text-slate-500">· {reg.submittedAt}</span>
                    </div>
                    <p className="text-xs text-slate-600">
                      {reg.email} · {reg.phone} · {reg.city}, {reg.country} ·{' '}
                      {reg.educationLevel} ({reg.experienceLevel})
                    </p>
                    <p className="text-xs text-slate-500 font-mono">
                      Payment: {reg.paymentMethod || 'Pending'}{' '}
                      {reg.paymentReference ? `· Ref: ${reg.paymentReference}` : ''}{' '}
                      {reg.receiptUrl ? (
                        <a
                          href={reg.receiptUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 underline ml-1"
                        >
                          View Receipt ({reg.receiptFileName})
                        </a>
                      ) : reg.receiptFileName ? (
                        `· File: ${reg.receiptFileName}`
                      ) : (
                        ''
                      )}
                    </p>
                    {reg.adminNote && (
                      <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 mt-1">
                        <span className="font-semibold">Admin Note:</span> {reg.adminNote}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 lg:items-end">
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={reg.status}
                        onChange={async (e) => {
                          await updateRegistrationStatus(
                            reg.id,
                            e.target.value as ApplicationStatus
                          );
                          notify('Application status updated.');
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
                      >
                        {APPLICATION_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={async () => {
                          await verifyRegistrationPayment(
                            reg.id,
                            true,
                            paymentNotes[reg.id]
                          );
                          notify(`Payment approved & enrollment confirmed for ${reg.fullName}`);
                        }}
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                      >
                        {reg.paymentVerified ? 'Approved ✓' : 'Approve Payment'}
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          await verifyRegistrationPayment(
                            reg.id,
                            false,
                            paymentNotes[reg.id]
                          );
                          notify(`Payment rejected for ${reg.fullName}`);
                        }}
                        className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 cursor-pointer"
                      >
                        Reject Payment
                      </button>
                    </div>
                    <input
                      type="text"
                      value={paymentNotes[reg.id] ?? ''}
                      onChange={(e) =>
                        setPaymentNotes((prev) => ({ ...prev, [reg.id]: e.target.value }))
                      }
                      placeholder="Optional note or rejection reason for student..."
                      className="w-full lg:w-80 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CERTIFICATES */}
        {tab === 'certificates' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-6 h-fit">
              <form
                onSubmit={handleIssueCert}
                className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
              >
                <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Award className="h-5 w-5 text-blue-600" /> Issue New Certificate
                </h2>
                <input
                  type="text"
                  required
                  value={certStudent}
                  onChange={(e) => setCertStudent(e.target.value)}
                  placeholder="Graduate Full Name *"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <select
                  value={certCourse}
                  onChange={(e) => setCertCourse(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
                <select
                  value={certType}
                  onChange={(e) => setCertType(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                >
                  <option>Certificate of Completion</option>
                  <option>Certificate of Completion with Distinction</option>
                </select>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer"
                >
                  Generate ID, QR &amp; Issue
                </button>
              </form>

              {/* Upload Exact Signatures */}
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = new FormData();
                  form.append('techLeadName', techLeadName);
                  form.append('ceoName', ceoName);
                  form.append('techLeadTitle', techLeadTitle);
                  form.append('ceoTitle', ceoTitle);
                  if (techLeadSigFile) form.append('techLead', techLeadSigFile);
                  if (ceoSigFile) form.append('ceo', ceoSigFile);
                  const res = await fetch('/api/admin/certificates/signatures', {
                    method: 'POST',
                    headers: { Authorization: `Bearer ${adminToken}` },
                    body: form,
                  });
                  if (res.ok) {
                    setTechLeadSigFile(null);
                    setCeoSigFile(null);
                    notify('Official certificate signatures & names updated!');
                  }
                }}
                className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3"
              >
                <h3 className="font-display text-base font-bold text-slate-900">
                  Official Certificate Signatures &amp; Names
                </h3>
                <p className="text-xs text-slate-500">
                  Set the Technical Lead and Founder &amp; CEO names, titles, and signature images.
                </p>
                <div className="space-y-2">
                  <input
                    type="text"
                    value={techLeadName}
                    onChange={(e) => setTechLeadName(e.target.value)}
                    placeholder="Technical Lead Full Name"
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    value={techLeadTitle}
                    onChange={(e) => setTechLeadTitle(e.target.value)}
                    placeholder="Signatory 1 Title"
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setTechLeadSigFile(e.target.files?.[0] || null)}
                    className="w-full text-xs text-slate-600"
                  />
                </div>
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <input
                    type="text"
                    value={ceoName}
                    onChange={(e) => setCeoName(e.target.value)}
                    placeholder="Founder & CEO Full Name"
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    value={ceoTitle}
                    onChange={(e) => setCeoTitle(e.target.value)}
                    placeholder="Signatory 2 Title"
                    className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setCeoSigFile(e.target.files?.[0] || null)}
                    className="w-full text-xs text-slate-600"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-slate-900 py-2 text-xs font-semibold text-white hover:bg-blue-600 cursor-pointer"
                >
                  Save Signatures
                </button>
              </form>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {certificates.map((cert) => {
                const verifyHref = `/verify-certificate?id=${encodeURIComponent(cert.certificateId)}`;
                const qrUrl =
                  typeof window !== 'undefined'
                    ? `${window.location.origin}${verifyHref}`
                    : verifyHref;
                return (
                  <div
                    key={cert.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="rounded-lg border border-slate-200 p-1 bg-white shrink-0">
                        <QRCodeSVG value={qrUrl} size={48} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-blue-600">
                            {cert.certificateId}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              cert.status === 'VALID'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {cert.status}
                          </span>
                        </div>
                        <p className="font-semibold text-sm text-slate-900 mt-0.5">
                          {cert.studentName}
                        </p>
                        <p className="text-xs text-slate-500">
                          {cert.courseTitle} · {cert.issueDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to={verifyHref}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-600"
                      >
                        Verify View <ExternalLink className="h-3 w-3" />
                      </Link>
                      <button
                        type="button"
                        onClick={async () => {
                          await toggleCertificateStatus(cert.id);
                          notify(`Updated status for ${cert.certificateId}`);
                        }}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                          cert.status === 'VALID'
                            ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                            : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        }`}
                      >
                        {cert.status === 'VALID' ? 'Revoke' : 'Reinstate'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* COURSES, COHORTS & WAITLIST */}
        {tab === 'courses' && (
          <div className="space-y-8">
            {/* Add New Course */}
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!newCourseTitle.trim()) return;
                const slug = newCourseTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                const next = [
                  ...courses,
                  {
                    id: `crs-${Date.now()}`,
                    slug,
                    title: newCourseTitle.trim(),
                    shortDescription:
                      newCourseDesc.trim() || 'Structured, instructor-led professional training program.',
                    detailedDescription:
                      newCourseDesc.trim() || 'Structured, instructor-led professional training program.',
                    category: newCourseCategory,
                    level: newCourseLevel,
                    duration: newCourseDuration.trim() || '10 Weeks',
                    format: 'Hybrid (Google Meet + Recorded Lessons + Telegram)',
                    instructorId: 'inst-1',
                    price: newCoursePrice.trim() || '4,500 ETB',
                    upcomingStartDate: newCourseStart.trim() || 'TBD',
                    registrationDeadline: newCourseDeadline.trim() || undefined,
                    cohortName: 'Upcoming Cohort',
                    enrollmentStatus: newCourseStatus,
                    targetAudience: 'Learners building practical technology skills.',
                    learningObjectives: ['Master core concepts through hands-on projects'],
                    curriculum: ['Module 1: Core Foundations', 'Module 2: Practical Projects'],
                    weeklySchedule: '2 Live Google Meet Sessions / Week',
                    prerequisites: 'Basic computer literacy.',
                    teachingApproach: ['Recorded lessons', 'Live Google Meet classes', 'Practical assignments'],
                    practicalAssignments: ['Weekly coding exercises'],
                    projects: ['Capstone Project'],
                    liveSessionInfo: 'Google Meet + Private Telegram cohort group.',
                    paymentDetails: 'Official payment instructions provided after application.',
                    faqs: [],
                  },
                ];
                setCourses(next);
                await syncCollection('courses', next);
                setNewCourseTitle('');
                setNewCourseStart('');
                setNewCourseDeadline('');
                setNewCourseDesc('');
                notify('New course added and published.');
              }}
              className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" /> Add New Academy Course
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  required
                  value={newCourseTitle}
                  onChange={(e) => setNewCourseTitle(e.target.value)}
                  placeholder="Course Title *"
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <select
                  value={newCourseCategory}
                  onChange={(e) => setNewCourseCategory(e.target.value as CourseCategory)}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                >
                  <option>Software Development</option>
                  <option>Databases</option>
                  <option>Artificial Intelligence</option>
                  <option>Cybersecurity</option>
                </select>
                <select
                  value={newCourseLevel}
                  onChange={(e) =>
                    setNewCourseLevel(e.target.value as 'Beginner' | 'Intermediate' | 'Advanced')
                  }
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
                <select
                  value={newCourseStatus}
                  onChange={(e) => setNewCourseStatus(e.target.value as CourseStatus)}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
                >
                  <option>Registration Open</option>
                  <option>Upcoming</option>
                  <option>Coming Soon</option>
                  <option>Currently Running</option>
                  <option>Registration Closed</option>
                </select>
                <input
                  type="text"
                  value={newCourseDuration}
                  onChange={(e) => setNewCourseDuration(e.target.value)}
                  placeholder="Duration (e.g. 10 Weeks)"
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  value={newCoursePrice}
                  onChange={(e) => setNewCoursePrice(e.target.value)}
                  placeholder="Price (e.g. 4,500 ETB)"
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  value={newCourseStart}
                  onChange={(e) => setNewCourseStart(e.target.value)}
                  placeholder="Course Start Date"
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  value={newCourseDeadline}
                  onChange={(e) => setNewCourseDeadline(e.target.value)}
                  placeholder="Registration End Date"
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={newCourseDesc}
                  onChange={(e) => setNewCourseDesc(e.target.value)}
                  placeholder="Short course description..."
                  className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer shrink-0"
                >
                  + Add Course
                </button>
              </div>
            </form>

            {/* Edit Existing Courses */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Manage Courses (Price, Duration, Start Date, Registration End Date &amp; Status)
                </h2>
                <button
                  type="button"
                  onClick={async () => {
                    await syncCollection('courses', courses);
                    notify('All course updates saved and synced!');
                  }}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600 cursor-pointer self-start sm:self-auto"
                >
                  Save All Course Changes
                </button>
              </div>

              {courses.map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">{c.title}</p>
                      <p className="text-xs text-slate-500">{c.category} · {c.level}</p>
                    </div>
                    <select
                      value={c.enrollmentStatus}
                      onChange={async (e) => {
                        const next = courses.map((x) =>
                          x.id === c.id
                            ? { ...x, enrollmentStatus: e.target.value as CourseStatus }
                            : x
                        );
                        setCourses(next);
                        await syncCollection('courses', next);
                        notify(`Updated status for ${c.title}`);
                      }}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                        c.enrollmentStatus === 'Registration Open'
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-slate-300 bg-slate-50 text-slate-700'
                      }`}
                    >
                      <option>Registration Open</option>
                      <option>Upcoming</option>
                      <option>Coming Soon</option>
                      <option>Currently Running</option>
                      <option>Registration Closed</option>
                      <option>Completed</option>
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({
                          label: `course "${c.title}"`,
                          onConfirm: async () => {
                            const next = courses.filter((x) => x.id !== c.id);
                            setCourses(next);
                            await syncCollection('courses', next);
                            notify('Course deleted.');
                          },
                        })
                      }
                      className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                      aria-label="Delete Course"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1">
                        Price / Tuition
                      </label>
                      <input
                        type="text"
                        value={c.price}
                        onChange={(e) =>
                          setCourses((prev) =>
                            prev.map((x) => (x.id === c.id ? { ...x, price: e.target.value } : x))
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1">
                        Duration
                      </label>
                      <input
                        type="text"
                        value={c.duration}
                        onChange={(e) =>
                          setCourses((prev) =>
                            prev.map((x) =>
                              x.id === c.id ? { ...x, duration: e.target.value } : x
                            )
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1">
                        Course Start Date
                      </label>
                      <input
                        type="text"
                        value={c.upcomingStartDate}
                        onChange={(e) =>
                          setCourses((prev) =>
                            prev.map((x) =>
                              x.id === c.id ? { ...x, upcomingStartDate: e.target.value } : x
                            )
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1">
                        Registration End Date
                      </label>
                      <input
                        type="text"
                        value={c.registrationDeadline || ''}
                        placeholder="e.g. December 12, 2026"
                        onChange={(e) =>
                          setCourses((prev) =>
                            prev.map((x) =>
                              x.id === c.id
                                ? { ...x, registrationDeadline: e.target.value }
                                : x
                            )
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Active &amp; Upcoming Cohorts
                </h2>
                {cohorts.map((ch) => (
                  <div
                    key={ch.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs space-y-1"
                  >
                    <div className="flex justify-between font-semibold text-slate-900">
                      <span>{ch.name}</span>
                      <span className="text-blue-600">{ch.status}</span>
                    </div>
                    <p className="text-slate-600">
                      Instructor: {ch.instructorName} · {ch.enrolledCount}/{ch.capacity} seats
                    </p>
                    <p className="text-slate-500">{ch.schedule}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Coming Soon Waitlist ({waitlist.length})
                </h2>
                {waitlist.map((w) => (
                  <div
                    key={w.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">{w.fullName}</p>
                      <p className="text-slate-600">
                        {w.email} {w.phone ? `· ${w.phone}` : ''}
                      </p>
                    </div>
                    <span className="rounded bg-blue-100 px-2 py-0.5 font-mono text-[11px] text-blue-800">
                      {w.courseTitle}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* INQUIRIES */}
        {tab === 'inquiries' && (
          <div className="space-y-4">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-cyan-300">
                      {inq.mode}
                    </span>
                    <span className="font-semibold text-slate-900 text-sm">{inq.subject}</span>
                    <span className="text-xs text-slate-500">· {inq.submittedAt}</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    From: <span className="font-medium">{inq.fullName}</span> ({inq.email})
                    {inq.organization ? ` · ${inq.organization}` : ''}
                  </p>
                  <p className="text-sm text-slate-700 pt-1">{inq.message}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await updateInquiryStatus(
                      inq.id,
                      inq.status === 'New' ? 'Reviewed' : 'New'
                    );
                    notify('Inquiry status updated.');
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold shrink-0 cursor-pointer ${
                    inq.status === 'Reviewed'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {inq.status}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* PROJECTS */}
        {tab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleAddProject}
              className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-4 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                  {editingProjId ? (
                    <>
                      <Pencil className="h-4 w-4 text-blue-600" /> Edit Project
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 text-blue-600" /> Add New Project
                    </>
                  )}
                </h2>
                {editingProjId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProjId(null);
                      setNewProjTitle('');
                      setNewProjOverview('');
                      setNewProjImage('/images/project-platform.jpg');
                    }}
                    className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <input
                type="text"
                required
                value={newProjTitle}
                onChange={(e) => setNewProjTitle(e.target.value)}
                placeholder="Project title *"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newProjCategory}
                  onChange={(e) => setNewProjCategory(e.target.value as ProjectCategory)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  <option>Websites</option>
                  <option>Web Applications</option>
                  <option>Mobile Applications</option>
                  <option>Software Solutions</option>
                  <option>AI Projects</option>
                  <option>Experimental Projects</option>
                  <option>Company Products</option>
                </select>
                <select
                  value={newProjStatus}
                  onChange={(e) =>
                    setNewProjStatus(e.target.value as 'Completed' | 'Ongoing' | 'Upcoming')
                  }
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  <option>Completed</option>
                  <option>Ongoing</option>
                  <option>Upcoming</option>
                </select>
              </div>
              <input
                type="text"
                value={newProjTech}
                onChange={(e) => setNewProjTech(e.target.value)}
                placeholder="Technologies (comma separated)"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
              <textarea
                rows={3}
                value={newProjOverview}
                onChange={(e) => setNewProjOverview(e.target.value)}
                placeholder="Project overview & description..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />

              {/* Image Binding */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
                <label className="block text-[11px] font-mono uppercase text-slate-500">
                  Project Image (Upload or URL)
                </label>
                <input
                  type="text"
                  value={newProjImage}
                  onChange={(e) => setNewProjImage(e.target.value)}
                  placeholder="/images/project-platform.jpg"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono"
                />
                <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-600 cursor-pointer">
                  <ImageIcon className="h-3.5 w-3.5 text-blue-600" />
                  <span>Upload Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadAdminImage(f);
                      if (url) {
                        setNewProjImage(url);
                        notify('Image uploaded!');
                      }
                    }}
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer"
              >
                {editingProjId ? 'Save Project Changes' : 'Publish Project'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-12 w-16 rounded-lg object-cover bg-slate-100 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-slate-900 truncate">{p.title}</p>
                      <p className="text-xs text-slate-500">
                        {p.category} · {p.status}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProjId(p.id);
                        setNewProjTitle(p.title);
                        setNewProjCategory(p.category);
                        setNewProjStatus(p.status);
                        setNewProjOverview(p.overview);
                        setNewProjTech(p.technologies.join(', '));
                        setNewProjImage(p.image);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-600 cursor-pointer"
                    >
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({
                          label: `project "${p.title}"`,
                          onConfirm: async () => {
                            const next = projects.filter((x) => x.id !== p.id);
                            setProjects(next);
                            await syncCollection('projects', next);
                            notify('Project deleted.');
                          },
                        })
                      }
                      className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                      aria-label="Delete Project"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ARTICLES */}
        {tab === 'articles' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleAddArticle}
              className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-4 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                  {editingArtId ? (
                    <>
                      <Pencil className="h-4 w-4 text-blue-600" /> Edit Insight Article
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 text-blue-600" /> Publish Insight Article
                    </>
                  )}
                </h2>
                {editingArtId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingArtId(null);
                      setNewArtTitle('');
                      setNewArtExcerpt('');
                      setNewArtImage('/images/hero-tech.jpg');
                    }}
                    className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <input
                type="text"
                required
                value={newArtTitle}
                onChange={(e) => setNewArtTitle(e.target.value)}
                placeholder="Article title *"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
              <select
                value={newArtCategory}
                onChange={(e) => setNewArtCategory(e.target.value as InsightCategory)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm bg-white"
              >
                <option>Technology Insights</option>
                <option>Software Development</option>
                <option>Artificial Intelligence</option>
                <option>Cybersecurity</option>
                <option>Company Updates</option>
                <option>Educational Articles</option>
              </select>
              <textarea
                rows={3}
                value={newArtExcerpt}
                onChange={(e) => setNewArtExcerpt(e.target.value)}
                placeholder="Article summary & content..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />

              {/* Image Binding */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
                <label className="block text-[11px] font-mono uppercase text-slate-500">
                  Featured Image (Upload or URL)
                </label>
                <input
                  type="text"
                  value={newArtImage}
                  onChange={(e) => setNewArtImage(e.target.value)}
                  placeholder="/images/hero-tech.jpg"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono"
                />
                <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-600 cursor-pointer">
                  <ImageIcon className="h-3.5 w-3.5 text-blue-600" />
                  <span>Upload Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadAdminImage(f);
                      if (url) {
                        setNewArtImage(url);
                        notify('Image uploaded!');
                      }
                    }}
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer"
              >
                {editingArtId ? 'Save Article Changes' : 'Publish Article'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {articles.map((a) => (
                <div
                  key={a.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={a.featuredImage}
                      alt={a.title}
                      className="h-12 w-16 rounded-lg object-cover bg-slate-100 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-slate-900 truncate">{a.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {a.category} · {a.publishedAt}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingArtId(a.id);
                        setNewArtTitle(a.title);
                        setNewArtCategory(a.category);
                        setNewArtExcerpt(a.excerpt);
                        setNewArtImage(a.featuredImage);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-600 cursor-pointer"
                    >
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({
                          label: `article "${a.title}"`,
                          onConfirm: async () => {
                            const next = articles.filter((x) => x.id !== a.id);
                            setArticles(next);
                            await syncCollection('articles', next);
                            notify('Article deleted.');
                          },
                        })
                      }
                      className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                      aria-label="Delete Article"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* POSTS */}
        {tab === 'posts' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!newPostTitle.trim()) return;
                const next = editingPostId
                  ? posts.map((p) =>
                      p.id === editingPostId
                        ? {
                            ...p,
                            title: newPostTitle.trim(),
                            category: newPostCategory,
                            summary: newPostSummary.trim() || p.summary,
                            body: newPostBody.trim() || p.body,
                            image: newPostImage.trim() || p.image,
                          }
                        : p
                    )
                  : [
                      {
                        id: `post-${Date.now()}`,
                        title: newPostTitle.trim(),
                        category: newPostCategory,
                        summary: newPostSummary.trim() || newPostTitle.trim(),
                        body: newPostBody.trim() || newPostSummary.trim() || newPostTitle.trim(),
                        author: adminUser?.name || 'QineSystems',
                        publishedAt: new Date().toISOString().slice(0, 10),
                        pinned: false,
                        image: newPostImage.trim() || '/images/hero-tech.jpg',
                        reactions: { like: 0, celebrate: 0, insightful: 0 },
                      },
                      ...posts,
                    ];
                setPosts(next);
                await syncCollection('posts', next);
                setEditingPostId(null);
                setNewPostTitle('');
                setNewPostSummary('');
                setNewPostBody('');
                setNewPostImage('/images/hero-tech.jpg');
                notify(editingPostId ? 'Post updated.' : 'Post published to /posts!');
              }}
              className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-4 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                  {editingPostId ? (
                    <>
                      <Pencil className="h-4 w-4 text-blue-600" /> Edit Post
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 text-blue-600" /> Publish New Post
                    </>
                  )}
                </h2>
                {editingPostId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPostId(null);
                      setNewPostTitle('');
                      setNewPostSummary('');
                      setNewPostBody('');
                      setNewPostImage('/images/hero-tech.jpg');
                    }}
                    className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <input
                type="text"
                required
                value={newPostTitle}
                onChange={(e) => setNewPostTitle(e.target.value)}
                placeholder="Post title *"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
              <select
                value={newPostCategory}
                onChange={(e) => setNewPostCategory(e.target.value as PostCategory)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
              >
                <option>Company News</option>
                <option>Product Release</option>
                <option>Academy Update</option>
                <option>Engineering Note</option>
                <option>Event</option>
              </select>
              <input
                type="text"
                value={newPostSummary}
                onChange={(e) => setNewPostSummary(e.target.value)}
                placeholder="Short summary..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
              <textarea
                rows={3}
                value={newPostBody}
                onChange={(e) => setNewPostBody(e.target.value)}
                placeholder="Full post content..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />

              {/* Image Binding */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
                <label className="block text-[11px] font-mono uppercase text-slate-500">
                  Post Image (Upload or URL)
                </label>
                <input
                  type="text"
                  value={newPostImage}
                  onChange={(e) => setNewPostImage(e.target.value)}
                  placeholder="/images/hero-tech.jpg"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono"
                />
                <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-600 cursor-pointer">
                  <ImageIcon className="h-3.5 w-3.5 text-blue-600" />
                  <span>Upload Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadAdminImage(f);
                      if (url) {
                        setNewPostImage(url);
                        notify('Image uploaded!');
                      }
                    }}
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer"
              >
                {editingPostId ? 'Save Post Changes' : 'Publish Post'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {posts.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {p.image && (
                      <img
                        src={p.image}
                        alt={p.title}
                        className="h-12 w-16 rounded-lg object-cover bg-slate-100 shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-slate-900 truncate">{p.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {p.category} · {p.publishedAt} {p.pinned ? '· Pinned' : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPostId(p.id);
                        setNewPostTitle(p.title);
                        setNewPostCategory(p.category);
                        setNewPostSummary(p.summary);
                        setNewPostBody(p.body);
                        setNewPostImage(p.image || '/images/hero-tech.jpg');
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-600 cursor-pointer"
                    >
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const next = posts.map((x) =>
                          x.id === p.id ? { ...x, pinned: !x.pinned } : x
                        );
                        setPosts(next);
                        await syncCollection('posts', next);
                        notify(p.pinned ? 'Post unpinned.' : 'Post pinned.');
                      }}
                      className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-600 cursor-pointer"
                    >
                      {p.pinned ? 'Unpin' : 'Pin'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDelete({
                          label: `post "${p.title}"`,
                          onConfirm: async () => {
                            const next = posts.filter((x) => x.id !== p.id);
                            setPosts(next);
                            await syncCollection('posts', next);
                            notify('Post deleted.');
                          },
                        })
                      }
                      className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                      aria-label="Delete Post"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* COMPANY, PAYMENT & ALERTS */}
        {tab === 'company' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Company Identity &amp; Contact Info
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono text-slate-500 mb-1">Company Name</label>
                  <input
                    type="text"
                    value={companyInfo.name}
                    onChange={(e) => setCompanyInfo((prev) => ({ ...prev, name: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-slate-500 mb-1">Official Email</label>
                  <input
                    type="email"
                    value={companyInfo.email}
                    onChange={(e) => setCompanyInfo((prev) => ({ ...prev, email: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-slate-500 mb-1">Phone</label>
                  <input
                    type="text"
                    value={companyInfo.phone}
                    onChange={(e) => setCompanyInfo((prev) => ({ ...prev, phone: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-slate-500 mb-1">Location</label>
                  <input
                    type="text"
                    value={companyInfo.location}
                    onChange={(e) => setCompanyInfo((prev) => ({ ...prev, location: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-mono text-slate-500 mb-1">Tagline</label>
                <input
                  type="text"
                  value={companyInfo.tagline}
                  onChange={(e) => setCompanyInfo((prev) => ({ ...prev, tagline: e.target.value }))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  value={companyInfo.github}
                  onChange={(e) => setCompanyInfo((prev) => ({ ...prev, github: e.target.value }))}
                  placeholder="GitHub URL"
                  className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={companyInfo.linkedin}
                  onChange={(e) => setCompanyInfo((prev) => ({ ...prev, linkedin: e.target.value }))}
                  placeholder="LinkedIn URL"
                  className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={companyInfo.xTwitter}
                  onChange={(e) => setCompanyInfo((prev) => ({ ...prev, xTwitter: e.target.value }))}
                  placeholder="X / Twitter URL"
                  className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <button
                type="button"
                onClick={async () => {
                  await syncCollection('companyInfo', companyInfo);
                  notify('Company information saved.');
                }}
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                Save Company Info
              </button>
            </div>

            <form
              onSubmit={handleAddAnnouncement}
              className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-slate-900">
                Homepage Announcement Banner
              </h2>
              <input
                type="text"
                value={newAnn}
                onChange={(e) => setNewAnn(e.target.value)}
                placeholder="New announcement text..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                Publish Announcement
              </button>
              <div className="pt-2 space-y-2">
                {announcements.map((a) => (
                  <p key={a.id} className="text-xs text-slate-600">
                    {a.active ? '● Active: ' : '○ Past: '}
                    {a.title}
                  </p>
                ))}
              </div>
            </form>

            {/* Payment Methods & Accounts Configuration */}
            <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-blue-600" /> Payment Methods &amp; Accounts
                  </h2>
                  <p className="text-xs text-slate-600">
                    Configure the bank accounts, mobile money numbers, account holder names, and
                    instructions displayed to Academy applicants.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await syncCollection('paymentMethods', paymentMethods);
                    notify('Payment methods saved & synced to Academy.');
                  }}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600 cursor-pointer shrink-0"
                >
                  Save All Payment Methods
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paymentMethods.map((pm) => (
                  <div
                    key={pm.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={pm.name}
                        onChange={(e) =>
                          setPaymentMethods((prev) =>
                            prev.map((x) => (x.id === pm.id ? { ...x, name: e.target.value } : x))
                          )
                        }
                        className="font-semibold text-sm text-slate-900 bg-white border border-slate-300 rounded-lg px-2.5 py-1 flex-1"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setPaymentMethods((prev) =>
                            prev.map((x) => (x.id === pm.id ? { ...x, active: !x.active } : x))
                          )
                        }
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                          pm.active
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {pm.active ? 'Active' : 'Hidden'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDelete({
                            label: `payment method "${pm.name}"`,
                            onConfirm: async () => {
                              const next = paymentMethods.filter((x) => x.id !== pm.id);
                              setPaymentMethods(next);
                              await syncCollection('paymentMethods', next);
                              notify('Payment method deleted.');
                            },
                          })
                        }
                        className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                        aria-label="Delete Payment Method"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={pm.accountNumber}
                        onChange={(e) =>
                          setPaymentMethods((prev) =>
                            prev.map((x) =>
                              x.id === pm.id ? { ...x, accountNumber: e.target.value } : x
                            )
                          )
                        }
                        placeholder="Account Number"
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono"
                      />
                      <input
                        type="text"
                        value={pm.accountName}
                        onChange={(e) =>
                          setPaymentMethods((prev) =>
                            prev.map((x) =>
                              x.id === pm.id ? { ...x, accountName: e.target.value } : x
                            )
                          )
                        }
                        placeholder="Account Holder Name"
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <input
                      type="text"
                      value={pm.instructions}
                      onChange={(e) =>
                        setPaymentMethods((prev) =>
                          prev.map((x) =>
                            x.id === pm.id ? { ...x, instructions: e.target.value } : x
                          )
                        )
                      }
                      placeholder="Payment instructions"
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!pmName.trim() || !pmAccountNumber.trim()) return;
                  const next = [
                    ...paymentMethods,
                    {
                      id: `pm-${Date.now()}`,
                      name: pmName.trim(),
                      accountNumber: pmAccountNumber.trim(),
                      accountName: pmAccountName.trim() || companyInfo.name,
                      instructions: pmInstructions.trim(),
                      active: true,
                    },
                  ];
                  setPaymentMethods(next);
                  await syncCollection('paymentMethods', next);
                  setPmName('');
                  setPmAccountNumber('');
                  setPmAccountName('');
                  setPmInstructions('');
                  notify('Payment method added.');
                }}
                className="grid grid-cols-1 sm:grid-cols-5 gap-2 border-t border-slate-100 pt-4"
              >
                <input
                  type="text"
                  required
                  value={pmName}
                  onChange={(e) => setPmName(e.target.value)}
                  placeholder="Method (e.g. Awash Bank)"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  value={pmAccountNumber}
                  onChange={(e) => setPmAccountNumber(e.target.value)}
                  placeholder="Account Number"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                />
                <input
                  type="text"
                  value={pmAccountName}
                  onChange={(e) => setPmAccountName(e.target.value)}
                  placeholder="Account Name"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={pmInstructions}
                  onChange={(e) => setPmInstructions(e.target.value)}
                  placeholder="Instructions (Optional)"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-500 cursor-pointer"
                >
                  + Add Method
                </button>
              </form>
            </div>

            {/* Team Members & Academy Instructors */}
            <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Team Profiles &amp; Academy Instructors
                  </h2>
                  <p className="text-xs text-slate-600">
                    Update real team member and instructor names, titles, and biographies displayed
                    on About Us and QineSystems Academy.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await Promise.all([
                      syncCollection('team', team),
                      syncCollection('instructors', instructors),
                    ]);
                    notify('Team & Instructor profiles saved!');
                  }}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600 cursor-pointer shrink-0"
                >
                  Save Team &amp; Instructors
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Company Team Members */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500 font-semibold">
                      Company Team Members ({team.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setTeam((prev) => [
                          ...prev,
                          {
                            id: `tm-${Date.now()}`,
                            name: 'New Team Member',
                            position: 'Role / Title',
                            bio: 'Professional biography...',
                            expertise: ['Software Engineering'],
                            avatarInitials: 'NT',
                          },
                        ])
                      }
                      className="rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-blue-500 cursor-pointer"
                    >
                      + Add Member
                    </button>
                  </div>

                  {team.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {m.avatarUrl ? (
                            <img
                              src={m.avatarUrl}
                              alt={m.name}
                              className="h-9 w-9 rounded-lg object-cover border border-slate-200"
                            />
                          ) : (
                            <div className="h-9 w-9 rounded-lg bg-[#090D16] text-cyan-300 flex items-center justify-center text-xs font-bold">
                              {m.avatarInitials}
                            </div>
                          )}
                          <label className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-blue-600 cursor-pointer">
                            Upload Photo
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const f = e.target.files?.[0];
                                if (!f) return;
                                const url = await uploadAdminImage(f);
                                if (url) {
                                  setTeam((prev) =>
                                    prev.map((x) => (x.id === m.id ? { ...x, avatarUrl: url } : x))
                                  );
                                  notify('Team photo uploaded (click Save Team & Instructors).');
                                }
                              }}
                            />
                          </label>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDelete({
                              label: `team member "${m.name}"`,
                              onConfirm: async () => {
                                const next = team.filter((x) => x.id !== m.id);
                                setTeam(next);
                                await syncCollection('team', next);
                                notify('Team member deleted.');
                              },
                            })
                          }
                          className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                          aria-label="Delete Team Member"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={m.name}
                          onChange={(e) => {
                            const val = e.target.value;
                            const initials = val
                              .split(' ')
                              .filter(Boolean)
                              .map((p) => p[0]?.toUpperCase())
                              .slice(0, 2)
                              .join('');
                            setTeam((prev) =>
                              prev.map((x) =>
                                x.id === m.id
                                  ? { ...x, name: val, avatarInitials: initials || x.avatarInitials }
                                  : x
                              )
                            );
                          }}
                          placeholder="Full Name"
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                        />
                        <input
                          type="text"
                          value={m.position}
                          onChange={(e) =>
                            setTeam((prev) =>
                              prev.map((x) =>
                                x.id === m.id ? { ...x, position: e.target.value } : x
                              )
                            )
                          }
                          placeholder="Position / Title"
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={m.bio}
                        onChange={(e) =>
                          setTeam((prev) =>
                            prev.map((x) => (x.id === m.id ? { ...x, bio: e.target.value } : x))
                          )
                        }
                        placeholder="Short biography"
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={m.expertise.join(', ')}
                        onChange={(e) =>
                          setTeam((prev) =>
                            prev.map((x) =>
                              x.id === m.id
                                ? {
                                    ...x,
                                    expertise: e.target.value
                                      .split(',')
                                      .map((s) => s.trim())
                                      .filter(Boolean),
                                  }
                                : x
                            )
                          )
                        }
                        placeholder="Expertise tags (comma separated)"
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={m.linkedin || ''}
                          onChange={(e) =>
                            setTeam((prev) =>
                              prev.map((x) =>
                                x.id === m.id ? { ...x, linkedin: e.target.value } : x
                              )
                            )
                          }
                          placeholder="LinkedIn URL"
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                        <input
                          type="text"
                          value={m.github || ''}
                          onChange={(e) =>
                            setTeam((prev) =>
                              prev.map((x) =>
                                x.id === m.id ? { ...x, github: e.target.value } : x
                              )
                            )
                          }
                          placeholder="GitHub URL"
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Academy Instructors */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500 font-semibold">
                      Academy Instructors ({instructors.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setInstructors((prev) => [
                          ...prev,
                          {
                            id: `inst-${Date.now()}`,
                            name: 'New Instructor',
                            role: 'Instructor',
                            background: 'Industry practitioner...',
                            skills: ['JavaScript', 'Git'],
                            experience: '5+ Years Experience',
                            specialization: 'Software Engineering',
                            avatarInitials: 'NI',
                            portfolioUrl: 'https://github.com/qinesystems',
                          },
                        ])
                      }
                      className="rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-blue-500 cursor-pointer"
                    >
                      + Add Instructor
                    </button>
                  </div>

                  {instructors.map((inst) => (
                    <div
                      key={inst.id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {inst.avatarUrl ? (
                            <img
                              src={inst.avatarUrl}
                              alt={inst.name}
                              className="h-9 w-9 rounded-lg object-cover border border-slate-200"
                            />
                          ) : (
                            <div className="h-9 w-9 rounded-lg bg-[#090D16] text-cyan-300 flex items-center justify-center text-xs font-bold">
                              {inst.avatarInitials}
                            </div>
                          )}
                          <label className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-blue-600 cursor-pointer">
                            Upload Photo
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const f = e.target.files?.[0];
                                if (!f) return;
                                const url = await uploadAdminImage(f);
                                if (url) {
                                  setInstructors((prev) =>
                                    prev.map((x) =>
                                      x.id === inst.id ? { ...x, avatarUrl: url } : x
                                    )
                                  );
                                  notify('Instructor photo uploaded (click Save Team & Instructors).');
                                }
                              }}
                            />
                          </label>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDelete({
                              label: `instructor "${inst.name}"`,
                              onConfirm: async () => {
                                const next = instructors.filter((x) => x.id !== inst.id);
                                setInstructors(next);
                                await syncCollection('instructors', next);
                                notify('Instructor deleted.');
                              },
                            })
                          }
                          className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                          aria-label="Delete Instructor"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={inst.name}
                          onChange={(e) => {
                            const val = e.target.value;
                            const initials = val
                              .split(' ')
                              .filter(Boolean)
                              .map((p) => p[0]?.toUpperCase())
                              .slice(0, 2)
                              .join('');
                            setInstructors((prev) =>
                              prev.map((x) =>
                                x.id === inst.id
                                  ? {
                                      ...x,
                                      name: val,
                                      avatarInitials: initials || x.avatarInitials,
                                    }
                                  : x
                              )
                            );
                          }}
                          placeholder="Instructor Name"
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                        />
                        <input
                          type="text"
                          value={inst.role}
                          onChange={(e) =>
                            setInstructors((prev) =>
                              prev.map((x) =>
                                x.id === inst.id ? { ...x, role: e.target.value } : x
                              )
                            )
                          }
                          placeholder="Role"
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={inst.background}
                        onChange={(e) =>
                          setInstructors((prev) =>
                            prev.map((x) =>
                              x.id === inst.id ? { ...x, background: e.target.value } : x
                            )
                          )
                        }
                        placeholder="Instructor background"
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={inst.experience}
                          onChange={(e) =>
                            setInstructors((prev) =>
                              prev.map((x) =>
                                x.id === inst.id ? { ...x, experience: e.target.value } : x
                              )
                            )
                          }
                          placeholder="Experience"
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                        <input
                          type="text"
                          value={inst.portfolioUrl}
                          onChange={(e) =>
                            setInstructors((prev) =>
                              prev.map((x) =>
                                x.id === inst.id ? { ...x, portfolioUrl: e.target.value } : x
                              )
                            )
                          }
                          placeholder="Portfolio URL"
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <input
                        type="text"
                        value={inst.skills.join(', ')}
                        onChange={(e) =>
                          setInstructors((prev) =>
                            prev.map((x) =>
                              x.id === inst.id
                                ? {
                                    ...x,
                                    skills: e.target.value
                                      .split(',')
                                      .map((s) => s.trim())
                                      .filter(Boolean),
                                  }
                                : x
                            )
                          )
                        }
                        placeholder="Skills (comma separated)"
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Newsletter Subscribers */}
            <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Newsletter Subscribers ({newsletterEmails.length})
                  </h2>
                  <p className="text-xs text-slate-600">
                    Visitors subscribed via the footer &ldquo;Insights &amp; Updates&rdquo; form.
                  </p>
                </div>
                {newsletterEmails.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const csv = 'Email\n' + newsletterEmails.map((e) => `"${e}"`).join('\n');
                      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'qinesystems-newsletter-subscribers.csv';
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 cursor-pointer shrink-0"
                  >
                    <Download className="h-3.5 w-3.5" /> Export Subscribers CSV
                  </button>
                )}
              </div>

              {newsletterEmails.length === 0 ? (
                <p className="text-xs text-slate-500">No newsletter subscribers yet.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {newsletterEmails.map((em) => (
                    <span
                      key={em}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-mono text-slate-700"
                    >
                      {em}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Telegram Bot Notifications */}
            <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Telegram Bot Notifications
                  </h2>
                  <p className="text-xs text-slate-600">
                    Receive real-time alerts for new Academy registrations, payment receipts,
                    waitlist signups, inquiries, and issued certificates.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    const res = await fetch('/api/admin/telegram/status', {
                      headers: { Authorization: `Bearer ${adminToken}` },
                    });
                    if (res.ok) {
                      const data = await res.json();
                      setTgBotUsername(data.bot?.username || 'Connected');
                      setTgChatId(data.chatId || '');
                      notify('Loaded Telegram bot status.');
                    }
                  }}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-blue-600 cursor-pointer shrink-0"
                >
                  Check Bot Status
                </button>
              </div>

              {tgBotUsername && (
                <p className="text-xs font-mono text-emerald-700">
                  Connected Bot: @{tgBotUsername}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={tgChatId}
                  onChange={(e) => setTgChatId(e.target.value)}
                  placeholder="Admin Chat ID (e.g. 123456789)"
                  className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-mono"
                />
                <button
                  type="button"
                  onClick={async () => {
                    const res = await fetch('/api/admin/telegram/detect', {
                      method: 'POST',
                      headers: { Authorization: `Bearer ${adminToken}` },
                    });
                    if (res.ok) {
                      const data = await res.json();
                      setTgChats(data.chats || []);
                      if (data.chats?.[0]?.id) {
                        setTgChatId(data.chats[0].id);
                        notify('Detected recent Telegram chat!');
                      } else {
                        notify('Send /start to your bot in Telegram first, then click Detect.');
                      }
                    }
                  }}
                  className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 cursor-pointer"
                >
                  Detect My Chat ID
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch('/api/admin/telegram/chat-id', {
                      method: 'PUT',
                      headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${adminToken}`,
                      },
                      body: JSON.stringify({ chatId: tgChatId }),
                    });
                    notify('Telegram Chat ID saved.');
                  }}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Save Chat ID
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    setTgFeedback(null);
                    const res = await fetch('/api/admin/telegram/test', {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${adminToken}`,
                      },
                      body: JSON.stringify({ chatId: tgChatId }),
                    });
                    const data = await res.json();
                    if (data.ok) {
                      setTgFeedback({ ok: true, text: 'Test alert sent! Check your Telegram.' });
                      notify('Test notification sent to Telegram!');
                    } else {
                      const errText = data.description?.includes('chat not found')
                        ? 'Telegram says "chat not found". Open @QIneSystemsBot in Telegram, tap Start (/start), then click Detect My Chat ID and Send Test Alert.'
                        : data.description || 'Failed to send alert. Check Chat ID.';
                      setTgFeedback({ ok: false, text: errText });
                      notify(errText);
                    }
                  }}
                  className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 cursor-pointer"
                >
                  Send Test Alert
                </button>
              </div>

              {tgFeedback && (
                <div
                  className={`rounded-xl border px-4 py-3 text-xs ${
                    tgFeedback.ok
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-amber-200 bg-amber-50 text-amber-900'
                  }`}
                >
                  {tgFeedback.text}
                </div>
              )}

              {tgChats.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {tgChats.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setTgChatId(c.id)}
                      className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-mono text-blue-800 cursor-pointer"
                    >
                      {c.title} ({c.id})
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm px-4"
          onClick={() => setConfirmDelete(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-rose-600">
              <AlertTriangle className="h-6 w-6 shrink-0" />
              <h3 className="font-display text-lg font-bold text-slate-900">
                Confirm Deletion
              </h3>
            </div>
            <p className="text-sm text-slate-600">
              Are you sure you want to delete{' '}
              <span className="font-semibold text-slate-900">{confirmDelete.label}</span>?
              This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  const fn = confirmDelete.onConfirm;
                  setConfirmDelete(null);
                  await fn();
                }}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500 cursor-pointer"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
