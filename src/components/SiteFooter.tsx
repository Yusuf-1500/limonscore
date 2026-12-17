'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage, type LangCode } from '@/context/LanguageContext';

interface FooterCopy {
  tagline: string;
  home: string;
  guides: string;
  about: string;
  contact: string;
  privacy: string;
  terms: string;
  disclaimer: string;
}

const FOOTER_COPY: Record<LangCode, FooterCopy> = {
  tr: {
    tagline: 'Canlı maç skorları, fikstür, puan durumu ve özgün futbol rehberleri.',
    home: 'Ana Sayfa',
    guides: 'Rehberler',
    about: 'Hakkımızda',
    contact: 'İletişim',
    privacy: 'Gizlilik Politikası',
    terms: 'Kullanım Şartları',
    disclaimer:
      'LimonScore bağımsız bir spor veri ve bilgi platformudur; bahis veya yatırım tavsiyesi vermez.',
  },
  en: {
    tagline: 'Live football scores, fixtures, standings, and original football guides.',
    home: 'Home',
    guides: 'Guides',
    about: 'About Us',
    contact: 'Contact',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    disclaimer:
      'LimonScore is an independent sports data and information platform and does not offer betting advice.',
  },
  ru: {
    tagline: 'Live-результаты матчей, расписание, таблицы и аналитические руководства.',
    home: 'Главная',
    guides: 'Руководства',
    about: 'О проекте',
    contact: 'Контакты',
    privacy: 'Политика конфиденциальности',
    terms: 'Условия использования',
    disclaimer:
      'LimonScore — независимая платформа спортивных данных и не предоставляет прогнозы для ставок.',
  },
};

export function SiteFooter() {
  const { lang } = useLanguage();
  const copy = FOOTER_COPY[lang] || FOOTER_COPY.tr;
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t border-slate-800/80 bg-slate-950/90 text-slate-400">
      <div className="max-w-5xl mx-auto px-4 pt-8 pb-24 md:pb-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <Link
              href="/"
              className="text-base font-bold text-white hover:text-lime-400 transition-colors"
            >
              Limon<span className="text-lime-400">Score</span>
            </Link>
            <p className="text-xs text-slate-500 mt-1 max-w-xs">{copy.tagline}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs lg:flex-nowrap lg:shrink-0">
            <Link href="/" className="whitespace-nowrap hover:text-lime-400 transition-colors">
              {copy.home}
            </Link>
            <Link href="/rehber" className="whitespace-nowrap hover:text-lime-400 transition-colors">
              {copy.guides}
            </Link>
            <Link href="/about" className="whitespace-nowrap hover:text-lime-400 transition-colors">
              {copy.about}
            </Link>
            <Link href="/contact" className="whitespace-nowrap hover:text-lime-400 transition-colors">
              {copy.contact}
            </Link>
            <Link href="/privacy" className="whitespace-nowrap hover:text-lime-400 transition-colors">
              {copy.privacy}
            </Link>
            <Link href="/terms" className="whitespace-nowrap hover:text-lime-400 transition-colors">
              {copy.terms}
            </Link>
          </nav>
        </div>
        <div className="pt-4 border-t border-slate-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] text-slate-500">
          <p>{copy.disclaimer}</p>
          <p>© {year} LimonScore</p>
        </div>
      </div>
    </footer>
  );
}