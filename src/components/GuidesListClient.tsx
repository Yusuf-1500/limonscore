'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Clock, ArrowRight } from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';
import { SiteFooter } from '@/components/SiteFooter';
import { GUIDES } from '@/lib/guides';

const COPY: Record<
  LangCode,
  { back: string; badge: string; title: string; lead: string; minRead: string; readMore: string }
> = {
  tr: {
    back: 'Ana Sayfaya Dön',
    badge: 'Özgün Futbol & İstatistik Kütüphanesi',
    title: 'Futbol Rehberleri ve Analiz Notları',
    lead: 'Skor tablolarının ve istatistiklerin arkasındaki mantığı anlamanız için hazırlanan sade, bilgilendirici ve çok dilli futbol rehberleri.',
    minRead: 'dk okuma',
    readMore: 'Rehberi Oku',
  },
  en: {
    back: 'Back to Home',
    badge: 'Original Football & Stats Library',
    title: 'Football Guides & Match Analysis Notes',
    lead: 'Clear, independent, multilingual guides explaining the numbers, tactics, and competition formats behind modern football.',
    minRead: 'min read',
    readMore: 'Read Guide',
  },
  ru: {
    back: 'На главную',
    badge: 'Библиотека футбольных материалов',
    title: 'Руководства по футболу и разбору статистики',
    lead: 'Независимые многоязычные статьи о тактике, правилах турниров и показателях, которые помогают глубже понимать матчи.',
    minRead: 'мин чтения',
    readMore: 'Читать статью',
  },
};

export function GuidesListClient() {
  const { lang } = useLanguage();
  const copy = COPY[lang] || COPY.tr;

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 sm:py-12 space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-lime-400 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {copy.back}
        </Link>

        <header className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-[11px] font-semibold text-lime-400">
            <BookOpen className="w-3.5 h-3.5" />
            {copy.badge}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{copy.title}</h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">{copy.lead}</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 hover:border-lime-400/40 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="rounded-md bg-slate-950 border border-slate-800 px-2.5 py-0.5 font-semibold text-lime-400">
                    {guide.category[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Clock className="w-3 h-3" />
                    {guide.readMinutes} {copy.minRead}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white group-hover:text-lime-300 transition-colors leading-snug">
                  <Link href={`/rehber/${guide.slug}`}>{guide.title[lang]}</Link>
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {guide.excerpt[lang]}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-500">{guide.publishedAt}</span>
                <Link
                  href={`/rehber/${guide.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-lime-400 hover:underline"
                >
                  {copy.readMore}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}