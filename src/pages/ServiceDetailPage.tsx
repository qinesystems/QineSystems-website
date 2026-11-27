import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  PackageCheck,
  Rocket,
  MessageSquare,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ServiceIcon } from '../components/ServiceIcon';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { services, projects } = useStore();

  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-slate-900">Service Not Found</h1>
        <p className="text-slate-600">The requested service could not be located.</p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Services
        </Link>
      </div>
    );
  }

  const relatedProjects = projects.filter((p) =>
    service.relevantProjectSlugs.includes(p.slug)
  );

  return (
    <div>
      {/* Header */}
      <section className="bg-[#090D16] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-cyan-300 mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Services
          </Link>

          <div className="flex items-start gap-4">
            <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600/20 border border-blue-500/30 text-cyan-300">
              <ServiceIcon name={service.iconName} className="h-7 w-7" />
            </div>
            <div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                {service.name}
              </h1>
              <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-300 leading-relaxed">
                {service.introduction}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={`/contact?mode=General&service=${encodeURIComponent(service.name)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
            >
              <MessageSquare className="h-4 w-4" />
              Request a Consultation
            </Link>
            <Link
              to={`/contact?mode=Project&service=${encodeURIComponent(service.name)}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:border-slate-500 transition-colors"
            >
              <Rocket className="h-4 w-4" />
              Start a Project
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Problems It Addresses */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7">
              <h2 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-600" />
                Problems It Addresses
              </h2>
              <ul className="mt-4 space-y-3">
                {service.problemsAddressed.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What QineSystems Offers */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7">
              <h2 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-blue-600" />
                What QineSystems Offers
              </h2>
              <ul className="mt-4 space-y-3">
                {service.offerings.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Benefits */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="font-display text-xl font-bold text-slate-900">Key Benefits</h2>
              <ul className="mt-4 space-y-3">
                {service.benefits.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Typical Deliverables */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
                <PackageCheck className="h-5 w-5 text-blue-600" />
                Typical Deliverables
              </h2>
              <ul className="mt-4 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Relevant Projects */}
          {relatedProjects.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
                Relevant Projects
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.id}
                    to={`/projects/${proj.slug}`}
                    className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-blue-500/40 hover:shadow-md transition-all flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="font-mono text-xs text-blue-600">{proj.category}</span>
                      <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 group-hover:text-blue-600">
                        {proj.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">{proj.overview}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* FAQs */}
          {service.faqs.length > 0 && (
            <div className="border-t border-slate-200 pt-12">
              <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
                Frequently Asked Questions
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {service.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
                  >
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
