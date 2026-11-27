import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { INSIGHT_CATEGORIES, type InsightCategory } from '../data/insights';

export const InsightsPage: React.FC = () => {
  const { articles } = useStore();
  const [category, setCategory] = useState<'All' | InsightCategory>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchCat = category === 'All' || a.category === category;
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [articles, category, search]);

  const featured = filtered.filter((a) => a.featured);
  const regular = filtered.filter((a) => !a.featured);

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#090D16] text-white py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            QineSystems Insights
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl max-w-3xl">
            Technology Perspectives, Engineering Guides &amp; Company Updates
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            Research notes, software engineering best practices, AI architecture essays,
            cybersecurity guidance, and official QineSystems announcements.
          </p>
          <div className="mt-6">
            <Link
              to="/posts"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-300 hover:bg-cyan-500/20 transition-colors"
            >
              View Company Posts &amp; Updates
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-slate-200 bg-white sticky top-16 z-30">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(['All', ...INSIGHT_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {featured.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
                Featured Publications
              </h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {featured.map((article) => (
                  <article
                    key={article.id}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="aspect-[16/9] bg-slate-900 overflow-hidden">
                      <img
                        src={article.featuredImage}
                        alt={article.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="font-mono font-semibold text-blue-600">
                            {article.category}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" /> {article.readingTime}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-bold text-slate-900 group-hover:text-blue-600">
                          <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>
                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                        <span>
                          {article.author} · {article.publishedAt}
                        </span>
                        <Link
                          to={`/insights/${article.slug}`}
                          className="font-semibold text-blue-600 inline-flex items-center gap-1"
                        >
                          Read <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
              Recent Articles &amp; Updates
            </h2>
            {filtered.length === 0 ? (
              <p className="text-sm text-slate-500">No articles match your current filter.</p>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {(regular.length > 0 ? regular : filtered).map((article) => (
                  <article
                    key={article.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6 hover:border-blue-500/40 hover:bg-white transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-mono font-medium text-blue-600">
                          {article.category}
                        </span>
                        <span>{article.readingTime}</span>
                      </div>
                      <h3 className="mt-2.5 font-display text-lg font-semibold text-slate-900">
                        <Link to={`/insights/${article.slug}`} className="hover:text-blue-600">
                          {article.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                      <span>{article.publishedAt}</span>
                      <Link
                        to={`/insights/${article.slug}`}
                        className="font-semibold text-blue-600 inline-flex items-center gap-1"
                      >
                        Read Article <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
