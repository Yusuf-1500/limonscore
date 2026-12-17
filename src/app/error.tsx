'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';
import { SiteFooter } from '@/components/SiteFooter';

interface ErrorCopy {
  title: string;
  desc: string;
  retry: string;
  home: string;
}

const ERROR_COPY: Record<LangCode, ErrorCopy> = {
  tr: {
    title: 'Beklenmeyen bir hata oluştu',
    desc: 'Sayfa yüklenirken geçici bir bağlantı veya veri sorunu yaşandı. Tekrar deneyebilir veya ana sayfaya dönebilirsiniz.',
    retry: 'Tekrar Dene',
    home: 'Ana Sayfa',
  },
  en: {
    title: 'Something went wrong',
    desc: 'A temporary connection or data issue occurred while loading this page. Try again or return to the home page.',
    retry: 'Try Again',
    home: 'Home',
  },
  ru: {
    title: 'Произошла непредвиденная ошибка',
    desc: 'При загрузке страницы возникла временная проблема с подключением или данными. Попробуйте снова или вернитесь на главную.',
    retry: 'Повторить',
    home: 'Главная',
  },
};

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { lang } = useLanguage();
  const copy = ERROR_COPY[lang] || ERROR_COPY.tr;

  useEffect(() => {
    console.error('LimonScore route error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-slate-800/80 bg-slate-900/80 p-8 text-center space-y-5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/15 text-amber-400">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-white">{copy.title}</h1>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{copy.desc}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-xl bg-lime-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-lime-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {copy.retry}
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-lime-400/50 transition-colors"
            >
              <Home className="h-3.5 w-3.5" />
              {copy.home}
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}