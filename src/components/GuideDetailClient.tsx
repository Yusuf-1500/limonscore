'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  CheckCircle2,
  ArrowRight,
  List,
  Link2,
  Check,
  Search,
  Activity,
} from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';
import { SiteFooter } from '@/components/SiteFooter';
import { formatMatchDateFull } from '@/lib/formatters';
import type { GuideItem } from '@/lib/guides';

interface GuideDetailClientProps {
  guide: GuideItem;
  relatedGuides: GuideItem[];
}

interface GuideDetailCopy {
  backToGuides: string;
  minUnit: string;
  updatedPrefix: string;
  progressAria: string;
  copyLink: string;
  copied: string;
  tocTitle: string;
  keyPointsTitle: string;
  exploreTitle: string;
  exploreDesc: string;
  exploreScores: string;
  exploreSearch: string;
  relatedTitle: string;
}

const COPY: Record<LangCode, GuideDetailCopy> = {
  tr: {
    backToGuides: 'T\u00FCm Rehberler',
    minUnit: 'dk okuma',
    updatedPrefix: 'G\u00FCncelleme:',
    progressAria: 'Okuma ilerlemesi',
    copyLink: 'Ba\u011Flant\u0131y\u0131 Kopyala',
    copied: 'Kopyaland\u0131',
    tocTitle: '\u0130\u00E7indekiler',
    keyPointsTitle: '\u00D6ne \u00C7\u0131kan Noktalar',
    exploreTitle: 'Canl\u0131 Verilerle Uygulay\u0131n',
    exploreDesc: 'Bu rehberdeki kavramlar\u0131 g\u00FCncel ma\u00E7 istatistikleri ve puan tablolar\u0131 \u00FCzerinde inceleyin.',
    exploreScores: 'Canl\u0131 Skorlara Git',
    exploreSearch: 'Lig veya Tak\u0131m Ara',
    relatedTitle: '\u0130lgili Rehberler',
  },
  en: {
    backToGuides: 'All Guides',
    minUnit: 'min read',
    updatedPrefix: 'Updated:',
    progressAria: 'Reading progress',
    copyLink: 'Copy Link',
    copied: 'Copied',
    tocTitle: 'Contents',
    keyPointsTitle: 'Key Takeaways',
    exploreTitle: 'Apply It With Live Data',
    exploreDesc: 'Put these concepts to work on current match statistics, lineups, and league standings.',
    exploreScores: 'Open Live Scores',
    exploreSearch: 'Find League / Team',
    relatedTitle: 'Related Guides',
  },
  ru: {
    backToGuides: '\u0412\u0441\u0435 \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u0430',
    minUnit: '\u043C\u0438\u043D',
    updatedPrefix: '\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E:',
    progressAria: '\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0447\u0442\u0435\u043D\u0438\u044F',
    copyLink: '\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443',
    copied: '\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E',
    tocTitle: '\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435',
    keyPointsTitle: '\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u0432\u044B\u0432\u043E\u0434\u044B',
    exploreTitle: '\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u043D\u0430 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0435',
    exploreDesc: '\u041F\u0435\u0440\u0435\u0439\u0434\u0438\u0442\u0435 \u043A \u043C\u0430\u0442\u0447\u0430\u043C \u0438\u043B\u0438 \u043D\u0430\u0439\u0434\u0438\u0442\u0435 \u043B\u0438\u0433\u0443 \u0447\u0435\u0440\u0435\u0437 \u043F\u043E\u0438\u0441\u043A.',
    exploreScores: '\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0447\u0435\u0442\u0430',
    exploreSearch: '\u041D\u0430\u0439\u0442\u0438 \u043B\u0438\u0433\u0443 / \u043A\u043B\u0443\u0431',
    relatedTitle: '\u041F\u043E\u0445\u043E\u0436\u0438\u0435 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B',
  },
};

