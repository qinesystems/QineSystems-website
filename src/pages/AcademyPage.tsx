import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  GraduationCap,
  Map,
  BookOpen,
  ClipboardCheck,
  CheckCircle2,
  Clock,
  Users,
  Search,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Award,
  Video,
  Code2,
  ExternalLink,
  Bell,
  ShieldCheck,
  HelpCircle,
  MessageSquare,
  X,
  Upload,
  Copy,
  Check,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Logo } from '../components/Logo';
import {
  ACADEMY_TESTIMONIALS,
  ACADEMY_FAQS,
  COURSE_CATEGORIES,
  type CourseCategory,
  type CourseItem,
} from '../data/academy';

type AcademyTab =
  | 'home'
  | 'roadmaps'
  | 'courses'
  | 'how-we-teach'
  | 'about'
  | 'contact'
  | 'register';

export const AcademyPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const {
    courses,
    roadmaps,
    completedTopics,
    toggleCompletedTopic,
    addRegistration,
    registrations,
    submitPaymentReceipt,
    addWaitlistEntry,
    addInquiry,
    companyInfo,
    paymentMethods,
    instructors,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AcademyTab>('home');
  const contentRef = useRef<HTMLDivElement>(null);

  const selectTab = (tab: AcademyTab) => {
    setActiveTab(tab);
    requestAnimationFrame(() => {
      contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  // Roadmaps state
  const publishedRoadmaps = useMemo(() => roadmaps.filter((r) => r.published), [roadmaps]);
  const [selectedRoadmapId, setSelectedRoadmapId] = useState<string>(
    publishedRoadmaps[0]?.id || 'rm-beginners'
  );
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>({});

  // Courses state
  const [courseCategory, setCourseCategory] = useState<'All' | CourseCategory>('All');
  const [courseSearch, setCourseSearch] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(
    courses.find((c) => c.slug === 'frontend-development') || courses[0]
  );
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);

  // Notify Me / Waitlist Modal
  const [notifyCourse, setNotifyCourse] = useState<CourseItem | null>(null);
  const [wlName, setWlName] = useState('');
  const [wlEmail, setWlEmail] = useState('');
  const [wlPhone, setWlPhone] = useState('');
  const [wlConfirmed, setWlConfirmed] = useState(false);

  // Registration Form State
  const openCourses = useMemo(
    () => courses.filter((c) => c.enrollmentStatus === 'Registration Open'),
    [courses]
  );
  const [regCourseId, setRegCourseId] = useState<string>(openCourses[0]?.id || 'crs-frontend');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Addis Ababa');
  const [experienceLevel, setExperienceLevel] = useState('Absolute Beginner');
  const [motivation, setMotivation] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(true);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [regSubmitting, setRegSubmitting] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [inlineWlSubmitting, setInlineWlSubmitting] = useState(false);
  const [inlineWlConfirmed, setInlineWlConfirmed] = useState(false);
  const [inlineWlError, setInlineWlError] = useState<string | null>(null);

  const selectedRegCourse = useMemo(
    () => courses.find((c) => c.id === regCourseId) || openCourses[0] || courses[0] || null,
    [courses, regCourseId, openCourses]
  );

  // Application Status & Payment Receipt Tracker
  const activePaymentMethods = useMemo(
    () => paymentMethods.filter((pm) => pm.active),
    [paymentMethods]
  );
  const [lookupRef, setLookupRef] = useState('');
  const [receiptMethod, setReceiptMethod] = useState(activePaymentMethods[0]?.name || 'Bank Transfer (CBE)');
  const [receiptRef, setReceiptRef] = useState('');
  const [receiptFileName, setReceiptFileName] = useState('');
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [receiptSaved, setReceiptSaved] = useState(false);
  const [receiptSubmitting, setReceiptSubmitting] = useState(false);
  const [receiptError, setReceiptError] = useState<string | null>(null);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [remoteTrackedApp, setRemoteTrackedApp] = useState<typeof registrations[number] | null>(null);

  useEffect(() => {
    if (
      activePaymentMethods.length > 0 &&
      !activePaymentMethods.some((pm) => pm.name === receiptMethod)
    ) {
      setReceiptMethod(activePaymentMethods[0].name);
    }
  }, [activePaymentMethods, receiptMethod]);

  const selectedPaymentMethod = useMemo(
    () =>
      activePaymentMethods.find((pm) => pm.name === receiptMethod) ||
      activePaymentMethods[0] ||
      null,
    [activePaymentMethods, receiptMethod]
  );

  // Instructor / Corporate Training Inquiry
  const [partnerName, setPartnerName] = useState('');
  const [partnerEmail, setPartnerEmail] = useState('');
  const [partnerType, setPartnerType] = useState('Instructor Application');
  const [partnerMsg, setPartnerMsg] = useState('');
  const [partnerSent, setPartnerSent] = useState(false);

  useEffect(() => {
    const tabParam = searchParams.get('tab') as AcademyTab | null;
    const courseSlug = searchParams.get('course');
    const rmSlug = searchParams.get('roadmap');
    if (
      tabParam &&
      ['home', 'roadmaps', 'courses', 'how-we-teach', 'about', 'contact', 'register'].includes(
        tabParam
      )
    ) {
      setActiveTab(tabParam);
    }
    if (courseSlug) {
      const found = courses.find((c) => c.slug === courseSlug);
      if (found) {
        setSelectedCourse(found);
        setActiveTab('courses');
      }
    }
    if (rmSlug) {
      const foundRm = publishedRoadmaps.find((r) => r.slug === rmSlug);
      if (foundRm) {
        setSelectedRoadmapId(foundRm.id);
        setActiveTab('roadmaps');
      }
    }
  }, [searchParams, courses, publishedRoadmaps]);

  const activeRoadmap = useMemo(
    () => publishedRoadmaps.find((r) => r.id === selectedRoadmapId) || publishedRoadmaps[0],
    [publishedRoadmaps, selectedRoadmapId]
  );

  // Expand first stage by default when roadmap changes
  useEffect(() => {
    if (activeRoadmap?.stages[0]) {
      setExpandedStages((prev) => ({
        ...prev,
        [activeRoadmap.stages[0].id]: true,
      }));
    }
  }, [activeRoadmap]);

  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      const matchCat = courseCategory === 'All' || c.category === courseCategory;
      const q = courseSearch.trim().toLowerCase();
      const matchQ =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [courses, courseCategory, courseSearch]);

  const featuredOpenCourses = courses.filter((c) => c.enrollmentStatus === 'Registration Open');
  const upcomingCourses = courses.filter((c) => c.enrollmentStatus === 'Coming Soon');

  const handleStartRegister = (course: CourseItem) => {
    if (course.enrollmentStatus !== 'Registration Open') return;
    setRegCourseId(course.id);
    setSubmittedRef(null);
    setActiveTab('register');
    window.scrollTo({ top: 320, behavior: 'smooth' });
  };

  const handleRegistrationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const chosen = courses.find((c) => c.id === regCourseId) || openCourses[0];
    if (!chosen) return;
    setRegSubmitting(true);
    setRegError(null);
    try {
      const saved = await addRegistration({
        courseId: chosen.id,
        courseTitle: chosen.title,
        preferredCohort: chosen.cohortName,
        fullName,
        email,
        phone,
        country: 'Ethiopia',
        city,
        educationLevel: 'General',
        fieldOfStudy: 'General',
        previousExperience: experienceLevel,
        experienceLevel,
        motivation: motivation || 'Enrolling in QineSystems Academy',
        expectations: '',
        discoverySource: 'Website',
        consentAccepted,
        paymentMethod: 'Pending Selection',
        paymentReference: '',
      });
      setSubmittedRef(saved.referenceCode);
      setLookupRef(saved.referenceCode);
      setFullName('');
      setEmail('');
      setPhone('');
      setMotivation('');
    } catch (err) {
      setRegError(
        err instanceof Error
          ? err.message
          : 'Could not submit your application right now. Please try again.'
      );
    } finally {
      setRegSubmitting(false);
    }
  };

  const handleInlineWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRegCourse) return;
    setInlineWlSubmitting(true);
    setInlineWlError(null);
    try {
      await addWaitlistEntry({
        courseId: selectedRegCourse.id,
        courseTitle: selectedRegCourse.title,
        fullName: wlName,
        email: wlEmail,
        phone: wlPhone || undefined,
      });
      setInlineWlConfirmed(true);
      setWlName('');
      setWlEmail('');
      setWlPhone('');
    } catch (err) {
      setInlineWlError(
        err instanceof Error ? err.message : 'Could not join waitlist right now. Please try again.'
      );
    } finally {
      setInlineWlSubmitting(false);
    }
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyCourse) return;
    await addWaitlistEntry({
      courseId: notifyCourse.id,
      courseTitle: notifyCourse.title,
      fullName: wlName,
      email: wlEmail,
      phone: wlPhone || undefined,
    });
    setWlConfirmed(true);
    setWlName('');
    setWlEmail('');
    setWlPhone('');
  };

  useEffect(() => {
    if (!lookupRef.trim()) {
      setRemoteTrackedApp(null);
      return;
    }
    const controller = new AbortController();
    fetch(`/api/registrations/track/${encodeURIComponent(lookupRef.trim())}`, {
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setRemoteTrackedApp(data);
        else setRemoteTrackedApp(null);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [lookupRef, receiptSaved]);

  const trackedApplication = useMemo(() => {
    if (!lookupRef.trim()) return undefined;
    return (
      remoteTrackedApp ||
      registrations.find(
        (r) => r.referenceCode.toLowerCase() === lookupRef.trim().toLowerCase()
      )
    );
  }, [lookupRef, registrations, remoteTrackedApp]);

  const handleReceiptSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackedApplication) return;
    if (!receiptFile && !receiptRef.trim()) {
      setReceiptError('Please attach your payment receipt (or enter a transaction reference).');
      return;
    }
    setReceiptSubmitting(true);
    setReceiptError(null);
    setReceiptSaved(false);
    try {
      const updated = await submitPaymentReceipt(
        trackedApplication.referenceCode,
        receiptMethod,
        receiptRef,
        receiptFile
      );
      if (updated) {
        setRemoteTrackedApp(updated);
        setReceiptSaved(true);
        setReceiptRef('');
        setReceiptFileName('');
        setReceiptFile(null);
      } else {
        setReceiptError('Could not save your receipt. Please check your reference and try again.');
      }
    } catch (err) {
      setReceiptError(
        err instanceof Error ? err.message : 'Failed to submit receipt. Please try again.'
      );
    } finally {
      setReceiptSubmitting(false);
    }
  };

  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addInquiry({
      mode: 'Partnership',
      fullName: partnerName,
      email: partnerEmail,
      inquiryType: partnerType,
      subject: `Academy: ${partnerType}`,
      message: partnerMsg,
    });
    setPartnerSent(true);
    setPartnerName('');
    setPartnerEmail('');
    setPartnerMsg('');
  };

  const selectedInstructor = selectedCourse
    ? instructors.find((i) => i.id === selectedCourse.instructorId)
    : undefined;

  return (
    <div>
      {/* ACADEMY HERO */}
      <section className="relative overflow-hidden bg-[#090D16] text-white py-16 sm:py-22">
        <div className="absolute inset-0 bg-tech-grid opacity-60" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-screen"
          style={{ backgroundImage: "url('/images/academy-studio.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090D16]/70 via-[#090D16]/85 to-[#090D16]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <Logo variant="dark" division="Academy" size="lg" />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-mono text-cyan-300">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>Professional Technology Training Division</span>
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
                Build Skills. Create Solutions.{' '}
                <span className="text-cyan-400">Shape Your Future.</span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                Practical, instructor-led technology training designed to help you develop
                real-world skills, build meaningful projects, and grow as a technology
                professional.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => selectTab('courses')}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors cursor-pointer"
              >
                Explore Courses
              </button>
              <button
                type="button"
                onClick={() => selectTab('roadmaps')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:border-slate-500 transition-colors cursor-pointer"
              >
                Explore Roadmaps
              </button>
              <button
                type="button"
                onClick={() => selectTab('register')}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer"
              >
                Register Now
              </button>
              <Link
                to="/verify-certificate"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
              >
                <ShieldCheck className="h-4 w-4" />
                Verify Certificate
              </Link>
            </div>
          </div>

          {/* Dedicated Internal Academy Navigation */}
          <div className="mt-10 flex flex-wrap gap-2 border-t border-slate-800 pt-6">
            {[
              { id: 'home' as const, label: 'Home', icon: GraduationCap },
              { id: 'roadmaps' as const, label: 'Roadmaps', icon: Map },
              { id: 'courses' as const, label: 'Courses', icon: BookOpen },
              { id: 'how-we-teach' as const, label: 'How We Teach', icon: Video },
              { id: 'about' as const, label: 'About the Academy', icon: Award },
              { id: 'contact' as const, label: 'Contact / FAQs', icon: HelpCircle },
              { id: 'register' as const, label: 'Registration & Status', icon: ClipboardCheck },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                      : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div ref={contentRef} className="scroll-mt-16" />

      {/* ==================== TAB 1: ACADEMY HOME ==================== */}
      {activeTab === 'home' && (
        <div className="bg-white py-16 sm:py-20 space-y-20">
          {/* B. Academy Introduction */}
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
                QineSystems Education Division
              </p>
              <h2 className="font-display text-3xl font-bold text-slate-900">
                Structured, Instructor-Led Technology Training
              </h2>
              <p className="text-slate-600 leading-relaxed">
                QineSystems Academy is a dedicated professional training division—not a
                collection of random tutorials. We help beginners find clear direction,
                connect learners with practicing engineers, and build verifiable skills
                through structured cohorts and real-world projects.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Who Programs Are For',
                  desc: 'Aspiring developers, university graduates, career switchers, and professionals seeking practical software skills.',
                },
                {
                  title: 'Hybrid Delivery Model',
                  desc: 'Live instructor-led classes on Google Meet, recorded video lessons, and private Telegram cohort groups.',
                },
                {
                  title: 'Practical Assignments & Projects',
                  desc: 'Every module reinforces concepts through hands-on coding exercises and portfolio-ready projects.',
                },
                {
                  title: 'Verified Certification',
                  desc: 'Graduates who satisfy completion requirements receive official certificates with unique IDs and QR verification.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
                >
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* C. Featured Available Courses */}
          <section className="border-y border-slate-200 bg-slate-50 py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
                    Open for Enrollment
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-bold text-slate-900">
                    Featured Professional Course
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('courses')}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 cursor-pointer"
                >
                  View Full Catalog <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {featuredOpenCourses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-3xl border border-blue-200 bg-white p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                        {course.enrollmentStatus}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        {course.category} · {course.level} · {course.duration}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                      {course.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">{course.shortDescription}</p>
                    <p className="text-xs font-mono text-slate-500">
                      Format: {course.format} · Tuition: {course.price} · Starts:{' '}
                      {course.upcomingStartDate}
                    </p>
                    {course.coreModules && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {course.coreModules.map((m) => (
                          <span
                            key={m.title}
                            className="rounded-lg bg-blue-50 border border-blue-100 px-2.5 py-1 font-mono text-xs text-blue-800"
                          >
                            {m.title}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="lg:col-span-4 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => handleStartRegister(course)}
                      className="w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer"
                    >
                      Register Now
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCourse(course);
                        setActiveTab('courses');
                      }}
                      className="w-full rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-600 transition-colors cursor-pointer"
                    >
                      View Course Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* D. Upcoming Training Programs (Coming Soon) */}
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
                Upcoming Programs
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-slate-900">
                Coming Soon Cohorts
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Express interest to be notified when registration opens for upcoming cohorts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingCourses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-slate-500">{course.category}</span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                        Coming Soon
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {course.shortDescription}
                    </p>
                    <p className="mt-3 text-xs font-mono text-slate-500">
                      Expected: {course.duration} · {course.upcomingStartDate}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCourse(course);
                        setActiveTab('courses');
                      }}
                      className="text-xs font-semibold text-slate-600 hover:text-blue-600 cursor-pointer"
                    >
                      Preview Syllabus
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setNotifyCourse(course);
                        setWlConfirmed(false);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 cursor-pointer"
                    >
                      <Bell className="h-3.5 w-3.5" />
                      Notify Me
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* E. Learning Roadmaps Preview */}
          <section className="bg-[#090D16] text-white py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                    Free Educational Guides
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-bold">
                    Seven Interactive Learning Roadmaps
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('roadmaps')}
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 cursor-pointer self-start sm:self-auto"
                >
                  Explore All Roadmaps <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {publishedRoadmaps.map((rm) => (
                  <button
                    key={rm.id}
                    type="button"
                    onClick={() => {
                      setSelectedRoadmapId(rm.id);
                      setActiveTab('roadmaps');
                    }}
                    className="text-left rounded-2xl border border-slate-800 bg-slate-900/80 p-5 hover:border-cyan-500/50 transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-[11px] text-cyan-400">{rm.difficulty}</span>
                    <h3 className="mt-1 font-display text-base font-bold text-white">
                      {rm.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-400 line-clamp-2">{rm.tagline}</p>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* G & H. Why Choose & Instructors */}
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
                Why QineSystems Academy
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-slate-900 mb-6">
                Built Around Real Engineering Standards
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  'Structured learning programs',
                  'Practical, project-based training',
                  'Skilled practicing instructors',
                  'Guided learning & feedback',
                  'Organized cohort schedules',
                  'Real-world skill development',
                  'Professional learning environment',
                  'Transparent registration & certification',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800"
                  >
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
                Meet Our Instructors
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {instructors.map((inst) => (
                  <div
                    key={inst.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-sm"
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        {inst.avatarUrl ? (
                          <img
                            src={inst.avatarUrl}
                            alt={inst.name}
                            className="h-12 w-12 rounded-xl object-cover border border-slate-200"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#090D16] font-display font-bold text-cyan-300">
                            {inst.avatarInitials}
                          </div>
                        )}
                        <div>
                          <h3 className="font-display text-lg font-semibold text-slate-900">
                            {inst.name}
                          </h3>
                          <p className="text-xs text-blue-600 font-medium">{inst.role}</p>
                        </div>
                      </div>
                      <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                        {inst.background}
                      </p>
                      <p className="mt-2 text-xs font-mono text-slate-500">
                        {inst.experience}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {inst.skills.map((s) => (
                          <span
                            key={s}
                            className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <a
                        href={inst.portfolioUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                      >
                        Professional Profile <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* I. Student Projects & Achievements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ACADEMY_TESTIMONIALS.map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3"
                >
                  <p className="text-xs font-mono uppercase tracking-wider text-blue-600">
                    Student Achievement · {t.project}
                  </p>
                  <p className="text-sm text-slate-700 italic leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200">
                    <span className="font-semibold text-slate-900">
                      {t.student} · <span className="font-normal text-slate-500">{t.program}</span>
                    </span>
                    <span className="font-mono text-emerald-700">{t.outcome}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 2: INTERACTIVE ROADMAPS ==================== */}
      {activeTab === 'roadmaps' && activeRoadmap && (
        <section className="bg-slate-50 py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
                Free Learning Roadmaps · QineSystems Academy
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-slate-900">
                Choose Your Technology Career Path
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-3xl">
                Publicly accessible, step-by-step learning guides with topic explanations,
                free curated resources, practice exercises, and milestone checkpoints.
              </p>
            </div>

            {/* 7 Roadmap Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {publishedRoadmaps.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedRoadmapId(track.id)}
                  className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    activeRoadmap.id === track.id
                      ? 'bg-[#090D16] text-cyan-300 shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-500'
                  }`}
                >
                  {track.name.replace(' Roadmap', '')}
                </button>
              ))}
            </div>

            {/* Roadmap Header Card */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 border-b border-slate-100 pb-6">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-mono text-blue-700">
                      {activeRoadmap.difficulty}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-mono text-slate-700">
                      {activeRoadmap.estimatedDuration}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                    {activeRoadmap.name}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeRoadmap.description}
                  </p>
                  <p className="text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Intended Audience:</span>{' '}
                    {activeRoadmap.intendedAudience} ·{' '}
                    <span className="font-semibold text-slate-700">Prerequisites:</span>{' '}
                    {activeRoadmap.prerequisites}
                  </p>
                </div>

                {activeRoadmap.relatedCourseSlug && (
                  <button
                    type="button"
                    onClick={() => {
                      const c = courses.find((x) => x.slug === activeRoadmap.relatedCourseSlug);
                      if (c) {
                        setSelectedCourse(c);
                        setActiveTab('courses');
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 shrink-0 cursor-pointer"
                  >
                    Related Academy Course <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Expandable Stages */}
              <div className="space-y-4">
                {activeRoadmap.stages.map((stage) => {
                  const isOpen = !!expandedStages[stage.id];
                  const stageDoneCount = stage.topics.filter((tp) =>
                    completedTopics.includes(tp.id)
                  ).length;

                  return (
                    <div
                      key={stage.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedStages((prev) => ({
                            ...prev,
                            [stage.id]: !prev[stage.id],
                          }))
                        }
                        className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-slate-100/70 transition-colors cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-blue-600">
                              STAGE {stage.stageNumber}
                            </span>
                            <span className="text-xs font-mono text-slate-500">
                              · {stageDoneCount}/{stage.topics.length} completed
                            </span>
                          </div>
                          <h4 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                            {stage.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                            {stage.summary}
                          </p>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 text-slate-500 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-slate-200 bg-white p-5 space-y-4">
                          {stage.topics.map((topic) => {
                            const checked = completedTopics.includes(topic.id);
                            return (
                              <div
                                key={topic.id}
                                className={`rounded-xl border p-4 transition-colors ${
                                  checked
                                    ? 'border-emerald-200 bg-emerald-50/40'
                                    : 'border-slate-200 bg-slate-50/40'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <label className="flex items-start gap-3 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleCompletedTopic(topic.id)}
                                      className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600"
                                    />
                                    <div>
                                      <div className="flex flex-wrap items-center gap-2">
                                        <span className="font-display text-base font-semibold text-slate-900">
                                          {topic.name}
                                        </span>
                                        <span
                                          className={`rounded px-2 py-0.5 font-mono text-[10px] ${
                                            topic.essential
                                              ? 'bg-blue-100 text-blue-800'
                                              : 'bg-slate-200 text-slate-700'
                                          }`}
                                        >
                                          {topic.essential ? 'Essential' : 'Optional / Next'}
                                        </span>
                                      </div>
                                      <p className="mt-1 text-sm text-slate-600">
                                        {topic.explanation}
                                      </p>
                                      <p className="mt-1.5 text-xs text-slate-500">
                                        <span className="font-semibold text-slate-700">
                                          Why it matters:
                                        </span>{' '}
                                        {topic.importance}
                                      </p>
                                      <p className="mt-1 text-xs text-blue-700">
                                        <span className="font-semibold">Practice:</span>{' '}
                                        {topic.practiceSuggestion}
                                      </p>
                                      <div className="mt-2 flex flex-wrap gap-2">
                                        {topic.resources.map((res) => (
                                          <a
                                            key={res.label}
                                            href={res.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1 rounded bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-blue-500"
                                          >
                                            {res.label} ({res.free ? 'Free' : 'Paid'})
                                            <ExternalLink className="h-3 w-3" />
                                          </a>
                                        ))}
                                      </div>
                                    </div>
                                  </label>
                                </div>
                              </div>
                            );
                          })}

                          {/* Stage Checkpoint & Project */}
                          <div className="rounded-xl bg-[#090D16] text-white p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                            <div>
                              <span className="font-mono text-cyan-400 uppercase">
                                Stage Milestone Checkpoint:
                              </span>{' '}
                              <span className="text-slate-200">{stage.checkpoint}</span>
                            </div>
                            {stage.projectSuggestion && (
                              <span className="rounded-lg bg-blue-600/20 border border-blue-500/30 px-3 py-1 font-mono text-cyan-300 shrink-0">
                                Project: {stage.projectSuggestion}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Outcomes, Tools & Common Mistakes */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-slate-200 pt-6 text-sm">
                <div>
                  <h4 className="font-display font-bold text-slate-900 mb-2">
                    Expected Outcomes
                  </h4>
                  <ul className="space-y-1.5 text-slate-600 text-xs">
                    {activeRoadmap.expectedOutcomes.map((o) => (
                      <li key={o} className="flex items-start gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 mb-2">
                    Recommended Tools
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeRoadmap.recommendedTools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 mb-2">
                    Common Beginner Mistakes
                  </h4>
                  <ul className="space-y-1.5 text-slate-600 text-xs">
                    {activeRoadmap.commonMistakes.map((m) => (
                      <li key={m} className="flex items-start gap-1.5">
                        <span className="text-amber-600 font-bold">!</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== TAB 3: COURSES & CURRICULUM ==================== */}
      {activeTab === 'courses' && (
        <section className="bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-slate-200 pb-6">
              <div className="flex flex-wrap gap-1.5">
                {(['All', ...COURSE_CATEGORIES] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCourseCategory(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      courseCategory === cat
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="relative w-full lg:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={courseSearch}
                  onChange={(e) => setCourseSearch(e.target.value)}
                  placeholder="Search courses..."
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              {/* Catalog List */}
              <div className="lg:col-span-5 space-y-4">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Course Catalog ({filteredCourses.length})
                </h2>
                {filteredCourses.map((course) => {
                  const isSelected = selectedCourse?.id === course.id;
                  const isOpen = course.enrollmentStatus === 'Registration Open';
                  return (
                    <div
                      key={course.id}
                      className={`rounded-2xl border p-5 transition-all ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/50 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div
                        onClick={() => {
                          setSelectedCourse(course);
                          setActiveModuleIdx(0);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            setSelectedCourse(course);
                            setActiveModuleIdx(0);
                          }
                        }}
                        className="cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-slate-500">
                            {course.category} · {course.level}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              isOpen
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {course.enrollmentStatus}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                          {course.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">{course.shortDescription}</p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-slate-500 inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" /> {course.duration} · {course.price}
                        </span>
                        {isOpen ? (
                          <button
                            type="button"
                            onClick={() => handleStartRegister(course)}
                            className="rounded-lg bg-blue-600 px-3 py-1.5 font-semibold text-white hover:bg-blue-500 cursor-pointer"
                          >
                            Register Now
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setNotifyCourse(course);
                              setWlConfirmed(false);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600 cursor-pointer"
                          >
                            <Bell className="h-3 w-3" /> Notify Me
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Selected Course Detail View */}
              <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8">
                {selectedCourse && (
                  <div className="space-y-7">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
                      <div>
                        <span className="font-mono text-xs text-blue-600 font-semibold">
                          {selectedCourse.category} · {selectedCourse.level} ·{' '}
                          {selectedCourse.cohortName}
                        </span>
                        <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                          {selectedCourse.title}
                        </h2>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {selectedCourse.detailedDescription}
                        </p>
                      </div>

                      {selectedCourse.enrollmentStatus === 'Registration Open' ? (
                        <button
                          type="button"
                          onClick={() => handleStartRegister(selectedCourse)}
                          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer shrink-0"
                        >
                          Register Now <ChevronRight className="h-4 w-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setNotifyCourse(selectedCourse);
                            setWlConfirmed(false);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 cursor-pointer"
                        >
                          <Bell className="h-3.5 w-3.5" /> Notify Me / Express Interest
                        </button>
                      )}
                    </div>

                    {/* Interactive Core Modules (HTML, CSS, JavaScript, Git & GitHub, Practical Projects) */}
                    {selectedCourse.coreModules && selectedCourse.coreModules.length > 0 && (
                      <div className="rounded-2xl border border-blue-200 bg-white p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <Sparkles className="h-4 w-4 text-blue-600" />
                          <h3 className="font-display text-base font-bold text-slate-900">
                            Course Modules (Tap to Inspect)
                          </h3>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {selectedCourse.coreModules.map((mod, idx) => (
                            <button
                              key={mod.title}
                              type="button"
                              onClick={() => setActiveModuleIdx(idx)}
                              className={`rounded-lg px-3 py-2 text-xs font-mono font-semibold transition-colors cursor-pointer ${
                                activeModuleIdx === idx
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                            >
                              {mod.title}
                            </button>
                          ))}
                        </div>
                        {selectedCourse.coreModules[activeModuleIdx] && (
                          <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                            <p className="text-sm font-semibold text-slate-900">
                              {selectedCourse.coreModules[activeModuleIdx].title}
                            </p>
                            <p className="text-xs text-slate-600 mt-1">
                              {selectedCourse.coreModules[activeModuleIdx].summary}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {selectedCourse.coreModules[activeModuleIdx].topics.map((tp) => (
                                <span
                                  key={tp}
                                  className="rounded bg-white border border-slate-200 px-2 py-0.5 font-mono text-[11px] text-slate-700"
                                >
                                  {tp}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Meta */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="rounded-xl bg-white border border-slate-200 p-3">
                        <p className="text-[11px] font-mono text-slate-500">Duration</p>
                        <p className="text-sm font-semibold text-slate-900 mt-0.5">
                          {selectedCourse.duration}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200 p-3">
                        <p className="text-[11px] font-mono text-slate-500">Tuition Fee</p>
                        <p className="text-sm font-semibold text-slate-900 mt-0.5">
                          {selectedCourse.price}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200 p-3">
                        <p className="text-[11px] font-mono text-slate-500">Start Date</p>
                        <p className="text-sm font-semibold text-slate-900 mt-0.5">
                          {selectedCourse.upcomingStartDate}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200 p-3">
                        <p className="text-[11px] font-mono text-slate-500">
                          {selectedCourse.registrationDeadline ? 'Registration Ends' : 'Instructor'}
                        </p>
                        <p className="text-sm font-semibold text-slate-900 mt-0.5">
                          {selectedCourse.registrationDeadline ||
                            selectedInstructor?.name ||
                            'QineSystems Faculty'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-display text-base font-bold text-slate-900 mb-3">
                          Learning Objectives
                        </h3>
                        <ul className="space-y-2">
                          {selectedCourse.learningObjectives.map((obj) => (
                            <li
                              key={obj}
                              className="flex items-start gap-2 text-sm text-slate-700"
                            >
                              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-slate-900 mb-3">
                          Curriculum Overview
                        </h3>
                        <ul className="space-y-2">
                          {selectedCourse.curriculum.map((item) => (
                            <li
                              key={item}
                              className="text-xs sm:text-sm text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-2"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="rounded-xl bg-white border border-slate-200 p-4">
                        <p className="font-semibold text-slate-900">Schedule &amp; Delivery</p>
                        <p className="mt-1 text-slate-600 text-xs sm:text-sm">
                          {selectedCourse.weeklySchedule}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {selectedCourse.liveSessionInfo}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200 p-4">
                        <p className="font-semibold text-slate-900">
                          Target Audience &amp; Prerequisites
                        </p>
                        <p className="mt-1 text-slate-600 text-xs sm:text-sm">
                          {selectedCourse.targetAudience}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {selectedCourse.prerequisites}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== TAB 4: HOW WE TEACH ==================== */}
      {activeTab === 'how-we-teach' && (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
                Structured Hybrid Training Model
              </p>
              <h2 className="font-display text-3xl font-bold text-slate-900">
                How We Teach at QineSystems Academy
              </h2>
              <p className="text-slate-600 leading-relaxed">
                QineSystems Academy operates as a practical, instructor-led hybrid training
                provider. Once your enrollment is confirmed, you receive structured access to
                our external teaching platforms: live Google Meet sessions, private Telegram
                cohort groups, and private recorded video resources.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Video,
                  title: 'Recorded Lessons',
                  desc: 'Organized private video lessons for clear conceptual foundations and flexible review.',
                },
                {
                  icon: Users,
                  title: 'Live Google Meet Classes',
                  desc: 'Interactive instructor-led sessions for live coding, walkthroughs, and real-time Q&A.',
                },
                {
                  icon: MessageSquare,
                  title: 'Private Telegram Groups',
                  desc: 'Dedicated cohort communication channels for announcements, peer discussion, and support.',
                },
                {
                  icon: Code2,
                  title: 'Practical Assignments',
                  desc: 'Hands-on exercises designed to reinforce every module with instructor feedback.',
                },
                {
                  icon: Sparkles,
                  title: 'Real-World Projects',
                  desc: 'Progressive builds culminating in portfolio-grade deliverables.',
                },
                {
                  icon: GraduationCap,
                  title: 'Instructor Guidance',
                  desc: 'Direct mentorship, code reviews, and technical problem-solving guidance.',
                },
                {
                  icon: Award,
                  title: 'Final Project Presentation',
                  desc: 'Students present their capstone work to demonstrate practical mastery.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Completion & Certification',
                  desc: 'Eligible graduates receive verifiable certificates after meeting attendance, assignment, and project requirements.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                  >
                    <Icon className="h-5 w-5 text-blue-600 mb-3" />
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-950">
              <span className="font-semibold">Note on Completion Requirements:</span> Attendance,
              assignment, practical work, and final project requirements may vary between
              courses and are communicated clearly at the start of each cohort.
            </div>
          </div>
        </section>
      )}

      {/* ==================== TAB 5: ABOUT THE ACADEMY ==================== */}
      {activeTab === 'about' && (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Who We Are',
                  body: 'QineSystems Academy is the professional technology education and training division of QineSystems, focused on industry-relevant software and technology skills.',
                },
                {
                  title: 'Our Purpose',
                  body: 'We exist to give learners clear learning roadmaps, structured cohorts, and practical engineering mentorship that translates directly to real-world capability.',
                },
                {
                  title: 'Our Teaching Philosophy',
                  body: 'Structured progression, hands-on practice, guided feedback, and continuous improvement—never passive rote memorization.',
                },
                {
                  title: 'Our Instructors',
                  body: 'Courses are led by practicing software engineers, architects, and security specialists who bring real production experience to every session.',
                },
                {
                  title: 'Our Learning Standards',
                  body: 'We maintain clear expectations for active attendance, timely assignment submissions, collaborative etiquette, and original final project work.',
                },
                {
                  title: 'Our Commitment',
                  body: 'Transparent registration, honest course availability, manual payment verification, and credible, publicly verifiable certification.',
                },
              ].map((block) => (
                <div
                  key={block.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <h3 className="font-display text-lg font-bold text-slate-900">{block.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{block.body}</p>
                </div>
              ))}
            </div>

            {/* Instructor Recruitment & Corporate Training */}
            <div className="rounded-3xl bg-[#090D16] text-white p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                  Partnerships &amp; Growth
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  Apply as an Instructor or Request Corporate Training
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  We welcome experienced engineers interested in mentoring cohorts, as well as
                  organizations seeking customized technical training programs.
                </p>
              </div>
              <div className="lg:col-span-6">
                {partnerSent ? (
                  <div className="rounded-2xl bg-emerald-500/15 border border-emerald-500/30 p-5 text-sm text-emerald-200">
                    Thank you! Your Academy inquiry has been recorded and our team will reach out.
                  </div>
                ) : (
                  <form onSubmit={handlePartnerSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={partnerName}
                        onChange={(e) => setPartnerName(e.target.value)}
                        placeholder="Full name / Organization"
                        className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500"
                      />
                      <input
                        type="email"
                        required
                        value={partnerEmail}
                        onChange={(e) => setPartnerEmail(e.target.value)}
                        placeholder="Email address"
                        className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500"
                      />
                    </div>
                    <select
                      value={partnerType}
                      onChange={(e) => setPartnerType(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white"
                    >
                      <option>Instructor Application</option>
                      <option>Corporate / Institutional Training</option>
                      <option>Institutional Partnership</option>
                    </select>
                    <textarea
                      rows={2}
                      required
                      value={partnerMsg}
                      onChange={(e) => setPartnerMsg(e.target.value)}
                      placeholder="Briefly describe your background or training request..."
                      className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 cursor-pointer"
                    >
                      Submit Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== TAB 6: CONTACT / FAQs ==================== */}
      {activeTab === 'contact' && (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
                  Academy Policies &amp; Support
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold text-slate-900">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="text-sm text-slate-600">
                Direct Academy Contact:{' '}
                <a href={`mailto:${companyInfo.email}`} className="text-blue-600 font-semibold">
                  {companyInfo.email}
                </a>{' '}
                · {companyInfo.phone}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ACADEMY_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== TAB 7: PROFESSIONAL REGISTRATION & STATUS ==================== */}
      {activeTab === 'register' && (
        <section className="bg-slate-50 py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            {/* Interactive 3-Step Enrollment Progress Bar */}
            {(() => {
              const step2Done =
                trackedApplication?.status === 'Payment Submitted' ||
                trackedApplication?.status === 'Payment Verified' ||
                trackedApplication?.status === 'Enrollment Confirmed';
              const step3Done = trackedApplication?.status === 'Enrollment Confirmed';
              const step1Done = Boolean(submittedRef || trackedApplication);
              const steps = [
                {
                  num: '1',
                  title: 'Submit Application',
                  desc: 'Get your reference code',
                  done: step1Done,
                  active: !step1Done,
                },
                {
                  num: '2',
                  title: 'Pay & Upload Receipt',
                  desc: 'Select method & attach proof',
                  done: step2Done,
                  active: step1Done && !step2Done,
                },
                {
                  num: '3',
                  title: 'Confirmed & Onboarding',
                  desc: 'Receive Google Meet & Telegram links',
                  done: step3Done,
                  active: step2Done && !step3Done,
                },
              ];
              return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {steps.map((s) => (
                    <div
                      key={s.num}
                      className={`rounded-2xl border px-4 py-3.5 flex items-center gap-3 transition-colors ${
                        s.done
                          ? 'border-emerald-200 bg-emerald-50/80'
                          : s.active
                          ? 'border-blue-300 bg-white shadow-sm ring-1 ring-blue-100'
                          : 'border-slate-200 bg-white/60 opacity-80'
                      }`}
                    >
                      <div
                        className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          s.done
                            ? 'bg-emerald-600 text-white'
                            : s.active
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {s.done ? <Check className="h-4 w-4" /> : s.num}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{s.title}</p>
                        <p className="text-[11px] text-slate-500 truncate">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Registration Form */}
              <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
                <div className="border-b border-slate-200 pb-5 mb-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
                    Step 1 · Course Application
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                    Apply for QineSystems Academy
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {openCourses.length > 0 ? (
                      <>
                        Enrollment is currently open for{' '}
                        <span className="font-semibold text-slate-900">
                          {openCourses.map((c) => c.title).join(', ')}
                        </span>
                        .
                      </>
                    ) : (
                      'Select an upcoming cohort or join a waitlist.'
                    )}
                  </p>
                </div>

                {submittedRef ? (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 space-y-4">
                    <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Application Submitted!</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-emerald-200 px-4 py-3">
                      <div>
                        <p className="text-[11px] font-mono uppercase text-slate-500">
                          Your Application Reference
                        </p>
                        <p className="font-mono text-lg font-bold text-slate-900">
                          {submittedRef}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(submittedRef);
                          setCopiedRef(true);
                          setTimeout(() => setCopiedRef(false), 2000);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                      >
                        {copiedRef ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" /> Copy Code
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-emerald-900 leading-relaxed">
                      <strong>Next Step (Step 2):</strong> Your reference code is already loaded in
                      the tracker on the right. Choose your payment method and upload your receipt
                      whenever you&apos;re ready.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setCopiedRef(false);
                      }}
                      className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600 cursor-pointer"
                    >
                      Submit Another Application
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {/* Unified Course Selector (Active + Upcoming) */}
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-500 mb-1.5">
                        Select Course (Active &amp; Upcoming)
                      </label>
                      <select
                        value={selectedRegCourse?.id || ''}
                        onChange={(e) => {
                          setRegCourseId(e.target.value);
                          setRegError(null);
                          setInlineWlConfirmed(false);
                          setInlineWlError(null);
                        }}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none"
                      >
                        {courses.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title} ({c.duration} · {c.price}) —{' '}
                            {c.enrollmentStatus === 'Registration Open'
                              ? 'Registration Open'
                              : 'Upcoming (Waitlist)'}
                          </option>
                        ))}
                      </select>

                      {selectedRegCourse && (
                        <div
                          className={`mt-3 rounded-2xl border p-4 ${
                            selectedRegCourse.enrollmentStatus === 'Registration Open'
                              ? 'border-blue-200 bg-blue-50/50'
                              : 'border-amber-200 bg-amber-50/60'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-display font-bold text-slate-900 text-sm sm:text-base">
                              {selectedRegCourse.title}
                            </span>
                            <div className="flex items-center gap-2">
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                  selectedRegCourse.enrollmentStatus === 'Registration Open'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {selectedRegCourse.enrollmentStatus === 'Registration Open'
                                  ? 'Registration Open'
                                  : 'Upcoming'}
                              </span>
                              <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-slate-800">
                                {selectedRegCourse.price}
                              </span>
                            </div>
                          </div>
                          <p className="mt-1 text-xs text-slate-600">
                            {selectedRegCourse.duration} · {selectedRegCourse.format} ·{' '}
                            {selectedRegCourse.cohortName}
                          </p>
                        </div>
                      )}
                    </div>

                    {selectedRegCourse &&
                    selectedRegCourse.enrollmentStatus !== 'Registration Open' ? (
                      /* Upcoming Course -> Inline Waitlist Registration Form */
                      <div className="space-y-4 border-t border-slate-200 pt-5">
                        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 space-y-1">
                          <p className="font-semibold text-sm flex items-center gap-1.5">
                            <Bell className="h-4 w-4 text-amber-700" />
                            Upcoming Course — Join the Priority Waitlist
                          </p>
                          <p>
                            <strong>{selectedRegCourse.title}</strong> is currently upcoming.
                            Register for the waitlist below and we&apos;ll notify you as soon as
                            enrollment opens.
                          </p>
                        </div>

                        {inlineWlConfirmed ? (
                          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 space-y-2 text-xs text-emerald-900">
                            <p className="font-semibold text-sm flex items-center gap-1.5 text-emerald-800">
                              <CheckCircle2 className="h-4 w-4" />
                              You&apos;re on the Waitlist!
                            </p>
                            <p>
                              We&apos;ve added you to the priority waitlist for{' '}
                              <strong>{selectedRegCourse.title}</strong>. You&apos;ll be notified
                              first when seats open.
                            </p>
                            <button
                              type="button"
                              onClick={() => setInlineWlConfirmed(false)}
                              className="mt-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600 cursor-pointer"
                            >
                              Add Another Person
                            </button>
                          </div>
                        ) : (
                          <form onSubmit={handleInlineWaitlistSubmit} className="space-y-4">
                            {inlineWlError && (
                              <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
                                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                                <span>{inlineWlError}</span>
                              </div>
                            )}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">
                                  Full Name *
                                </label>
                                <input
                                  type="text"
                                  required
                                  value={wlName}
                                  onChange={(e) => setWlName(e.target.value)}
                                  placeholder="e.g. Abebe Bikila"
                                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">
                                  Email Address *
                                </label>
                                <input
                                  type="email"
                                  required
                                  value={wlEmail}
                                  onChange={(e) => setWlEmail(e.target.value)}
                                  placeholder="you@example.com"
                                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                                />
                              </div>
                            </div>
                            <div>
                              <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">
                                Phone Number (Optional)
                              </label>
                              <input
                                type="tel"
                                value={wlPhone}
                                onChange={(e) => setWlPhone(e.target.value)}
                                placeholder="+251 9XX XXX XXX"
                                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                              />
                            </div>
                            <button
                              type="submit"
                              disabled={inlineWlSubmitting}
                              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-amber-500 cursor-pointer disabled:opacity-60 transition-colors"
                            >
                              {inlineWlSubmitting ? (
                                <>
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                  Joining Waitlist...
                                </>
                              ) : (
                                <>
                                  <Bell className="h-4 w-4" />
                                  Register for Waitlist
                                </>
                              )}
                            </button>
                          </form>
                        )}
                      </div>
                    ) : (
                      /* Active Course -> Full Application Form */
                      <form onSubmit={handleRegistrationSubmit} className="space-y-5">
                        {regError && (
                          <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
                            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                            <span>{regError}</span>
                          </div>
                        )}

                    {/* Essential Personal Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Abebe Bikila"
                          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+251 9XX XXX XXX"
                          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">
                          City
                        </label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Addis Ababa"
                          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Interactive Skill Level Pills */}
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-500 mb-2">
                        Current Skill Level
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {[
                          'Absolute Beginner',
                          'Beginner (Some HTML/CSS)',
                          'Intermediate',
                        ].map((level) => {
                          const active = experienceLevel === level;
                          return (
                            <button
                              key={level}
                              type="button"
                              onClick={() => setExperienceLevel(level)}
                              className={`rounded-xl border px-3 py-2 text-xs font-medium transition-all cursor-pointer ${
                                active
                                  ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                              }`}
                            >
                              {level}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">
                        Learning Goal (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={motivation}
                        onChange={(e) => setMotivation(e.target.value)}
                        placeholder="What do you hope to build or achieve?"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={consentAccepted}
                        onChange={(e) => setConsentAccepted(e.target.checked)}
                        className="mt-0.5"
                      />
                      <span>
                        I agree to QineSystems Academy&apos;s registration policies and{' '}
                        <Link to="/privacy" className="text-blue-600 underline">
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={regSubmitting || openCourses.length === 0}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer disabled:opacity-60 transition-colors"
                    >
                      {regSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting Application...
                        </>
                      ) : (
                        'Submit Professional Application'
                      )}
                    </button>
                      </form>
                    )}
                  </div>
                )}
              </div>

              {/* Application Status & Payment Receipt Submission */}
              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-blue-600 font-semibold">
                      Step 2 · Application Status &amp; Payment
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
                      Track Application &amp; Submit Receipt
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      Enter your reference code (e.g.{' '}
                      <button
                        type="button"
                        onClick={() => setLookupRef('QSA-APP-2026-101')}
                        className="font-mono text-blue-600 underline cursor-pointer"
                      >
                        QSA-APP-2026-101
                      </button>
                      ) to check status or submit payment proof.
                    </p>
                  </div>

                  <input
                    type="text"
                    value={lookupRef}
                    onChange={(e) => {
                      setLookupRef(e.target.value);
                      setReceiptSaved(false);
                      setReceiptError(null);
                    }}
                    placeholder="Application Reference (QSA-APP-2026-XXX)"
                    className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-mono focus:border-blue-500 focus:outline-none"
                  />

                {trackedApplication ? (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-slate-500">
                        {trackedApplication.referenceCode}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          trackedApplication.status === 'Enrollment Confirmed' ||
                          trackedApplication.status === 'Payment Verified'
                            ? 'bg-emerald-100 text-emerald-800'
                            : trackedApplication.status === 'Payment Rejected' ||
                              trackedApplication.status === 'Rejected' ||
                              trackedApplication.status === 'Cancelled'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {trackedApplication.status}
                      </span>
                    </div>

                    {/* Clear Status Description Banner */}
                    {trackedApplication.status === 'Enrollment Confirmed' ? (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900 space-y-1.5">
                        <p className="font-semibold text-sm">Payment Approved &amp; Enrollment Confirmed!</p>
                        <p>
                          {trackedApplication.adminNote ||
                            'Your payment has been verified by our Academy administrators.'}
                        </p>
                        <p>
                          Start Date: Dec 15, 2026 · Google Meet &amp; Private Telegram Group
                          onboarding links are sent to your registered email ({trackedApplication.email}).
                        </p>
                      </div>
                    ) : trackedApplication.status === 'Payment Rejected' ? (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-900 space-y-1.5">
                        <p className="font-semibold text-sm">Payment Verification Rejected</p>
                        <p>
                          {trackedApplication.adminNote ||
                            'Your payment could not be verified. Please check your transaction reference and re-upload a clear receipt below.'}
                        </p>
                      </div>
                    ) : trackedApplication.status === 'Payment Submitted' ? (
                      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs text-blue-900 space-y-1">
                        <p className="font-semibold text-sm">Payment Receipt Under Review</p>
                        <p>
                          We received your payment reference ({trackedApplication.paymentReference || 'Submitted'})
                          and receipt. An Academy administrator will verify it shortly.
                        </p>
                      </div>
                    ) : trackedApplication.status === 'Rejected' ||
                      trackedApplication.status === 'Cancelled' ? (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-900 space-y-1">
                        <p className="font-semibold text-sm">
                          Application {trackedApplication.status}
                        </p>
                        <p>
                          {trackedApplication.adminNote ||
                            'Please contact QineSystems Academy for more information.'}
                        </p>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 space-y-1">
                        <p className="font-semibold text-sm">
                          Status: {trackedApplication.status}
                        </p>
                        <p>
                          {trackedApplication.adminNote ||
                            'Your application is registered. Please submit your payment receipt below so an administrator can confirm your enrollment.'}
                        </p>
                      </div>
                    )}

                    <div className="text-xs text-slate-700 space-y-1">
                      <p>
                        <span className="font-semibold">Applicant:</span>{' '}
                        {trackedApplication.fullName}
                      </p>
                      <p>
                        <span className="font-semibold">Course:</span>{' '}
                        {trackedApplication.courseTitle} ({trackedApplication.preferredCohort})
                      </p>
                      <p>
                        <span className="font-semibold">Payment Verified:</span>{' '}
                        {trackedApplication.paymentVerified ? 'Yes (Verified by Admin)' : 'Pending Admin Verification'}
                      </p>
                    </div>

                    {trackedApplication.status !== 'Enrollment Confirmed' &&
                      trackedApplication.status !== 'Rejected' &&
                      trackedApplication.status !== 'Cancelled' && (
                      <form onSubmit={handleReceiptSubmit} className="space-y-3 border-t border-slate-200 pt-4">
                        <p className="text-xs font-semibold text-slate-900">
                          Official Payment Instructions &amp; Receipt Submission
                        </p>

                        {/* Payment Method Selector */}
                        <div className="space-y-1.5">
                          <label className="block text-[11px] font-mono uppercase text-slate-500">
                            1. Select Payment Method
                          </label>
                          <div className="flex flex-wrap gap-1.5">
                            {activePaymentMethods.map((pm) => {
                              const active = selectedPaymentMethod?.id === pm.id;
                              return (
                                <button
                                  key={pm.id}
                                  type="button"
                                  onClick={() => {
                                    setReceiptMethod(pm.name);
                                    setCopiedAccount(false);
                                  }}
                                  className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-all cursor-pointer ${
                                    active
                                      ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                                  }`}
                                >
                                  {pm.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Selected Payment Method Details Only */}
                        {selectedPaymentMethod && (
                          <div className="rounded-xl bg-white border border-blue-200 p-3 space-y-1.5 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-semibold text-slate-900">
                                {selectedPaymentMethod.name}
                              </p>
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard?.writeText(selectedPaymentMethod.accountNumber);
                                  setCopiedAccount(true);
                                  setTimeout(() => setCopiedAccount(false), 2000);
                                }}
                                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                              >
                                {copiedAccount ? (
                                  <>
                                    <Check className="h-3 w-3 text-emerald-600" /> Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" /> Copy Account
                                  </>
                                )}
                              </button>
                            </div>
                            <p className="text-slate-700">
                              Account:{' '}
                              <span className="font-mono font-bold text-slate-900">
                                {selectedPaymentMethod.accountNumber}
                              </span>{' '}
                              <span className="text-slate-500">
                                ({selectedPaymentMethod.accountName})
                              </span>
                            </p>
                            {selectedPaymentMethod.instructions && (
                              <p className="text-[11px] text-slate-600 leading-relaxed">
                                {selectedPaymentMethod.instructions}
                              </p>
                            )}
                            <p className="text-[10px] text-slate-400">
                              Payment is verified manually by Academy administrators.
                            </p>
                          </div>
                        )}

                        {receiptError && (
                          <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[11px] text-rose-800">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                            <span>{receiptError}</span>
                          </div>
                        )}

                        <div className="flex items-center gap-2">
                          <label className="flex-1 flex items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-2 text-xs text-slate-600 cursor-pointer hover:border-blue-400">
                            <Upload className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                            <span className="truncate">
                              {receiptFileName || 'Attach Payment Receipt (PDF/Image) *'}
                            </span>
                            <input
                              type="file"
                              accept="image/*,.pdf"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0] || null;
                                setReceiptFile(file);
                                setReceiptFileName(file?.name || '');
                                setReceiptError(null);
                              }}
                            />
                          </label>
                          {receiptFileName && (
                            <button
                              type="button"
                              onClick={() => {
                                setReceiptFile(null);
                                setReceiptFileName('');
                              }}
                              aria-label="Remove attached file"
                              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 hover:text-rose-600 cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>

                        <input
                          type="text"
                          value={receiptRef}
                          onChange={(e) => {
                            setReceiptRef(e.target.value);
                            setReceiptError(null);
                          }}
                          placeholder="Transaction Reference (Optional)"
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
                        />

                        <button
                          type="submit"
                          disabled={receiptSubmitting}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 py-2.5 text-xs font-semibold text-white hover:bg-blue-600 cursor-pointer disabled:opacity-60 transition-colors"
                        >
                          {receiptSubmitting ? (
                            <>
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              Submitting Receipt...
                            </>
                          ) : (
                            'Submit Payment Receipt for Review'
                          )}
                        </button>
                        {receiptSaved && (
                          <p className="text-xs text-emerald-700 font-medium">
                            Receipt submitted! Status updated to Payment Submitted.
                          </p>
                        )}
                      </form>
                    )}
                  </div>
                ) : lookupRef.trim() ? (
                  <p className="text-xs text-slate-500">
                    No application found matching "{lookupRef}".
                  </p>
                ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== NOTIFY ME / WAITLIST MODAL ==================== */}
      {notifyCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm px-4"
          onClick={() => setNotifyCourse(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] uppercase text-blue-600 font-semibold">
                  Coming Soon · Waitlist
                </span>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {notifyCourse.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setNotifyCourse(null)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {wlConfirmed ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 space-y-2">
                <p className="font-semibold">Interest Recorded!</p>
                <p className="text-xs">
                  We have added you to the notification list for{' '}
                  <span className="font-semibold">{notifyCourse.title}</span>. This is an
                  interest notification—not a confirmed enrollment.
                </p>
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="space-y-3">
                <p className="text-xs text-slate-600">
                  Leave your contact details to be notified when registration opens for this
                  program.
                </p>
                <input
                  type="text"
                  required
                  value={wlName}
                  onChange={(e) => setWlName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <input
                  type="email"
                  required
                  value={wlEmail}
                  onChange={(e) => setWlEmail(e.target.value)}
                  placeholder="Email Address *"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <input
                  type="tel"
                  value={wlPhone}
                  onChange={(e) => setWlPhone(e.target.value)}
                  placeholder="Phone Number (Optional)"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 cursor-pointer"
                >
                  Notify Me When Open
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
