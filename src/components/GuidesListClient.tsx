'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Clock, ArrowRight, Search, X } from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';
import { SiteFooter } from '@/components/SiteFooter';
import { GUIDES } from '@/lib/guides';

interface GuidesListCopy {
  backHome: string;
  badge: string;
  title: string;
  subtitle: string;
  allCategories: string;
  filterAria: string;
  searchPlaceholder: string;
  searchAria: string;
  clearSearch: string;
  readMore: string;
  minUnit: string;
  countSuffix: string;
  emptyTitle: string;
  emptyDesc: string;
  resetFilters: string;
}

const COPY: Record<LangCode, GuidesListCopy> = {
  tr: {
    backHome: 'Ana Sayfa',
    badge: 'LimonScore Bilgi Merkezi',
    title: 'Futbol Rehberleri',
    subtitle: 'Taktik, istatistik, kurallar ve turnuva formatlar\u0131n\u0131 sade bir dille inceleyin.',
    allCategories: 'T\u00FCm\u00FC',
    filterAria: 'Rehber kategorileri',
    searchPlaceholder: 'Ba\u015Fl\u0131k veya konu ara...',
    searchAria: 'Rehberlerde ara',
    clearSearch: 'Aramay\u0131 temizle',
    readMore: 'Rehberi Oku',
    minUnit: 'dk',
    countSuffix: 'rehber',
    emptyTitle: 'E\u015Fle\u015Fen rehber bulunamad\u0131',
    emptyDesc: 'Arama kelimesini de\u011Fi\u015Ftirebilir veya farkl\u0131 bir kategori se\u00E7ebilirsiniz.',
    resetFilters: 'Filtreleri S\u0131f\u0131rla',
  },
  en: {
    backHome: 'Home',
    badge: 'LimonScore Knowledge Hub',
    title: 'Football Guides',
    subtitle: 'Explore tactics, analytics, rules, and competition formats in plain language.',
    allCategories: 'All',
    filterAria: 'Guide categories',
    searchPlaceholder: 'Search by title or topic...',
    searchAria: 'Search guides',
    clearSearch: 'Clear search',
    readMore: 'Read Guide',
    minUnit: 'min',
    countSuffix: 'guides',
    emptyTitle: 'No matching guides found',
    emptyDesc: 'Try changing your search query or selecting another category.',
    resetFilters: 'Reset Filters',
  },
  ru: {
    backHome: '\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E',
    badge: '\u0411\u0430\u0437\u0430 \u0437\u043D\u0430\u043D\u0438\u0439 LimonScore',
    title: '\u0424\u0443\u0442\u0431\u043E\u043B\u044C\u043D\u044B\u0435 \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u0430',
    subtitle: '\u0422\u0430\u043A\u0442\u0438\u043A\u0430, \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430, \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0438 \u0442\u0443\u0440\u043D\u0438\u0440\u044B \u043D\u0430 \u043F\u0440\u043E\u0441\u0442\u043E\u043C \u044F\u0437\u044B\u043A\u0435.',
    allCategories: '\u0412\u0441\u0435',
    filterAria: '\u0424\u0438\u043B\u044C\u0442\u0440 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0439',
    searchPlaceholder: '\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044E, \u0442\u0435\u043C\u0435...',
    searchAria: '\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u0430\u043C',
    clearSearch: '\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C',
    readMore: '\u0427\u0438\u0442\u0430\u0442\u044C',
    minUnit: '\u043C\u0438\u043D',
    countSuffix: '\u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432',
    emptyTitle: '\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E',
    emptyDesc: '\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441 \u0438\u043B\u0438 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044E.',
    resetFilters: '\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C',
  },
};

interface CategoryEntry {
  key: string;
  labels: Record<LangCode, string>;
  count: number;
}