export function GuideDetailClient({ guide, relatedGuides }: GuideDetailClientProps) {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';
  const copy = COPY[activeLang];

  const articleRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const el = articleRef.current;
      if (!el) return;
      const docBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
      if (docBottom) {
        setReadProgress(100);
        return;
      }
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight * 0.6;
      if (totalScrollable <= 0) {
        setReadProgress(rect.top < window.innerHeight ? 100 : 0);
        return;
      }
      const passed = -rect.top + window.innerHeight * 0.2;
      const pct = Math.min(100, Math.max(0, Math.round((passed / totalScrollable) * 100)));
      setReadProgress(pct);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [guide.slug]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyLink = async () => {
    const url =
      typeof window !== 'undefined'
        ? window.location.href
        : `https://limonscore.com/rehber/${guide.slug}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const openQuickSearch = () => {
    window.dispatchEvent(new CustomEvent('limonscore:open-search'));
  };

  const dateLabel = formatMatchDateFull(guide.updatedAt || guide.publishedAt, activeLang);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <div
        role="progressbar"
        aria-label={copy.progressAria}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={readProgress}
        className="fixed top-14 inset-x-0 z-30 h-1 bg-slate-900/60 pointer-events-none"
      >
        <div
          className="h-full bg-lime-400 transition-[width] duration-150 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/rehber"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-slate-300 hover:text-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-lime-400" />
            <span>{copy.backToGuides}</span>
          </Link>

          <button
            type="button"
            onClick={handleCopyLink}
            aria-live="polite"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-lime-400/50 hover:text-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Link2 className="h-3.5 w-3.5 text-lime-400" />
            )}
            <span>{copied ? copy.copied : copy.copyLink}</span>
          </button>
        </div>

        <article ref={articleRef} className="space-y-6 min-w-0">
          <header className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-5 sm:p-8 space-y-4">
            <span className="inline-flex items-center rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-[11px] font-semibold text-lime-400">
              {guide.category[activeLang]}
            </span>

            <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight tracking-tight break-words">
              {guide.title[activeLang]}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed break-words">
              {guide.excerpt[activeLang]}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-800/80 pt-4 text-[11px] text-slate-400 tabular-nums-strict">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-lime-400 shrink-0" />
                {guide.author[activeLang]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-lime-400 shrink-0" />
                {copy.updatedPrefix} {dateLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-lime-400 shrink-0" />
                {guide.readMinutes} {copy.minUnit}
              </span>
            </div>
          </header>

          {guide.sections.length > 0 && (
            <nav
              aria-label={copy.tocTitle}
              className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4 sm:p-5 space-y-2.5"
            >
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300">
                <List className="h-3.5 w-3.5 text-lime-400" />
                {copy.tocTitle}
              </p>
              <ol className="space-y-1.5 text-xs sm:text-sm">
                <li>
                  <a
                    href="#ozet-noktalar"
                    className="inline-flex items-center gap-2 text-slate-300 hover:text-lime-400 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                  >
                    <span className="text-[11px] font-bold text-slate-500 tabular-nums-strict">01.</span>
                    <span>{copy.keyPointsTitle}</span>
                  </a>
                </li>
                {guide.sections.map((section, idx) => (
                  <li key={idx}>
                    <a
                      href={`#bolum-${idx + 1}`}
                      className="inline-flex items-center gap-2 text-slate-300 hover:text-lime-400 transition-colors rounded break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                    >
                      <span className="text-[11px] font-bold text-slate-500 tabular-nums-strict shrink-0">
                        {String(idx + 2).padStart(2, '0')}.
                      </span>
                      <span className="min-w-0 break-words">{section.heading[activeLang]}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {guide.keyPoints[activeLang]?.length > 0 && (
            <section
              id="ozet-noktalar"
              className="scroll-mt-24 rounded-2xl border border-lime-400/25 bg-lime-400/10 p-5 sm:p-6 space-y-3"
            >
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-lime-400">
                {copy.keyPointsTitle}
              </h2>
              <ul className="space-y-2">
                {guide.keyPoints[activeLang].map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed"
                  >
                    <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0 mt-0.5" />
                    <span className="min-w-0 break-words">{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="space-y-5">
            {guide.sections.map((section, idx) => (
              <section
                key={idx}
                id={`bolum-${idx + 1}`}
                className="scroll-mt-24 rounded-2xl border border-slate-800/80 bg-slate-900/80 p-5 sm:p-7 space-y-3.5"
              >
                <h2 className="text-lg sm:text-xl font-bold text-white leading-snug break-words">
                  {section.heading[activeLang]}
                </h2>
                <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed break-words">
                  {section.paragraphs[activeLang].map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <aside className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                <Activity className="h-4 w-4 text-lime-400 shrink-0" />
                <span>{copy.exploreTitle}</span>
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">{copy.exploreDesc}</p>
            </div>
            <div className="flex flex-wrap shrink-0 items-center gap-2">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-xl bg-lime-400 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-lime-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
              >
                <span>{copy.exploreScores}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={openQuickSearch}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-lime-400/50 hover:text-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
              >
                <Search className="h-3.5 w-3.5 text-lime-400" />
                <span>{copy.exploreSearch}</span>
              </button>
            </div>
          </aside>
        </article>

        {relatedGuides.length > 0 && (
          <section className="space-y-3 pt-2">
            <h2 className="text-base font-bold text-white">{copy.relatedTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {relatedGuides.map((item) => (
                <Link
                  key={item.slug}
                  href={`/rehber/${item.slug}`}
                  className="group rounded-2xl border border-slate-800/80 bg-slate-900/80 p-4 space-y-2 hover:border-lime-400/40 transition-colors min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-lime-400 truncate">
                      {item.category[activeLang]}
                    </span>
                    <span className="text-[11px] text-slate-400 tabular-nums-strict shrink-0">
                      {item.readMinutes} {activeLang === 'en' ? 'min' : activeLang === 'ru' ? '\u043C\u0438\u043D' : 'dk'}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-white group-hover:text-lime-400 transition-colors leading-snug break-words">
                    {item.title[activeLang]}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}