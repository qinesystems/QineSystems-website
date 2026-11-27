import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PROJECT_CATEGORIES, type ProjectCategory } from '../data/projects';

export const ProjectsPage: React.FC = () => {
  const { projects } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.overview.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [projects, selectedCategory, search]);

  const completedProjects = filtered.filter((p) => p.status === 'Completed');
  const ongoingOrUpcoming = filtered.filter((p) => p.status !== 'Completed');

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#090D16] text-white py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Official Portfolio
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl max-w-3xl">
            Products, Client Platforms, and Applied Engineering Initiatives
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            Explore genuine QineSystems projects across web applications, websites, mobile
            apps, AI systems, company products, and R&amp;D experiments.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-slate-200 bg-white sticky top-16 z-30">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(['All', ...PROJECT_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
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
              placeholder="Filter by title or stack..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Completed Portfolio */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
              Delivered Projects &amp; Platforms
            </h2>
            {completedProjects.length === 0 ? (
              <p className="text-sm text-slate-500">
                No completed projects match the current filter.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {completedProjects.map((project) => (
                  <div
                    key={project.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-all"
                  >
                    <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-slate-950/85 px-3 py-1 text-xs font-mono text-cyan-300 border border-slate-700">
                        {project.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-slate-900">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {project.overview}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 shrink-0"
                        >
                          Details <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Future / Ongoing Projects */}
          {ongoingOrUpcoming.length > 0 && (
            <div className="border-t border-slate-200 pt-14">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-blue-600" />
                <span className="font-mono text-xs uppercase tracking-wider text-blue-600 font-semibold">
                  In Development &amp; R&amp;D
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
                Ongoing &amp; Upcoming Products
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {ongoingOrUpcoming.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-slate-500">
                          {project.category}
                        </span>
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                          {project.status}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {project.overview}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((t) => (
                          <span
                            key={t}
                            className="rounded bg-white border border-slate-200 px-2 py-0.5 font-mono text-[11px] text-slate-600"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
                      >
                        View Scope <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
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
