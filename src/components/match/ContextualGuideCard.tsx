'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';

export type ConfirmedGuideSlug =
  | 'xg-gol-beklentisi-nedir'
  | 'futbol-dizilisleri-taktik-rehberi'
  | 'ofsayt-ve-var-kurallari-rehberi';

const GUIDE_CARD_COPY: Record<
  ConfirmedGuideSlug,
  Record<LangCode, { text: string; cta: string }>
> = {
  'ofsayt-ve-var-kurallari-rehberi': {
    tr: {
      text: 'Bu ma\u00E7taki VAR incelemelerini daha iyi anlamak i\u00E7in g\u00FCncel ofsayt ve VAR protokol\u00FCn\u00FC inceleyin.',
      cta: 'VAR Rehberi',
    },
    en: {
      text: 'Understand the VAR checks in this match with our updated offside and VAR protocol guide.',
      cta: 'VAR Guide',
    },
    ru: {
      text: '\u0420\u0430\u0437\u0431\u0435\u0440\u0438\u0442\u0435\u0441\u044C \u0432 \u043F\u0440\u043E\u0442\u043E\u043A\u043E\u043B\u0435 VAR \u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u0445 \u043E\u0444\u0441\u0430\u0439\u0434\u0430 \u0432 \u043D\u0430\u0448\u0435\u043C \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u0435.',
      cta: '\u0413\u0438\u0434 \u043F\u043E VAR',
    },
  },
  'xg-gol-beklentisi-nedir': {
    tr: {
      text: '\u015Eut say\u0131lar\u0131n\u0131n ve topa sahip olman\u0131n gol beklentisi (xG) ile nas\u0131l yorumland\u0131\u011F\u0131n\u0131 \u00F6\u011Frenin.',
      cta: 'xG Rehberi',
    },
    en: {
      text: 'Learn how shot volume and possession translate into expected goals (xG) analysis.',
      cta: 'xG Guide',
    },
    ru: {
      text: '\u0423\u0437\u043D\u0430\u0439\u0442\u0435, \u043A\u0430\u043A \u0443\u0434\u0430\u0440\u044B \u0438 \u0432\u043B\u0430\u0434\u0435\u043D\u0438\u0435 \u043E\u0446\u0435\u043D\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 \u043C\u043E\u0434\u0435\u043B\u044C xG.',
      cta: '\u0413\u0438\u0434 \u043F\u043E xG',
    },
  },
  'futbol-dizilisleri-taktik-rehberi': {
    tr: {
      text: 'Tak\u0131mlar\u0131n sahaya yay\u0131l\u0131m\u0131n\u0131 4-3-3, 4-2-3-1 ve 3-5-2 taktik rehberiyle kar\u015F\u0131la\u015Ft\u0131r\u0131n.',
      cta: 'Taktik Rehberi',
    },
    en: {
      text: 'Compare how these lineups behave across 4-3-3, 4-2-3-1, and 3-5-2 formations.',
      cta: 'Tactics Guide',
    },
    ru: {
      text: '\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u0435 \u0441\u0445\u0435\u043C\u044B 4-3-3, 4-2-3-1 \u0438 3-5-2 \u0432 \u043D\u0430\u0448\u0435\u043C \u0442\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u043C \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u0435.',
      cta: '\u0422\u0430\u043A\u0442\u0438\u043A\u0430',
    },
  },
};

export function ContextualGuideCard({ slug }: { slug: ConfirmedGuideSlug }) {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';
  const copy = GUIDE_CARD_COPY[slug][activeLang];

  return (
    <aside className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="flex items-start sm:items-center gap-2.5 text-xs text-slate-300">
        <BookOpen className="h-4 w-4 text-lime-400 shrink-0 mt-0.5 sm:mt-0" />
        <p className="leading-relaxed">{copy.text}</p>
      </div>
      <Link
        href={`/rehber/${slug}`}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-lime-400/30 bg-lime-400/10 px-3 py-1.5 text-xs font-semibold text-lime-400 hover:bg-lime-400/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
      >
        <span>{copy.cta}</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </aside>
  );
}