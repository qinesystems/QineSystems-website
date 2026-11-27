import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Pin,
  Calendar,
  ArrowRight,
  Megaphone,
  ThumbsUp,
  Sparkles,
  Lightbulb,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { POST_CATEGORIES, type PostCategory } from '../data/posts';

type ReactionType = 'like' | 'celebrate' | 'insightful';

export const PostsPage: React.FC = () => {
  const { posts, reactToPost } = useStore();
  const [category, setCategory] = useState<'All' | PostCategory>('All');
  const [search, setSearch] = useState('');
  const [userReactions, setUserReactions] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('qs_post_reactions');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('qs_post_reactions', JSON.stringify(userReactions));
  }, [userReactions]);

  const filtered = useMemo(() => {
    const list = posts.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    return [...list].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [posts, category, search]);

  const handleReact = async (postId: string, type: ReactionType) => {
    const key = `${postId}:${type}`;
    const alreadyReacted = Boolean(userReactions[key]);
    setUserReactions((prev) => ({ ...prev, [key]: !alreadyReacted }));
    await reactToPost(postId, type, alreadyReacted ? -1 : 1);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#090D16] text-white py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400">
            <Megaphone className="h-4 w-4" />
            <span>QineSystems Posts &amp; Updates</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl max-w-3xl">
            Company Posts, Announcements &amp; Engineering Updates
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            Follow our latest product launches, Academy cohort announcements, engineering
            notes, and company milestones—all in one dedicated feed.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-slate-200 bg-white sticky top-16 z-30">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(['All', ...POST_CATEGORIES] as const).map((cat) => (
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
              placeholder="Search posts..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Posts Feed */}
      <section className="bg-slate-50 py-14 sm:py-18 min-h-[50vh]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              No posts match your current filter.
            </div>
          ) : (
            filtered.map((post) => {
              const counts = post.reactions || { like: 0, celebrate: 0, insightful: 0 };
              return (
                <article
                  key={post.id}
                  className={`rounded-2xl border bg-white overflow-hidden shadow-sm transition-all ${
                    post.pinned ? 'border-blue-300 ring-1 ring-blue-100' : 'border-slate-200'
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12">
                    {post.image && (
                      <div className="md:col-span-4 bg-slate-900 min-h-[180px]">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div
                      className={`p-6 sm:p-8 flex flex-col justify-between space-y-4 ${
                        post.image ? 'md:col-span-8' : 'md:col-span-12'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-mono font-semibold text-blue-700">
                              {post.category}
                            </span>
                            {post.pinned && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-800">
                                <Pin className="h-3 w-3" /> Pinned
                              </span>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1 text-slate-500 font-mono">
                            <Calendar className="h-3.5 w-3.5" /> {post.publishedAt}
                          </span>
                        </div>

                        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                          {post.title}
                        </h2>
                        <p className="text-sm font-medium text-slate-700">{post.summary}</p>
                        <p className="text-sm text-slate-600 leading-relaxed">{post.body}</p>
                      </div>

                      {/* Reactions & Footer */}
                      <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          {[
                            { type: 'like' as const, label: 'Like', icon: ThumbsUp, count: counts.like },
                            { type: 'celebrate' as const, label: 'Celebrate', icon: Sparkles, count: counts.celebrate },
                            { type: 'insightful' as const, label: 'Insightful', icon: Lightbulb, count: counts.insightful },
                          ].map((r) => {
                            const Icon = r.icon;
                            const active = Boolean(userReactions[`${post.id}:${r.type}`]);
                            return (
                              <button
                                key={r.type}
                                type="button"
                                onClick={() => handleReact(post.id, r.type)}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                                  active
                                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                                }`}
                              >
                                <Icon className="h-3.5 w-3.5" />
                                <span>{r.label}</span>
                                <span className="font-mono font-semibold">{r.count}</span>
                              </button>
                            );
                          })}
                        </div>

                        <Link
                          to={post.category === 'Academy Update' ? '/academy' : '/contact'}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
                        >
                          {post.category === 'Academy Update' ? 'Explore Academy' : 'Connect With Us'}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};
