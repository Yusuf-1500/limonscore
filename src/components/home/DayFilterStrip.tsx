'use client';

import React from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface DayFilterStripProps {
  dayOffset: number;
  onChangeDay: (offset: number) => void;
  selectedDateLabel?: string;
  matchCount?: number;
  className?: string;
}

export function DayFilterStrip({
  dayOffset,
  onChangeDay,
  selectedDateLabel,
  matchCount,
  className = '',
}: DayFilterStripProps) {
  const { t, lang } = useLanguage();

  const items: Array<{ offset: number; label: string }> = [
    { offset: -1, label: t('day_yesterday') },
    { offset: 0, label: t('day_today') },
    { offset: 1, label: t('day_tomorrow') },
  ];

  const ariaGroup =
    lang === 'ru'
      ? '\u0412\u044B\u0431\u043E\u0440 \u0434\u043D\u044F'
      : lang === 'en'
        ? 'Select match day'
        : 'Ma\u00E7 g\u00FCn\u00FC se\u00E7imi';
  const matchUnit =
    lang === 'ru' ? '\u043C\u0430\u0442\u0447.' : lang === 'en' ? 'matches' : 'ma\u00E7';
  const prevLabel =
    lang === 'ru'
      ? '\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0434\u0435\u043D\u044C'
      : lang === 'en'
        ? 'Previous day'
        : '\u00D6nceki g\u00FCn';
  const nextLabel =
    lang === 'ru'
      ? '\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0434\u0435\u043D\u044C'
      : lang === 'en'
        ? 'Next day'
        : 'Sonraki g\u00FCn';

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-slate-800/80 bg-slate-900/80 p-2 ${className}`}
    >
      <div
        role="tablist"
        aria-label={ariaGroup}
        className="flex flex-1 sm:flex-none items-center gap-1"
      >
        {items.map((item) => {
          const isActive = dayOffset === item.offset;
          return (
            <button
              key={item.offset}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChangeDay(item.offset)}
              className={`flex-1 sm:flex-none rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                isActive
                  ? 'bg-lime-400 text-slate-950 font-bold'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-1.5 text-xs text-slate-400 tabular-nums-strict">
        <div className="inline-flex items-center rounded-xl border border-slate-800 bg-slate-950/90 p-0.5">
          <button
            type="button"
            onClick={() => onChangeDay(dayOffset - 1)}
            aria-label={prevLabel}
            className="inline-flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          {selectedDateLabel && (
            <button
              type="button"
              onClick={() => onChangeDay(0)}
              className="inline-flex items-center gap-1.5 px-2 text-[11px] font-medium text-slate-200 hover:text-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-lg"
            >
              <Calendar className="h-3 w-3 text-lime-400 shrink-0" />
              <span>{selectedDateLabel}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onChangeDay(dayOffset + 1)}
            aria-label={nextLabel}
            className="inline-flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {typeof matchCount === 'number' && (
          <span className="rounded-full border border-slate-700/80 bg-slate-950 px-2 py-0.5 text-[11px] font-semibold text-slate-300">
            {matchCount} {matchUnit}
          </span>
        )}
      </div>
    </div>
  );
}