'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Sun, Moon } from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';

interface HeaderCopy {
  scores: string;
  guides: string;
  about: string;
  contact: string;
  searchLabel: string;
  searchShort: string;
  themeToLight: string;
  themeToDark: string;
  navAria: string;
  langAria: string;
}

const COPY: Record<LangCode, HeaderCopy> = {
  tr: {
    scores: 'Skorlar',
    guides: 'Rehberler',
    about: 'Hakkımızda',
    contact: 'İletişim',
    searchLabel: 'Hızlı arama aç (Ctrl+K)',
    searchShort: 'Ara...',
    themeToLight: 'Açık temaya geç',
    themeToDark: 'Koyu temaya geç',
    navAria: 'Ana navigasyon',
    langAria: 'Dil seçimi',
  },
  en: {
    scores: 'Scores',
    guides: 'Guides',
    about: 'About',
    contact: 'Contact',
    searchLabel: 'Open quick search (Ctrl+K)',
    searchShort: 'Search...',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    navAria: 'Main navigation',
    langAria: 'Language selector',
  },
  ru: {
    scores: 'Счета',
    guides: 'Руководства',
    about: 'О проекте',
    contact: 'Контакты',
    searchLabel: 'Открыть быстрый поиск (Ctrl+K)',
    searchShort: 'Поиск...',
    themeToLight: 'Включить светлую тему',
    themeToDark: 'Включить тёмную тему',
    navAria: 'Основная навигация',
    langAria: 'Выбор языка',
  },
};

const LANG_OPTIONS: LangCode[] = ['tr', 'en', 'ru'];

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLangSetting } = useLanguage();
  const copy = COPY[lang] || COPY.tr;

  const [mounted, setMounted] = useState(false);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem('limonscore_theme');
      const lightActive = saved === 'light' || document.documentElement.classList.contains('light-theme');
      setIsLight(lightActive);
      document.documentElement.classList.toggle('light-theme', lightActive);
    } catch {
      setIsLight(false);
    }
  }, []);

  // Ana sayfa (/) Faz 11'e kadar kendi ust barini kullaniyor; cift header olmasin
  if (pathname === '/') return null;

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle('light-theme', next);
    try {
      localStorage.setItem('limonscore_theme', next ? 'light' : 'dark');
    } catch {
      // Depolama yoksa yalnizca oturum icinde degistir
    }
  };

  const openSearch = () => {
    window.dispatchEvent(new CustomEvent('limonscore:open-search'));
  };

  const navItems = [
    { href: '/', label: copy.scores, active: pathname === '/' },
    { href: '/rehber', label: copy.guides, active: pathname.startsWith('/rehber') },
    { href: '/about', label: copy.about, active: pathname === '/about' },
    { href: '/contact', label: copy.contact, active: pathname === '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-3 px-4">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime-400 text-xs font-black text-slate-950">
            LS
          </span>
          <span className="text-base font-bold tracking-tight text-white">
            Limon<span className="text-lime-400">Score</span>
          </span>
        </Link>

        <nav aria-label={copy.navAria} className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                item.active
                  ? 'bg-lime-400/15 text-lime-400'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            aria-label={copy.searchLabel}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-2.5 py-1.5 text-xs text-slate-400 hover:border-lime-400/50 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            <Search className="h-3.5 w-3.5 text-lime-400" />
            <span className="hidden sm:inline">{copy.searchShort}</span>
            <kbd className="hidden lg:inline-block rounded border border-slate-700 bg-slate-950 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              Ctrl K
            </kbd>
          </button>

          <div
            role="group"
            aria-label={copy.langAria}
            className="inline-flex items-center rounded-xl border border-slate-800 bg-slate-900/80 p-0.5"
          >
            {LANG_OPTIONS.map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLangSetting(code)}
                  aria-pressed={active}
                  className={`rounded-lg px-2 py-1 text-[10px] font-bold uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                    active
                      ? 'bg-lime-400 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? copy.themeToDark : copy.themeToLight}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-lime-400/50 hover:text-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            {mounted && isLight ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}