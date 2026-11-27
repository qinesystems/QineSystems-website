import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Logo } from './Logo';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { companyInfo, services, subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    subscribeNewsletter(email);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-slate-800 bg-[#090D16] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="dark" />
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              QineSystems is an independent technology company building digital solutions,
              developing innovative software products, providing enterprise technology services,
              and advancing technical mastery through QineSystems Academy.
            </p>

            <div className="pt-2">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                Subscribe to Insights & Updates
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Subscribed! You will receive QineSystems updates.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-500 transition-colors shrink-0 cursor-pointer"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/academy" className="hover:text-white transition-colors">QineSystems Academy</Link></li>
              <li><Link to="/posts" className="hover:text-white transition-colors">Posts &amp; Updates</Link></li>
              <li><Link to="/insights" className="hover:text-white transition-colors">Insights</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((srv) => (
                <li key={srv.id}>
                  <Link
                    to={`/services/${srv.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {srv.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-white mb-4">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-white transition-colors">
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{companyInfo.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{companyInfo.location}</span>
              </li>
            </ul>

            <div className="flex items-center gap-3 pt-2 text-xs">
              <a
                href={companyInfo.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-slate-700 px-2.5 py-1.5 hover:border-slate-500 hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href={companyInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-slate-700 px-2.5 py-1.5 hover:border-slate-500 hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={companyInfo.xTwitter}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-slate-700 px-2.5 py-1.5 hover:border-slate-500 hover:text-white transition-colors"
              >
                X / Twitter
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} QineSystems. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/admin" className="text-slate-400 hover:text-cyan-400 transition-colors">
              Content & Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
