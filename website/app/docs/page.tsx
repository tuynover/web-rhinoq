'use client';

import React, { useState, useEffect } from 'react';
import { useTranslation } from '@/lib/i18n/context';
import { Badge } from '@/components/ui/badge';
import { docArticles, DocArticle } from '@/lib/docs/data';
import { CodeBlock } from '@/components/ui/code-block';
import {
  BookOpen,
  Terminal,
  Settings,
  ChevronRight,
  Search,
  Code2,
  ArrowRight,
  ArrowLeft,
  Compass,
  Code,
  Layers,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export default function DocsPage() {
  const { lang } = useTranslation();
  const [activeId, setActiveId] = useState<string>('introduction');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Sync state with URL query parameters for deep linking
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const articleParam = params.get('article');
      if (articleParam && docArticles.some((a) => a.id === articleParam)) {
        setActiveId(articleParam);
      }
    }
  }, []);

  const handleSelectArticle = (id: string) => {
    setActiveId(id);
    setMobileDrawerOpen(false);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('article', id);
      window.history.replaceState({}, '', url.toString());
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeArticle: DocArticle =
    docArticles.find((a) => a.id === activeId) || docArticles[0];

  // Filtered articles based on search query
  const filteredArticles = docArticles.filter((article) => {
    const q = searchQuery.toLowerCase();
    const title = article.title[lang].toLowerCase();
    const desc = article.description[lang].toLowerCase();
    return title.includes(q) || desc.includes(q);
  });

  const categories = [
    {
      key: 'overview',
      name: lang === 'en' ? 'Overview' : 'Tổng quan',
      icon: <Compass className="w-4 h-4 text-sky-400" />,
    },
    {
      key: 'getting-started',
      name: lang === 'en' ? 'Getting Started' : 'Bắt đầu',
      icon: <Terminal className="w-4 h-4 text-cyan-400" />,
    },
    {
      key: 'concepts',
      name: lang === 'en' ? 'Core Concepts' : 'Khái niệm cốt lõi',
      icon: <BookOpen className="w-4 h-4 text-emerald-400" />,
    },
    {
      key: 'guides',
      name: lang === 'en' ? 'Advanced Guides' : 'Hướng dẫn nâng cao',
      icon: <Settings className="w-4 h-4 text-amber-400" />,
    },
    {
      key: 'api',
      name: lang === 'en' ? 'API Reference' : 'Tài liệu API',
      icon: <Code className="w-4 h-4 text-indigo-400" />,
    },
    {
      key: 'examples',
      name: lang === 'en' ? 'Code Examples' : 'Ví dụ & Sample Code',
      icon: <Layers className="w-4 h-4 text-purple-400" />,
    },
  ];

  const activeIndex = docArticles.findIndex((a) => a.id === activeArticle.id);
  const prevArticle = activeIndex > 0 ? docArticles[activeIndex - 1] : null;
  const nextArticle =
    activeIndex < docArticles.length - 1 ? docArticles[activeIndex + 1] : null;

  return (
    <div className="py-6 md:py-10 bg-slate-950 min-h-[92vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Collapsible Navigation Bar */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
            className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs font-bold font-mono flex items-center justify-between shadow-md"
          >
            <span className="flex items-center gap-2 truncate pr-2">
              <BookOpen className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Article: <span className="text-sky-400">{activeArticle.title[lang]}</span></span>
            </span>
            {mobileDrawerOpen ? (
              <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
            )}
          </button>
        </div>

        {/* Clean 2-Column Documentation Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Navigation Sidebar (Collapsible on Mobile) */}
          <aside
            className={`lg:col-span-3 rounded-2xl bg-slate-900/90 border border-slate-800/90 p-4 sticky top-20 backdrop-blur-md shadow-xl max-h-[85vh] overflow-y-auto ${
              mobileDrawerOpen ? 'block mb-6 lg:mb-0' : 'hidden lg:block'
            }`}
          >
            {/* Sidebar Search Bar */}
            <div className="relative mb-4">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={lang === 'en' ? 'Search docs...' : 'Tìm kiếm tài liệu...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>

            <div className="space-y-5">
              {categories.map((cat) => {
                const catArticles = filteredArticles.filter(
                  (a) => a.category === cat.key
                );
                if (catArticles.length === 0) return null;

                return (
                  <div key={cat.key} className="space-y-1.5">
                    <div className="flex items-center gap-2 px-2 text-xs font-bold text-slate-300 uppercase tracking-wider">
                      {cat.icon}
                      <span>{cat.name}</span>
                    </div>

                    <ul className="space-y-0.5 pl-2 border-l border-slate-800/80 ml-2">
                      {catArticles.map((art) => {
                        const isActive = art.id === activeArticle.id;
                        return (
                          <li key={art.id}>
                            <button
                              onClick={() => handleSelectArticle(art.id)}
                              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-all flex items-center justify-between group ${
                                isActive
                                  ? 'bg-sky-500/15 text-sky-400 font-bold border border-sky-500/30'
                                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                              }`}
                            >
                              <span className="truncate pr-1">{art.title[lang]}</span>
                              <ChevronRight
                                className={`w-3 h-3 shrink-0 transition-transform ${
                                  isActive
                                    ? 'text-sky-400 translate-x-0.5'
                                    : 'text-slate-600 group-hover:text-slate-400'
                                }`}
                              />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Right Main Article Content Area */}
          <main className="lg:col-span-9 rounded-2xl bg-slate-900/60 border border-slate-800/80 p-5 sm:p-8 md:p-10 backdrop-blur-md shadow-2xl space-y-8">
            {/* Article Top Meta */}
            <div className="space-y-3 pb-6 border-b border-slate-800/80">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <Badge variant="cyan" className="uppercase font-mono text-[10px]">
                  {activeArticle.category}
                </Badge>
                <span className="text-[11px] sm:text-xs font-mono text-slate-400">
                  @rhinoq/node • v0.1.0-beta.21
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {activeArticle.title[lang]}
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/80 p-3.5 rounded-xl border border-slate-800/80">
                {activeArticle.description[lang]}
              </p>
            </div>

            {/* Article Sections */}
            <div className="space-y-8 text-slate-200">
              {activeArticle.content[lang].sections.map((sec, idx) => (
                <div key={idx} className="space-y-3">
                  <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>{sec.heading}</span>
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                    {sec.text}
                  </p>

                  {sec.code && (
                    <CodeBlock
                      code={sec.code}
                      language="typescript"
                      filename="TypeScript"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Responsive Next / Previous Article Navigation */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              {prevArticle ? (
                <button
                  onClick={() => handleSelectArticle(prevArticle.id)}
                  className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-slate-400 hover:text-sky-400 hover:border-sky-500/40 transition-all text-xs font-medium group"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 group-hover:-translate-x-0.5 transition-transform shrink-0" />
                  <span className="text-[11px] text-slate-500 font-mono shrink-0">
                    {lang === 'en' ? 'Prev:' : 'Bài trước:'}
                  </span>
                  <span className="truncate max-w-[180px] font-semibold text-slate-300 group-hover:text-sky-400">
                    {prevArticle.title[lang]}
                  </span>
                </button>
              ) : <div />}

              {nextArticle && (
                <button
                  onClick={() => handleSelectArticle(nextArticle.id)}
                  className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-end gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-slate-400 hover:text-sky-400 hover:border-sky-500/40 transition-all text-xs font-medium group"
                >
                  <span className="text-[11px] text-slate-500 font-mono shrink-0">
                    {lang === 'en' ? 'Next:' : 'Bài tiếp:'}
                  </span>
                  <span className="truncate max-w-[180px] font-semibold text-slate-300 group-hover:text-sky-400">
                    {nextArticle.title[lang]}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                </button>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
