import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Rocket, MessageSquare } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ServiceIcon } from '../components/ServiceIcon';

export const ServicesPage: React.FC = () => {
  const { services } = useStore();

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#090D16] text-white py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Technology Services
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl max-w-3xl">
            Professional Technology Services Built for Measurable Business Impact
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            From corporate websites and custom web applications to mobile software, UI/UX
            design, AI automation, and IT consulting—QineSystems delivers end-to-end
            engineering solutions.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {services.map((srv) => (
              <a
                key={srv.id}
                href={`#${srv.slug}`}
                className="rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-cyan-400 hover:text-white transition-colors"
              >
                {srv.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Service Sections */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {services.map((service, idx) => (
            <div
              key={service.id}
              id={service.slug}
              className="scroll-mt-24 rounded-3xl border border-slate-200 bg-slate-50/50 p-6 sm:p-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                    <ServiceIcon name={service.iconName} className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-blue-600 font-semibold">
                      0{idx + 1} · SERVICE PRACTICE
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                      {service.name}
                    </h2>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed text-base">
                  {service.introduction}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition-colors"
                  >
                    View Full Service Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={`/contact?mode=Project&service=${encodeURIComponent(service.name)}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-600 transition-colors"
                  >
                    <Rocket className="h-4 w-4" />
                    Start a Project
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-4">
                  Core Capabilities
                </h3>
                <ul className="space-y-2.5">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-5">
          <h2 className="font-display text-3xl font-bold text-slate-900">
            Not sure which technical approach fits best?
          </h2>
          <p className="text-slate-600">
            Schedule a consultation with our engineering architects to scope requirements,
            architecture, and timeline.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact?mode=General"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
            >
              <MessageSquare className="h-4 w-4" />
              Request a Consultation
            </Link>
            <Link
              to="/contact?mode=Project"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:border-slate-400 transition-colors"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
