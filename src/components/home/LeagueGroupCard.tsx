'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight, Star } from 'lucide-react';
import type { League, MatchItem } from '@/types/football';
import { useLanguage } from '@/context/LanguageContext';
import { EntityLogo } from '@/components/ui/EntityLogo';
import { isLiveStatus, normalizeLeagueId } from '@/lib/formatters';
import { MatchRow } from './MatchRow';
import type { ViewDensity } from './types';

interface LeagueGroupCardProps {
  league: League;
  matches: MatchItem[];
  isPinned?: boolean;
  collapsed: boolean;
  onToggleCollapse: (leagueId: string) => void;
  selectedMatchId?: string | null;
  favoriteMatchIds: Set<string>;
  density?: ViewDensity;
  onSelectMatch: (match: MatchItem) => void;
  onToggleFavorite: (matchId: string) => void;
}

export function LeagueGroupCard({
  league,
  matches,
  isPinned = false,
  collapsed,
  onToggleCollapse,
  selectedMatchId = null,
  favoriteMatchIds,
  density = 'comfortable',
  onSelectMatch,
  onToggleFavorite,
}: LeagueGroupCardProps) {
  const { lang } = useLanguage();
  const liveCount = matches.filter((m) => isLiveStatus(m.status)).length;
  const leagueHref = `/lig/${normalizeLeagueId(league.id)}`;

  const openLeagueText =
    lang === 'ru' ? 'Таблица' : lang === 'en' ? 'Table' : 'Tablo';

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/80">
      <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5 sm:px-4">
        <button
          type="button"
          onClick={() => onToggleCollapse(String(league.id))}
          aria-expanded={!collapsed}
          className="flex flex-1 min-w-0 items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-lg"
        >
          <span className="text-slate-400 shrink-0">
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </span>
          <EntityLogo src={league.logo_url} alt={league.name} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="truncate text-xs sm:text-sm font-bold text-white">
                {league.name}
              </span>
              {isPinned && (
                <Star className="h-3 w-3 shrink-0 fill-amber-400 text-amber-400" />
              )}
            </div>
            <span className="block truncate text-[11px] text-slate-400">
              {league.country || 'World'}
            </span>
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-2">
          {liveCount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/40 bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold text-rose-400 tabular-nums-strict">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              {liveCount}
            </span>
          )}
          <span className="rounded-full border border-slate-800 bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-slate-400 tabular-nums-strict">
            {matches.length}
          </span>
          <Link
            href={leagueHref}
            className="hidden sm:inline-flex items-center rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:border-lime-400/50 hover:text-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            {openLeagueText}
          </Link>
        </div>
      </div>

      {!collapsed && (
        <div className="divide-y divide-slate-800/60">
          {matches.map((match) => (
            <MatchRow
              key={match.id}
              match={match}
              isFavorite={favoriteMatchIds.has(String(match.id))}
              isSelected={selectedMatchId === String(match.id)}
              density={density}
              onSelect={onSelectMatch}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}