export function GuidesListClient() {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';
  const copy = COPY[activeLang];

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = useMemo<CategoryEntry[]>(() => {
    const map = new Map<string, CategoryEntry>();
    for (const guide of GUIDES) {
      const key = guide.category.tr;
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(key, { key, labels: guide.category, count: 1 });
      }
    }
    return Array.from(map.values());
  }, []);

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GUIDES.filter((guide) => {
      if (selectedCategory !== 'ALL' && guide.category.tr !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        guide.title.tr,
        guide.title.en,
        guide.title.ru,
        guide.excerpt.tr,
        guide.excerpt.en,
        guide.excerpt.ru,
        guide.category.tr,
        guide.category.en,
        guide.category.ru,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  const tabKeys = useMemo(() => ['ALL', ...categories.map((c) => c.key)], [categories]);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSelectedCategory(tabKeys[(idx + 1) % tabKeys.length]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelectedCategory(tabKeys[(idx - 1 + tabKeys.length) % tabKeys.length]);
    }
  };

  const resetFilters = () => {
    setSelectedCategory('ALL');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 sm:py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-slate-300 hover:text-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-lime-400" />
            <span>{copy.backHome}</span>
          </Link>

          <span className="rounded-full border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold text-slate-300 tabular-nums-strict">
            {filteredGuides.length} / {GUIDES.length} {copy.countSuffix}
          </span>
        </div>

        <header className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-5 sm:p-8 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-[11px] font-semibold text-lime-400">
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span>{copy.badge}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight break-words">
            {copy.title}
          </h1>
          <p className="max-w-2xl text-xs sm:text-sm text-slate-400 leading-relaxed">
            {copy.subtitle}
          </p>
        </header>

        <section
          aria-label={copy.filterAria}
          className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-3 sm:p-4 space-y-3"
        >
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchAria}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-9 pr-9 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-lime-400/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={copy.clearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label={copy.filterAria}
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'ALL'}
              tabIndex={selectedCategory === 'ALL' ? 0 : -1}
              onClick={() => setSelectedCategory('ALL')}
              onKeyDown={(e) => handleTabKeyDown(e, 0)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                selectedCategory === 'ALL'
                  ? 'border-lime-400/60 bg-lime-400 text-slate-950'
                  : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              <span>{copy.allCategories}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums-strict ${
                  selectedCategory === 'ALL'
                    ? 'bg-slate-950/20 text-slate-950'
                    : 'bg-slate-800/80 text-slate-400'
                }`}
              >
                {GUIDES.length}
              </span>
            </button>

            {categories.map((cat, idx) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelectedCategory(cat.key)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx + 1)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                    active
                      ? 'border-lime-400/60 bg-lime-400 text-slate-950'
                      : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <span>{cat.labels[activeLang]}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums-strict ${
                      active
                        ? 'bg-slate-950/20 text-slate-950'
                        : 'bg-slate-800/80 text-slate-400'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {filteredGuides.length === 0 ? (
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-10 text-center space-y-4">
            <p className="text-sm font-bold text-white">{copy.emptyTitle}</p>
            <p className="text-xs text-slate-400">{copy.emptyDesc}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl bg-lime-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-lime-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            >
              {copy.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGuides.map((guide) => (
              <article
                key={guide.slug}
                className="group flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/80 p-5 sm:p-6 transition-colors duration-200 hover:border-lime-400/40 min-w-0"
              >
                <div className="space-y-3 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-lime-400/30 bg-lime-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-lime-400">
                      {guide.category[activeLang]}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 tabular-nums-strict">
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      {guide.readMinutes} {copy.minUnit}
                    </span>
                  </div>

                  <h2 className="text-base sm:text-lg font-bold text-white leading-snug break-words group-hover:text-lime-400 transition-colors">
                    <Link
                      href={`/rehber/${guide.slug}`}
                      className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                    >
                      {guide.title[activeLang]}
                    </Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed break-words">
                    {guide.excerpt[activeLang]}
                  </p>
                </div>

                <div className="pt-1">
                  <Link
                    href={`/rehber/${guide.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-lime-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                  >
                    <span>{copy.readMore}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}