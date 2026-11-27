import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Share2, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { articles } = useStore();
  const [copied, setCopied] = useState(false);

  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-slate-900">Article Not Found</h1>
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Insights
        </Link>
      </div>
    );
  }

  const related = articles
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="bg-white">
      <section className="bg-[#090D16] text-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-cyan-300 mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Insights
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-cyan-300 mb-4">
            <span>{article.category}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Clock className="h-3.5 w-3.5" /> {article.readingTime}
            </span>
            <span>·</span>
            <span className="text-slate-300">{article.publishedAt}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
            {article.title}
          </h1>
          <div className="mt-6 flex items-center justify-between flex-wrap gap-4 border-t border-slate-800 pt-5">
            <div>
              <p className="text-sm font-semibold text-white">{article.author}</p>
              <p className="text-xs text-slate-400">{article.authorRole}</p>
            </div>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Share2 className="h-3.5 w-3.5" />}
              {copied ? 'Link Copied' : 'Share Article'}
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <img
            src={article.featuredImage}
            alt={article.title}
            className="w-full max-h-[420px] object-cover"
          />
        </div>

        <div className="space-y-5 text-slate-700 text-base sm:text-lg leading-relaxed">
          <p className="font-medium text-slate-900 text-lg sm:text-xl">{article.excerpt}</p>
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Related */}
        <div className="border-t border-slate-200 pt-10">
          <h2 className="font-display text-xl font-bold text-slate-900 mb-5">
            Related Insights
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.id}
                to={`/insights/${r.slug}`}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 hover:border-blue-500 transition-colors"
              >
                <span className="font-mono text-[11px] text-blue-600">{r.category}</span>
                <p className="mt-1 font-display text-sm font-semibold text-slate-900">
                  {r.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
};
