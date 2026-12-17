'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, Home, BookOpen, Info } from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';
import { SiteFooter } from '@/components/SiteFooter';

interface NotFoundCopy {
  badge: string;
  title: string;
  desc: string;
  home: string;
  guides: string;
  about: string;
}

const NOT_FOUND_COPY: Record<LangCode, NotFoundCopy> = {
  tr: {
    badge: '404 — Sayfa Bulunamadı',
    title: 'Aradığınız sayfa burada yok',
    desc: 'Bağlantı taşınmış, eski bir maç kaydına ait olabilir veya adres hatalı yazılmış olabilir. Ana skor ekranına ya da rehberlerimize dönebilirsiniz.',
    home: 'Ana Sayfa',
    guides: 'Futbol Rehberleri',
    about: 'Hakkımızda',
  },
  en: {
    badge: '404 — Page Not Found',
    title: 'We could not find that page',
    desc: 'The link may have moved, pointed to an archived match, or contained a typo. Head back to live scores or explore our football guides.',
    home: 'Home',
    guides: 'Football Guides',
    about: 'About Us',
  },
  ru: {
    badge: '404 — Страница не найдена',
    title: 'Эта страница недоступна',
    desc: 'Ссылка могла устареть, вести на архивный матч или содержать опечатку. Перейдите к результатам матчей или разделу руководств.',
    home: 'Главная',
    guides: 'Руководства',
    about: 'О проекте',
  },
};

export function NotFoundClient() {
  const { lang } = useLanguage();
  const copy = NOT_FOUND_COPY[lang] || NOT_FOUND_COPY.tr;

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-lg rounded-2xl border border-slate-800/80 bg-slate-900/80 p-8 text-center space-y-6">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-400/30 bg-lime-400/10 text-lime-400">
            <Compass className="h-7 w-7" />
          </div>
          <div className="space-y-2.5">
            <span className="inline-block rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-[11px] font-semibold text-slate-300 tabular-nums-strict">
              {copy.badge}
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight">{copy.title}</h1>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{copy.desc}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-lime-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-lime-300 transition-colors"
            >
              <Home className="h-3.5 w-3.5" />
              {copy.home}
            </Link>
            <Link
              href="/rehber"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-lime-400/50 transition-colors"
            >
              <BookOpen className="h-3.5 w-3.5 text-lime-400" />
              {copy.guides}
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-lime-400/50 transition-colors"
            >
              <Info className="h-3.5 w-3.5 text-lime-400" />
              {copy.about}
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}