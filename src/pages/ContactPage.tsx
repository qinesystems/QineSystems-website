import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, MapPin, CheckCircle2, Rocket, Handshake, MessageSquare } from 'lucide-react';
import { useStore } from '../context/StoreContext';

type ContactMode = 'General' | 'Project' | 'Partnership';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { companyInfo, addInquiry } = useStore();

  const [mode, setMode] = useState<ContactMode>('General');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [inquiryType, setInquiryType] = useState('General Inquiry');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [projectName, setProjectName] = useState('');
  const [timeline, setTimeline] = useState('1–3 Months');
  const [budget, setBudget] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    const m = searchParams.get('mode');
    const srv = searchParams.get('service');
    if (m === 'Project' || m === 'Partnership' || m === 'General') {
      setMode(m);
    }
    if (srv) {
      setInquiryType(srv);
      setSubject(`Inquiry regarding ${srv}`);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const saved = await addInquiry({
      mode,
      fullName,
      email,
      phone: phone || undefined,
      organization: organization || undefined,
      inquiryType:
        mode === 'Partnership'
          ? inquiryType
          : inquiryType,
      subject: mode === 'Project' ? projectName || subject : subject,
      message,
      projectName: mode === 'Project' ? projectName : undefined,
      timeline: mode === 'Project' ? timeline : undefined,
      budget: mode === 'Project' ? budget || undefined : undefined,
    });
    setSubmittedId(saved.id);
    setFullName('');
    setEmail('');
    setPhone('');
    setOrganization('');
    setSubject('');
    setMessage('');
    setProjectName('');
    setBudget('');
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#090D16] text-white py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Contact &amp; Collaboration
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl max-w-3xl">
            Let&apos;s Build Something Dependable Together
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            Reach out for technology consulting, custom software projects, institutional
            partnerships, or QineSystems Academy inquiries.
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Channels */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-5">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Official Channels
              </h2>
              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Official Email</p>
                    <a
                      href={`mailto:${companyInfo.email}`}
                      className="text-blue-600 hover:underline"
                    >
                      {companyInfo.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Phone</p>
                    <p>{companyInfo.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Operations</p>
                    <p>{companyInfo.location}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-3">
                  Social Profiles
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <a
                    href={companyInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 hover:border-blue-600"
                  >
                    GitHub
                  </a>
                  <a
                    href={companyInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 hover:border-blue-600"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={companyInfo.xTwitter}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 hover:border-blue-600"
                  >
                    X / Twitter
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Form Area */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
              {/* Mode Switcher */}
              <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-6 mb-6">
                {[
                  { id: 'General' as const, label: 'General & Service Contact', icon: MessageSquare },
                  { id: 'Project' as const, label: 'Project Inquiry', icon: Rocket },
                  { id: 'Partnership' as const, label: 'Partnerships & Collaboration', icon: Handshake },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setMode(tab.id);
                        setSubmittedId(null);
                      }}
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                        mode === tab.id
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {submittedId ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Submission Confirmed!</span>
                  </div>
                  <p className="text-sm text-emerald-900">
                    Thank you for contacting QineSystems. Your inquiry reference is{' '}
                    <span className="font-mono font-bold">{submittedId}</span>. Our team will
                    review your message and respond within 1–2 business days.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600 cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+251 9XX XXX XXX"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Organization (Optional)
                      </label>
                      <input
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Company or institution"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  {mode === 'General' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          Inquiry Type
                        </label>
                        <select
                          value={inquiryType}
                          onChange={(e) => setInquiryType(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        >
                          <option>General Inquiry</option>
                          <option>Website Development</option>
                          <option>Software Development</option>
                          <option>Mobile Application</option>
                          <option>AI and Automation</option>
                          <option>Partnership</option>
                          <option>Academy</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          Subject *
                        </label>
                        <input
                          type="text"
                          required
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="How can we help?"
                          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {mode === 'Project' && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">
                            Project Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={projectName}
                            onChange={(e) => setProjectName(e.target.value)}
                            placeholder="e.g. Client Operations Portal"
                            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">
                            Type of Project
                          </label>
                          <select
                            value={inquiryType}
                            onChange={(e) => setInquiryType(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                          >
                            <option>Website Development</option>
                            <option>Web Application Development</option>
                            <option>Mobile Application Development</option>
                            <option>Custom Software Development</option>
                            <option>UI/UX Design</option>
                            <option>AI and Automation</option>
                            <option>IT Consulting</option>
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">
                            Expected Timeline
                          </label>
                          <select
                            value={timeline}
                            onChange={(e) => setTimeline(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                          >
                            <option>Under 1 Month</option>
                            <option>1–3 Months</option>
                            <option>3–6 Months</option>
                            <option>Flexible / Ongoing</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">
                            Budget Range (Optional)
                          </label>
                          <input
                            type="text"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                            placeholder="e.g. $5,000 – $15,000"
                            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {mode === 'Partnership' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          Collaboration Type
                        </label>
                        <select
                          value={inquiryType}
                          onChange={(e) => setInquiryType(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        >
                          <option>Business Partnership</option>
                          <option>Institutional Collaboration</option>
                          <option>Technology Partnership</option>
                          <option>Sponsorship</option>
                          <option>Developer / Designer Collaboration</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                          Subject *
                        </label>
                        <input
                          type="text"
                          required
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="Partnership proposal title"
                          className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      {mode === 'Project'
                        ? 'Project Description & Main Requirements *'
                        : 'Message *'}
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        mode === 'Project'
                          ? 'Describe your goals, key features, and target users...'
                          : 'Share the details of your inquiry...'
                      }
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer"
                  >
                    {mode === 'Project'
                      ? 'Submit Project Inquiry'
                      : mode === 'Partnership'
                      ? 'Submit Partnership Proposal'
                      : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
