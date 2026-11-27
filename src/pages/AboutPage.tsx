import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Target, Eye, Compass, Layers } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CORE_VALUES, CAREERS } from '../data/company';

export const AboutPage: React.FC = () => {
  const { team } = useStore();

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#090D16] text-white py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            About QineSystems
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl max-w-3xl">
            Engineering Digital Systems with Purpose, Precision, and Long-Term Vision.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            QineSystems is an independent technology company dedicated to building digital
            solutions, developing original software products, delivering enterprise technology
            services, and cultivating technical talent through QineSystems Academy.
          </p>
        </div>
      </section>

      {/* Company Overview & Our Story */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Company Overview
            </h2>
            <p className="text-slate-600 leading-relaxed">
              QineSystems operates at the intersection of software engineering, product design,
              applied artificial intelligence, and technical education. We work with businesses,
              startups, and institutions to architect dependable digital platforms that solve
              concrete operational challenges.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Alongside our client engineering and R&amp;D initiatives, QineSystems Academy
              serves as our professional training division—equipping developers and technologists
              with structured, industry-aligned skills.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">Our Story</h2>
            <p className="text-slate-600 leading-relaxed">
              QineSystems was founded out of a clear observation: organizations need technology
              partners who care as much about architectural longevity and usability as they do
              about shipping fast. Too often, businesses are forced to choose between generic
              templates and fragmented custom builds.
            </p>
            <p className="text-slate-600 leading-relaxed">
              We established QineSystems to unify disciplined software craftsmanship, modern
              UI/UX thinking, and continuous technical mentorship—creating a company where
              real-world engineering and professional education reinforce each other.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Eye className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
              Our Vision
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              To become a globally respected technology company recognized for building reliable
              digital products, advancing practical AI and software innovation, and developing
              the next generation of skilled engineering professionals.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
              Our Mission
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              To deliver high-craft websites, applications, custom software, and intelligent
              automation tailored to real organizational needs—while sharing practical knowledge
              through QineSystems Academy and open technical insights.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
              Core Values
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">
              Principles That Guide Every Decision
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6"
              >
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
              Our Approach
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">
              How We Engineer, Innovate, and Educate
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Software Development',
                desc: 'Modular architecture, clean TypeScript/Python codebases, automated testing, and CI/CD delivery.',
              },
              {
                title: 'Problem-Solving',
                desc: 'We start by mapping operational bottlenecks and user needs before prescribing technology.',
              },
              {
                title: 'Applied Innovation',
                desc: 'Evaluating AI, automation, and cloud tooling for measurable reliability and ROI.',
              },
              {
                title: 'Professional Education',
                desc: 'Structured roadmaps, hands-on assignments, and live mentorship through QineSystems Academy.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <Layers className="h-5 w-5 text-blue-600 mb-3" />
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
              Leadership &amp; Engineering
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">
              The People Behind QineSystems
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  {member.avatarUrl ? (
                    <img
                      src={member.avatarUrl}
                      alt={member.name}
                      className="h-14 w-14 rounded-2xl object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#090D16] font-display text-lg font-bold text-cyan-300">
                      {member.avatarInitials}
                    </div>
                  )}
                  <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-blue-600 mt-0.5">{member.position}</p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {member.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-mono text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-5 flex gap-3 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-blue-600"
                    >
                      LinkedIn
                    </a>
                  )}
                  {member.github && (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-blue-600"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Direction & Careers */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="rounded-2xl bg-[#090D16] p-8 sm:p-10 text-white grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
                <Compass className="h-4 w-4" />
                <span>Our Future Direction</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Expanding Proprietary Products, Applied AI, and Regional Tech Talent
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Over the coming years, QineSystems is expanding its internal SaaS and automation
                product suite, deepening enterprise AI integrations, and scaling QineSystems Academy
                into a full-featured learning ecosystem with student portals and verified certifications.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/contact?mode=Partnership"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Careers */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-blue-600 font-semibold">
                  Careers &amp; Collaboration
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  Grow With QineSystems
                </h2>
              </div>
              <Link
                to="/contact?mode=Partnership"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
              >
                Submit General Application <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {CAREERS.map((role) => (
                <div
                  key={role.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-mono text-blue-600 font-medium">
                        {role.department}
                      </span>
                      <span>{role.type}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                      {role.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {role.summary}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5" /> {role.location}
                    </span>
                    <Link
                      to="/contact"
                      className="font-semibold text-blue-600 hover:text-blue-700"
                    >
                      Apply Now
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
