'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, User, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';
import { SiteFooter } from '@/components/SiteFooter';
import type { GuideItem } from '@/lib/guides';

interface GuideDetailClientProps {
  guide: GuideItem;
  relatedGuides: GuideItem[];
}

const COPY: Record<
  LangCode,
  { backGuides: string; minRead: string; summaryTitle: string; relatedTitle: string; updated: string }
> = {
  tr: {
    backGuides: 'Tüm Rehberlere Dön',
    minRead: 'dk okuma',
    summaryTitle: 'Öne Çıkan Notlar',
    relatedTitle: 'Diğer Rehberler',
    updated: 'Güncelleme',
  },
  en: {
    backGuides: 'Back to All Guides',
    minRead: 'min read',
    summaryTitle: 'Key Takeaways',
    relatedTitle: 'Related Guides',
    updated: 'Updated',
  },
  ru: {
    backGuides: 'Ко всем руководствам',
    minRead: 'мин чтения',
    summaryTitle: 'Главные тезисы',
    relatedTitle: 'Другие материалы',
    updated: 'Обновлено',
  },
};

export function GuideDetailClient({ guide, relatedGuides }: GuideDetailClientProps) {
  const { lang } = useLanguage();
  const copy = COPY[lang] || COPY.tr;

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-8 sm:py-12 space-y-8">
        <Link
          href="/rehber"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-lime-400 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {copy.backGuides}
        </Link>

        <article className="space-y-6">
          <header className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 space-y-4">
            <span className="inline-block rounded-md bg-lime-400/10 border border-lime-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-lime-400">
              {guide.category[lang]}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight tracking-tight">
              {guide.title[lang]}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {guide.excerpt[lang]}
            </p>
            <div className="pt-3 border-t border-slate-800 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-lime-400" />
                {guide.author[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-lime-400" />
                {guide.publishedAt} ({copy.updated}: {guide.updatedAt})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-lime-400" />
                {guide.readMinutes} {copy.minRead}
              </span>
            </div>
          </header>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-lime-400">
              {copy.summaryTitle}
            </h2>
            <ul className="space-y-2">
              {guide.keyPoints[lang].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="space-y-6">
            {guide.sections.map((section) => (
              <section
                key={section.heading.tr}
                className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-3"
              >
                <h2 className="text-lg sm:text-xl font-bold text-white">{section.heading[lang]}</h2>
                <div className="space-y-3">
                  {section.paragraphs[lang].map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-[15px] text-slate-300 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>

        {relatedGuides.length > 0 && (
          <section className="pt-4 border-t border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-white">{copy.relatedTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedGuides.map((item) => (
                <Link
                  key={item.slug}
                  href={`/rehber/${item.slug}`}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:border-lime-400/40 transition-colors flex flex-col justify-between gap-2"
                >
                  <span className="text-[11px] font-semibold text-lime-400">
                    {item.category[lang]}
                  </span>
                  <span className="text-sm font-semibold text-white leading-snug">
                    {item.title[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    <ArrowRight className="w-3 h-3 text-lime-400" />
                    {item.readMinutes} {copy.minRead}
                  </span>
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