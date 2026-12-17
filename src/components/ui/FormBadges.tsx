'use client';

import React from 'react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';

type FormResult = 'W' | 'D' | 'L';

const RESULT_CLASS: Record<FormResult, string> = {
  W: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/35',
  D: 'bg-slate-700/40 text-slate-300 border-slate-600/50',
  L: 'bg-rose-500/20 text-rose-400 border-rose-500/35',
};

const RESULT_LABEL: Record<LangCode, Record<FormResult, string>> = {
  tr: { W: 'G', D: 'B', L: 'M' },
  en: { W: 'W', D: 'D', L: 'L' },
  ru: { W: '\u0412', D: '\u041D', L: '\u041F' },
};

const RESULT_TITLE: Record<LangCode, Record<FormResult, string>> = {
  tr: { W: 'Galibiyet', D: 'Beraberlik', L: 'Ma\u011Flubiyet' },
  en: { W: 'Win', D: 'Draw', L: 'Loss' },
  ru: { W: '\u041F\u043E\u0431\u0435\u0434\u0430', D: '\u041D\u0438\u0447\u044C\u044F', L: '\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435' },
};

export function FormBadges({ form, className = '' }: { form?: string | null; className?: string }) {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';

  const items = (form || '')
    .toUpperCase()
    .split('')
    .filter((ch): ch is FormResult => ch === 'W' || ch === 'D' || ch === 'L')
    .slice(-5);

  if (items.length === 0) {
    return <span className={`text-[11px] text-slate-500 ${className}`}>-</span>;
  }

  return (
    <div className={`inline-flex items-center gap-1 ${className}`}>
      {items.map((res, idx) => (
        <span
          key={`${res}-${idx}`}
          title={RESULT_TITLE[activeLang][res]}
          aria-label={RESULT_TITLE[activeLang][res]}
          className={`inline-flex h-5 w-5 items-center justify-center rounded border text-[10px] font-bold leading-none select-none ${RESULT_CLASS[res]}`}
        >
          {RESULT_LABEL[activeLang][res]}
        </span>
      ))}
    </div>
  );
}