import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const SearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen, services, projects, courses, articles, posts } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const items: { type: string; title: string; subtitle: string; to: string }[] = [];

    services.forEach((s) => {
      if (s.name.toLowerCase().includes(q) || s.shortDescription.toLowerCase().includes(q)) {
        items.push({ type: 'Service', title: s.name, subtitle: s.shortDescription, to: `/services/${s.slug}` });
      }
    });
    projects.forEach((p) => {
      if (p.title.toLowerCase().includes(q) || p.overview.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) {
        items.push({ type: 'Project', title: p.title, subtitle: `${p.category} · ${p.status}`, to: `/projects/${p.slug}` });
      }
    });
    courses.forEach((c) => {
      if (c.title.toLowerCase().includes(q) || c.shortDescription.toLowerCase().includes(q)) {
        items.push({ type: 'Academy', title: c.title, subtitle: `${c.category} · ${c.enrollmentStatus}`, to: `/academy?course=${c.slug}` });
      }
    });
    articles.forEach((a) => {
      if (a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)) {
        items.push({ type: 'Insight', title: a.title, subtitle: `${a.category} · ${a.readingTime}`, to: `/insights/${a.slug}` });
      }
    });
    posts.forEach((p) => {
      if (p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)) {
        items.push({ type: 'Post', title: p.title, subtitle: `${p.category} · ${p.publishedAt}`, to: '/posts' });
      }
    });

    return items.slice(0, 10);
  }, [query, services, projects, courses, articles, posts]);

  if (!searchOpen) return null;

  const goTo = (to: string) => {
    setSearchOpen(false);
    setQuery('');
    navigate(to);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 backdrop-blur-sm pt-20 px-4"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-700 bg-[#0F172A] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3.5">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, projects, Academy courses, or insights..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Close Search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-3">
          {!query.trim() ? (
            <div className="py-8 text-center text-xs text-slate-400">
              Try searching for <span className="text-cyan-300">Frontend</span>,{' '}
              <span className="text-cyan-300">AI</span>,{' '}
              <span className="text-cyan-300">Website</span>, or{' '}
              <span className="text-cyan-300">NexusOps</span>.
            </div>
          ) : results.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-400">
              No matching results found for "{query}".
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((item, idx) => (
                <button
                  key={`${item.to}-${idx}`}
                  type="button"
                  onClick={() => goTo(item.to)}
                  className="w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left hover:bg-slate-800/80 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-blue-600/20 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                        {item.type}
                      </span>
                      <p className="truncate text-sm font-medium text-white">{item.title}</p>
                    </div>
                    <p className="truncate text-xs text-slate-400 mt-0.5">{item.subtitle}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-500 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
