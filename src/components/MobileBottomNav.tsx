'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, Search, Info, Mail } from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';

interface MobileNavCopy {
  scores: string;
  guides: string;
  search: string;
  about: string;
  contact: string;
  ariaLabel: string;
}

const COPY: Record<LangCode, MobileNavCopy> = {
  tr: {
    scores: 'Skorlar',
    guides: 'Rehber',
    search: 'Ara',
    about: 'Hakkında',
    contact: 'İletişim',
    ariaLabel: 'Mobil alt menü',
  },
  en: {
    scores: 'Scores',
    guides: 'Guides',
    search: 'Search',
    about: 'About',
    contact: 'Contact',
    ariaLabel: 'Mobile bottom navigation',
  },
  ru: {
    scores: 'Счета',
    guides: 'Статьи',
    search: 'Поиск',
    about: 'О нас',
    contact: 'Контакт',
    ariaLabel: 'Мобильная нижняя навигация',
  },
};

export function MobileBottomNav() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const copy = COPY[lang] || COPY.tr;

  // Ana sayfa (/) Faz 11'e kadar kendi navigasyonunu kullaniyor
  if (pathname === '/') return null;

  const openSearch = () => {
    window.dispatchEvent(new CustomEvent('limonscore:open-search'));
  };

  const baseItem =
    'flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400';

  return (
    <nav
      aria-label={copy.ariaLabel}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-800/80 bg-slate-950/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="mx-auto flex h-16 max-w-lg items-stretch">
        <Link href="/" className={`${baseItem} text-slate-400 hover:text-lime-400`}>
          <Home className="h-5 w-5" />
          <span>{copy.scores}</span>
        </Link>
        <Link
          href="/rehber"
          aria-current={pathname.startsWith('/rehber') ? 'page' : undefined}
          className={`${baseItem} ${
            pathname.startsWith('/rehber') ? 'text-lime-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          <BookOpen className="h-5 w-5" />
          <span>{copy.guides}</span>
        </Link>
        <button
          type="button"
          onClick={openSearch}
          className={`${baseItem} text-lime-400 hover:text-lime-300`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-lime-400/30 bg-lime-400/15">
            <Search className="h-4 w-4" />
          </span>
          <span className="sr-only">{copy.search}</span>
        </button>
        <Link
          href="/about"
          aria-current={pathname === '/about' ? 'page' : undefined}
          className={`${baseItem} ${
            pathname === '/about' ? 'text-lime-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Info className="h-5 w-5" />
          <span>{copy.about}</span>
        </Link>
        <Link
          href="/contact"
          aria-current={pathname === '/contact' ? 'page' : undefined}
          className={`${baseItem} ${
            pathname === '/contact' ? 'text-lime-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Mail className="h-5 w-5" />
          <span>{copy.contact}</span>
        </Link>
      </div>
    </nav>
  );
}