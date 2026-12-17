'use client';

import React from 'react';
import {
  Search,
  LayoutList,
  AlignJustify,
  ChevronsUpDown,
} from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';
import type { StatusCounts, StatusFilter, ViewDensity } from './types';

interface StatusFilterBarProps {
  activeFilter: StatusFilter;
  onChangeFilter: (next: StatusFilter) => void;
  counts: StatusCounts;
  density: ViewDensity;
  onToggleDensity: () => void;
  allCollapsed: boolean;
  onToggleAllGroups: () => void;
  className?: string;
}

const UI_COPY: Record<
  LangCode,
  {
    searchShort: string;
    searchAria: string;
    densityCompact: string;
    densityComfortable: string;
    expandAll: string;
    collapseAll: string;
    filterAria: string;
  }
> = {
  tr: {
    searchShort: 'Ara',
    searchAria: 'Hızlı arama aç (Ctrl+K)',
    densityCompact: 'Kompakt görünüme geç',
    densityComfortable: 'Rahat görünüme geç',
    expandAll: 'Tüm ligleri aç',
    collapseAll: 'Tüm ligleri daralt',
    filterAria: 'Maç durumu filtresi',
  },
  en: {
    searchShort: 'Search',
    searchAria: 'Open quick search (Ctrl+K)',
    densityCompact: 'Switch to compact view',
    densityComfortable: 'Switch to comfortable view',
    expandAll: 'Expand all leagues',
    collapseAll: 'Collapse all leagues',
    filterAria: 'Match status filter',
  },
  ru: {
    searchShort: 'Поиск',
    searchAria: 'Открыть быстрый поиск (Ctrl+K)',
    densityCompact: 'Компактный вид',
    densityComfortable: 'Обычный вид',
    expandAll: 'Развернуть все лиги',
    collapseAll: 'Свернуть все лиги',
    filterAria: 'Фильтр матчей по статусу',
  },
};

export function StatusFilterBar({
  activeFilter,
  onChangeFilter,
  counts,
  density,
  onToggleDensity,
  allCollapsed,
  onToggleAllGroups,
  className = '',
}: StatusFilterBarProps) {
  const { lang, t } = useLanguage();
  const copy = UI_COPY[lang] || UI_COPY.tr;

  const chips: Array<{ id: StatusFilter; label: string; count: number; isLive?: boolean }> = [
    { id: 'ALL', label: t('filter_all'), count: counts.all },
    { id: 'LIVE', label: t('filter_live'), count: counts.live, isLive: true },
    { id: 'FAV', label: t('my_favorites'), count: counts.fav },
    { id: 'FT', label: t('filter_ft'), count: counts.ft },
    { id: 'NS', label: t('filter_ns'), count: counts.ns },
  ];

  const openQuickSearch = () => {
    window.dispatchEvent(new CustomEvent('limonscore:open-search'));
  };

  return (
    <div className={`flex flex-wrap items-center justify-between gap-2 ${className}`}>
      <div
        role="tablist"
        aria-label={copy.filterAria}
        className="flex flex-1 min-w-0 items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5"
      >
        {chips.map((chip) => {
          const active = activeFilter === chip.id;
          const activeStyle = chip.isLive
            ? 'border-rose-500/50 bg-rose-500/15 text-rose-400'
            : 'border-lime-400/50 bg-lime-400 text-slate-950';
          const idleStyle = chip.isLive && chip.count > 0
            ? 'border-rose-500/30 bg-slate-900/80 text-rose-400 hover:bg-rose-500/10'
            : 'border-slate-800/80 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white';

          return (
            <button
              key={chip.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeFilter(chip.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
                active ? activeStyle : idleStyle
              }`}
            >
              {chip.isLive && chip.count > 0 && (
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-500" />
                </span>
              )}
              <span>{chip.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums-strict ${
                  active
                    ? chip.isLive
                      ? 'bg-rose-500/20 text-rose-400'
                      : 'bg-slate-950/20 text-slate-950'
                    : 'bg-slate-800/80 text-slate-400'
                }`}
              >
                {chip.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={openQuickSearch}
          aria-label={copy.searchAria}
          className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-slate-800/80 bg-slate-900/80 px-2.5 text-xs font-medium text-slate-300 hover:border-lime-400/50 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
        >
          <Search className="h-3.5 w-3.5 text-lime-400" />
          <span className="hidden sm:inline">{copy.searchShort}</span>
        </button>

        <button
          type="button"
          onClick={onToggleDensity}
          aria-label={density === 'comfortable' ? copy.densityCompact : copy.densityComfortable}
          title={density === 'comfortable' ? copy.densityCompact : copy.densityComfortable}
          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-800/80 bg-slate-900/80 text-slate-300 hover:border-lime-400/50 hover:text-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
        >
          {density === 'comfortable' ? (
            <AlignJustify className="h-3.5 w-3.5" />
          ) : (
            <LayoutList className="h-3.5 w-3.5" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleAllGroups}
          aria-label={allCollapsed ? copy.expandAll : copy.collapseAll}
          title={allCollapsed ? copy.expandAll : copy.collapseAll}
          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-800/80 bg-slate-900/80 text-slate-300 hover:border-lime-400/50 hover:text-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
        >
          <ChevronsUpDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}