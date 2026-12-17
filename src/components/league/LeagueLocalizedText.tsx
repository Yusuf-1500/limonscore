'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Trophy, Calendar, BookOpen } from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';
import { formatMatchDate } from '@/lib/formatters';

const BACK_LABEL: Record<LangCode, string> = {
  tr: 'Ana Sayfaya D\u00F6n',
  en: 'Back to Home',
  ru: '\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E',
};

const SEASON_LABEL: Record<LangCode, string> = {
  tr: 'Sezon',
  en: 'Season',
  ru: '\u0421\u0435\u0437\u043E\u043D',
};

const LIVE_LABEL: Record<LangCode, string> = {
  tr: 'Canl\u0131',
  en: 'Live',
  ru: 'LIVE',
};

const GUIDES_COPY: Record<LangCode, { text: string; avgLink: string; xgLink: string }> = {
  tr: {
    text: 'Lig tablolar\u0131ndaki e\u015Fitlik bozma, ikili averaj ve istatistik yorumlama kurallar\u0131n\u0131 rehberlerimizde inceleyin.',
    avgLink: 'Averaj Rehberi',
    xgLink: 'xG Rehberi',
  },
  en: {
    text: 'Explore tiebreakers, head-to-head rules, and match analytics guides in our knowledge hub.',
    avgLink: 'Standings Guide',
    xgLink: 'xG Guide',
  },
  ru: {
    text: '\u0418\u0437\u0443\u0447\u0438\u0442\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0440\u0430\u0432\u0435\u043D\u0441\u0442\u0432\u0430 \u043E\u0447\u043A\u043E\u0432 \u0438 \u0430\u043D\u0430\u043B\u0438\u0437\u0430 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438 \u0432 \u043D\u0430\u0448\u0438\u0445 \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u0430\u0445.',
    avgLink: '\u0413\u0438\u0434 \u043F\u043E \u0442\u0430\u0431\u043B\u0438\u0446\u0435',
    xgLink: '\u0413\u0438\u0434 \u043F\u043E xG',
  },
};

export function LeagueBackLink() {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-1.5 rounded-md text-xs font-medium text-lime-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
    >
      <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
      <span>{BACK_LABEL[activeLang]}</span>
    </Link>
  );
}

export function LeagueSeasonLine({ country, season }: { country: string; season: number | string }) {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';

  return (
    <p className="mt-1 text-sm text-slate-400 tabular-nums-strict">
      {country} {'\u2022'} {SEASON_LABEL[activeLang]} {season}
    </p>
  );
}

export function LeagueLiveLabel() {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';
  return <span className="font-semibold text-emerald-400">{LIVE_LABEL[activeLang]}</span>;
}

export function LeagueStandingsHeader({
  isOfficial,
  completedMatchesCount,
}: {
  isOfficial: boolean;
  completedMatchesCount: number;
}) {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';

  const title = isOfficial
    ? activeLang === 'en'
      ? 'Standings'
      : activeLang === 'ru'
        ? '\u0422\u0443\u0440\u043D\u0438\u0440\u043D\u0430\u044F \u0442\u0430\u0431\u043B\u0438\u0446\u0430'
        : 'Resmi Puan Durumu'
    : activeLang === 'en'
      ? 'Provisional Standings from Recent Matches'
      : activeLang === 'ru'
        ? '\u041F\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0442\u0430\u0431\u043B\u0438\u0446\u0430'
        : 'Tamamlanan Son Ma\u00E7lara G\u00F6re Ge\u00E7ici S\u0131ralama';

  const note = isOfficial
    ? activeLang === 'en'
      ? 'Official season standings'
      : activeLang === 'ru'
        ? '\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u0430\u044F \u0442\u0430\u0431\u043B\u0438\u0446\u0430'
        : 'Resmi sezon tablosu'
    : activeLang === 'en'
      ? `Calculated from ${completedMatchesCount} completed matches`
      : activeLang === 'ru'
        ? `\u041F\u043E \u0437\u0430\u0432\u0435\u0440\u0448. \u043C\u0430\u0442\u0447\u0430\u043C (${completedMatchesCount})`
        : `Kay\u0131tl\u0131 ${completedMatchesCount} biten ma\u00E7tan hesapland\u0131`;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-1">
      <h2 className="inline-flex items-center gap-2 text-sm font-bold text-white">
        <Trophy className="h-4 w-4 text-lime-400 shrink-0" />
        <span>{title}</span>
      </h2>
      <span className="text-[11px] text-slate-400 tabular-nums-strict">{note}</span>
    </div>
  );
}

export function LeagueMatchesHeading({
  variant = 'all',
}: {
  variant?: 'all' | 'upcoming' | 'recent';
}) {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';

  const label =
    variant === 'upcoming'
      ? activeLang === 'en'
        ? 'Upcoming Matches'
        : activeLang === 'ru'
          ? '\u041F\u0440\u0435\u0434\u0441\u0442\u043E\u044F\u0449\u0438\u0435 \u043C\u0430\u0442\u0447\u0438'
          : 'Yakla\u015Fan Ma\u00E7lar'
      : variant === 'recent'
        ? activeLang === 'en'
          ? 'Recent Completed Results'
          : activeLang === 'ru'
            ? '\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B'
            : 'Son Tamamlanan Sonu\u00E7lar'
        : activeLang === 'en'
          ? 'Current & Upcoming Matches'
          : activeLang === 'ru'
            ? '\u0422\u0435\u043A\u0443\u0449\u0438\u0435 \u0438 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0435 \u043C\u0430\u0442\u0447\u0438'
            : 'G\u00FCncel ve Yakla\u015Fan Ma\u00E7lar';

  return (
    <h2 className="inline-flex items-center gap-2 text-sm font-bold text-white">
      <Calendar className="h-4 w-4 text-lime-400 shrink-0" />
      <span>{label}</span>
    </h2>
  );
}

export function LeagueGuidesAside() {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';
  const copy = GUIDES_COPY[activeLang];

  return (
    <aside className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-slate-800/80 bg-slate-900/40 p-5 text-xs">
      <div className="inline-flex items-start sm:items-center gap-2 text-slate-300">
        <BookOpen className="h-4 w-4 text-lime-400 shrink-0 mt-0.5 sm:mt-0" />
        <span className="leading-relaxed">{copy.text}</span>
      </div>
      <div className="flex flex-wrap gap-3 shrink-0">
        <Link
          href="/rehber/puan-durumu-ve-averaj-kurallari"
          className="font-semibold text-lime-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
        >
          {copy.avgLink}
        </Link>
        <Link
          href="/rehber/xg-gol-beklentisi-nedir"
          className="font-semibold text-lime-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
        >
          {copy.xgLink}
        </Link>
      </div>
    </aside>
  );
}

export function LeagueMatchDate({
  isoDate,
  fallback,
}: {
  isoDate?: string | null;
  fallback: string;
}) {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';
  const formatted = isoDate ? formatMatchDate(isoDate, activeLang) : '';
  return <span className="tabular-nums-strict">{formatted || fallback}</span>;
}
