import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  Handshake,
  Rocket,
  Clock,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ServiceIcon } from '../components/ServiceIcon';
import { WHY_QINESYSTEMS, CLIENT_TESTIMONIALS } from '../data/company';
import { Logo } from '../components/Logo';

export const HomePage: React.FC = () => {
  const { services, projects, courses, articles, announcements } = useStore();
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const featuredArticles = articles.slice(0, 3);
  const activeAnnouncement = announcements.find((a) => a.active);

  return (
    <div>
      {/* A. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#090D16] text-white">
        <div className="absolute inset-0 bg-tech-grid opacity-70" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen"
          style={{ backgroundImage: "url('/images/hero-tech.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090D16]/60 via-[#090D16]/75 to-[#090D16]" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-7">
              {activeAnnouncement && (
                <Link
                  to="/posts"
                  className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300 hover:bg-blue-500/20 transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{activeAnnouncement.title}</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              )}

              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-400">
                  <span>Independent Technology Company</span>
                </div>
                <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
                  Building Digital Solutions.{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                    Creating What&apos;s Next.
                  </span>
                </h1>
                <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
                  QineSystems engineers scalable web platforms, custom software, mobile
                  applications, and applied AI systems—while advancing practical engineering
                  talent through QineSystems Academy.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-500 transition-all"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-100 hover:border-slate-500 hover:bg-slate-800 transition-all"
                >
                  View Our Projects
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-6 border-t border-slate-800/80 pt-7 max-w-lg">
                <div>
                  <p className="font-display text-2xl font-bold text-white">7</p>
                  <p className="text-xs text-slate-400 mt-0.5">Core Tech Practices</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-white">Full-Cycle</p>
                  <p className="text-xs text-slate-400 mt-0.5">Design to Deployment</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-white">Academy</p>
                  <p className="text-xs text-slate-400 mt-0.5">Industry Roadmaps</p>
                </div>
              </div>
            </div>

            {/* Right visual card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-slate-800 bg-slate-900/70 p-2 shadow-2xl backdrop-blur-sm">
                <img
                  src="/images/project-platform.jpg"
                  alt="QineSystems enterprise digital platform architecture"
                  className="w-full rounded-xl object-cover aspect-[16/10]"
                />
                <div className="mt-2 grid grid-cols-2 gap-2 p-2">
                  <div className="rounded-lg border border-slate-800 bg-[#090D16]/90 p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                      Engineering
                    </p>
                    <p className="text-xs font-medium text-white mt-1">
                      Web, Mobile & Custom Software
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-[#090D16]/90 p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-blue-400">
                      Intelligence
                    </p>
                    <p className="text-xs font-medium text-white mt-1">
                      AI Systems & Automation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. COMPANY INTRODUCTION */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
                Who We Are
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                A technology company built for clarity, craftsmanship, and long-term impact.
              </h2>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 pt-2"
              >
                Read Our Story & Vision
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  What We Do
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  We partner with businesses, institutions, and innovators to design and build
                  websites, web applications, mobile apps, custom software, and AI-powered systems.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Problems We Solve
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  We replace fragmented manual workflows, brittle legacy tools, and outdated
                  digital experiences with reliable, scalable, security-conscious software.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:col-span-2">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Our Approach to Technology & Innovation
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Every engagement combines architectural discipline with human-centered design.
                  We validate requirements early, build with clean maintainable code, and share
                  practical engineering knowledge through QineSystems Insights and QineSystems Academy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. SERVICES OVERVIEW */}
      <section className="border-y border-slate-200 bg-slate-50 bg-tech-grid-light py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
                Capabilities & Services
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mt-2">
                End-to-End Technology Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-600 transition-colors self-start sm:self-auto"
            >
              Explore All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-blue-500/40 hover:shadow-md transition-all"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <ServiceIcon name={service.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. FEATURED PROJECTS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
                Selected Work
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mt-2">
                Featured Projects & Solutions
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View Full Portfolio
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-slate-950/85 backdrop-blur px-3 py-1 text-xs font-mono text-cyan-300 border border-slate-700">
                    {project.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-900">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {project.overview}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 shrink-0"
                    >
                      View Project
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. QINESYSTEMS ACADEMY PREVIEW */}
      <section className="relative overflow-hidden bg-[#090D16] text-white py-20 sm:py-24">
        <div className="absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono text-cyan-300">
                <GraduationCap className="h-4 w-4" />
                <span>QineSystems Division</span>
              </div>
              <Logo variant="dark" division="Academy" size="lg" />
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Practical Software Engineering & Technology Education
              </h2>
              <p className="text-slate-300 leading-relaxed">
                QineSystems Academy is our professional education division—built to bridge
                structured industry roadmaps with hands-on, mentor-guided training. Explore
                interactive career roadmaps and enroll in practitioner-led cohorts.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  'Industry-aligned career & skill roadmaps',
                  'Live classes + recorded lessons',
                  'Real-world projects & code reviews',
                  'Frontend Development cohort open now',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2 text-sm text-slate-300">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/academy"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors"
                >
                  Explore Academy
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/academy?tab=roadmaps"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3.5 text-sm font-semibold text-white hover:border-slate-500 transition-colors"
                >
                  View Engineering Roadmaps
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {courses.slice(0, 3).map((course) => (
                <div
                  key={course.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-slate-400">{course.category}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        course.enrollmentStatus === 'Registration Open'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : 'bg-slate-800 text-slate-300 border border-slate-700'
                      }`}
                    >
                      {course.enrollmentStatus === 'Registration Open' ? 'Registration Open' : 'Coming Soon'}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{course.shortDescription}</p>
                  {course.coreModules && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {course.coreModules.map((m) => (
                        <span
                          key={m.title}
                          className="rounded-md bg-blue-600/15 border border-blue-500/20 px-2 py-0.5 text-xs font-mono text-cyan-300"
                        >
                          {m.title}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* F. INNOVATION & INSIGHTS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
                Innovation & Insights
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mt-2">
                Engineering Perspectives & Updates
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/posts"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-600 transition-colors"
              >
                Posts &amp; Updates
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/insights"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Read All Insights
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 hover:border-blue-500/40 hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono font-medium text-blue-600">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 leading-snug">
                    <Link to={`/insights/${article.slug}`} className="hover:text-blue-600">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span>{article.author}</span>
                  <span>{article.publishedAt}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* G. WHY QINESYSTEMS */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
              Why QineSystems
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mt-2">
              Built on Engineering Discipline & Practical Innovation
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_QINESYSTEMS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="font-mono text-xs text-blue-600 font-semibold">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Client Testimonials */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CLIENT_TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-sm leading-relaxed text-slate-700 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    {t.author
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{t.author}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* H. CONTACT & COLLABORATION SECTION */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#090D16] px-6 py-14 sm:px-12 lg:px-16 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-tech-grid opacity-40" />
            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                  Start Building With Us
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Ready to launch a digital solution or strategic partnership?
                </h2>
                <p className="text-slate-300 max-w-xl leading-relaxed">
                  Whether you are scoping a new software platform, modernizing your corporate
                  web presence, or exploring institutional collaboration, our team is ready to
                  connect.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
                <Link
                  to="/contact?mode=Project"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
                >
                  <Rocket className="h-4 w-4" />
                  Start a Project
                </Link>
                <Link
                  to="/contact?mode=Partnership"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white hover:border-slate-500 transition-colors"
                >
                  <Handshake className="h-4 w-4" />
                  Discuss a Partnership
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3.5 text-sm font-semibold text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
