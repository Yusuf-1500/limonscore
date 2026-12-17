'use client';

import React from 'react';
import Link from 'next/link';
import { Star, ExternalLink } from 'lucide-react';
import type { MatchItem } from '@/types/football';
import { useLanguage } from '@/context/LanguageContext';
import { EntityLogo } from '@/components/ui/EntityLogo';
import { StatusPill } from '@/components/ui/StatusPill';
import { isFinishedStatus, isLiveStatus } from '@/lib/formatters';
import type { ViewDensity } from './types';

interface MatchRowProps {
  match: MatchItem;
  isFavorite: boolean;
  isSelected?: boolean;
  density?: ViewDensity;
  onSelect: (match: MatchItem) => void;
  onToggleFavorite: (matchId: string) => void;
}

export function MatchRow({
  match,
  isFavorite,
  isSelected = false,
  density = 'comfortable',
  onSelect,
  onToggleFavorite,
}: MatchRowProps) {
  const { lang } = useLanguage();

  const live = isLiveStatus(match.status);
  const finished = isFinishedStatus(match.status);
  const hasScore = typeof match.home_score === 'number' && typeof match.away_score === 'number';
  const showHalftime =
    density === 'comfortable' &&
    finished &&
    typeof match.ht_home === 'number' &&
    typeof match.ht_away === 'number';

  const homeName = match.home_team?.name || '-';
  const awayName = match.away_team?.name || '-';
  const homeWon = finished && hasScore && (match.home_score ?? 0) > (match.away_score ?? 0);
  const awayWon = finished && hasScore && (match.away_score ?? 0) > (match.home_score ?? 0);

  const favLabel = isFavorite
    ? lang === 'ru'
      ? 'Убрать из избранного'
      : lang === 'en'
        ? 'Remove from favorites'
        : 'Favorilerden çıkar'
    : lang === 'ru'
      ? 'Добавить в избранное'
      : lang === 'en'
        ? 'Add to favorites'
        : 'Favorilere ekle';

  const detailLabel =
    lang === 'ru'
      ? `${homeName} - ${awayName}: страница матча`
      : lang === 'en'
        ? `${homeName} vs ${awayName}: open match page`
        : `${homeName} - ${awayName}: maç sayfasını aç`;

  const accentBorder = isSelected
    ? 'border-l-2 border-l-lime-400 bg-lime-400/10'
    : live
      ? 'border-l-2 border-l-rose-500 hover:bg-slate-800/50'
      : 'border-l-2 border-l-transparent hover:bg-slate-800/50';

  const paddingClass = density === 'compact' ? 'px-3 py-2' : 'px-3.5 py-2.5 sm:px-4 sm:py-3';

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(match)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(match);
        }
      }}
      className={`group flex items-center gap-2.5 sm:gap-3 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime-400 ${paddingClass} ${accentBorder}`}
    >
      <div className="w-12 sm:w-16 shrink-0 flex flex-col items-start gap-0.5">
        <StatusPill
          status={match.status}
          minute={match.minute}
          kickoffTime={match.kickoff_time}
          langOverride={lang}
        />
        {showHalftime && (
          <span className="pl-1 text-[10px] text-slate-500 tabular-nums-strict">
            {lang === 'en' ? 'HT' : lang === 'ru' ? '1Т' : 'İY'} {match.ht_home}-{match.ht_away}
          </span>
        )}
      </div>

      {/* Mobil (375px-639px): Iki satirli tasmayan takim + skor yerlesimi */}
      <div className="flex-1 min-w-0 sm:hidden space-y-1">
        <div className="flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <EntityLogo src={match.home_team?.logo_url} alt={homeName} size="sm" />
            <span
              className={`truncate text-xs ${
                homeWon ? 'font-bold text-white' : 'font-medium text-slate-200'
              }`}
            >
              {homeName}
            </span>
          </div>
          <span
            className={`shrink-0 text-xs font-bold tabular-nums-strict ${
              live ? 'text-rose-400' : homeWon ? 'text-lime-400' : 'text-slate-200'
            }`}
          >
            {hasScore ? match.home_score : '-'}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <EntityLogo src={match.away_team?.logo_url} alt={awayName} size="sm" />
            <span
              className={`truncate text-xs ${
                awayWon ? 'font-bold text-white' : 'font-medium text-slate-200'
              }`}
            >
              {awayName}
            </span>
          </div>
          <span
            className={`shrink-0 text-xs font-bold tabular-nums-strict ${
              live ? 'text-rose-400' : awayWon ? 'text-lime-400' : 'text-slate-200'
            }`}
          >
            {hasScore ? match.away_score : '-'}
          </span>
        </div>
      </div>

      {/* Masaustu (640px+): Klasik 3 sutunlu dengeli skor gorunumu */}
      <div className="hidden sm:grid flex-1 min-w-0 grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="flex items-center justify-end gap-2 min-w-0">
          <span
            className={`truncate text-xs md:text-sm text-right ${
              homeWon ? 'font-bold text-white' : 'font-medium text-slate-200'
            }`}
          >
            {homeName}
          </span>
          <EntityLogo src={match.home_team?.logo_url} alt={homeName} size="sm" />
        </div>

        <span
          className={`min-w-[58px] rounded-lg border px-2 py-1 text-center text-xs md:text-sm font-bold tabular-nums-strict ${
            live
              ? 'border-rose-500/40 bg-rose-500/15 text-rose-400'
              : hasScore
                ? 'border-slate-700/80 bg-slate-950 text-white'
                : 'border-slate-800 bg-slate-950/60 text-slate-400'
          }`}
        >
          {hasScore ? `${match.home_score} - ${match.away_score}` : match.kickoff_time || 'v'}
        </span>

        <div className="flex items-center justify-start gap-2 min-w-0">
          <EntityLogo src={match.away_team?.logo_url} alt={awayName} size="sm" />
          <span
            className={`truncate text-xs md:text-sm ${
              awayWon ? 'font-bold text-white' : 'font-medium text-slate-200'
            }`}
          >
            {awayName}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(String(match.id));
          }}
          aria-label={favLabel}
          aria-pressed={isFavorite}
          className={`inline-flex h-7 w-7 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 ${
            isFavorite
              ? 'text-amber-400 hover:bg-amber-500/15'
              : 'text-slate-500 hover:bg-slate-800 hover:text-amber-400'
          }`}
        >
          <Star className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        <Link
          href={`/mac/${match.id}`}
          onClick={(e) => e.stopPropagation()}
          aria-label={detailLabel}
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-800 hover:text-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
        >
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}