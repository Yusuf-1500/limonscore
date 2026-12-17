'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage, type LangCode } from '@/context/LanguageContext';
import { EntityLogo } from '@/components/ui/EntityLogo';
import { FormBadges } from '@/components/ui/FormBadges';
import { formatGoalDiff } from '@/lib/formatters';

export interface LeagueStandingViewRow {
  rank: number;
  teamId: string;
  teamName: string;
  teamLogo: string | null;
  played: number;
  win: number;
  draw: number;
  lose: number;
  goalsFor: number;
  goalsAgainst: number;
  goalsDiff: number;
  points: number;
  form?: string | null;
}

interface TableCopy {
  team: string;
  played: string;
  win: string;
  draw: string;
  lose: string;
  goals: string;
  diff: string;
  points: string;
  form: string;
  zoneTop: string;
  zoneEurope: string;
  zoneRel: string;
}

const COPY: Record<LangCode, TableCopy> = {
  tr: {
    team: 'Tak\u0131m',
    played: 'O',
    win: 'G',
    draw: 'B',
    lose: 'M',
    goals: 'A:Y',
    diff: 'AV',
    points: 'P',
    form: 'Form',
    zoneTop: '\u015Eampiyonluk / \u00DCst s\u0131ra',
    zoneEurope: 'Avrupa / Play-off',
    zoneRel: 'D\u00FC\u015Fme hatt\u0131',
  },
  en: {
    team: 'Team',
    played: 'MP',
    win: 'W',
    draw: 'D',
    lose: 'L',
    goals: 'GF:GA',
    diff: 'GD',
    points: 'Pts',
    form: 'Form',
    zoneTop: 'Title / Top Tier',
    zoneEurope: 'Europe / Play-off',
    zoneRel: 'Relegation Zone',
  },
  ru: {
    team: '\u041A\u043E\u043C\u0430\u043D\u0434\u0430',
    played: '\u0418',
    win: '\u0412',
    draw: '\u041D',
    lose: '\u041F',
    goals: '\u0417:\u041F',
    diff: '\u0420\u041C',
    points: '\u041E',
    form: '\u0424\u043E\u0440\u043C\u0430',
    zoneTop: '\u041B\u0438\u0434\u0435\u0440\u044B',
    zoneEurope: '\u0415\u0432\u0440\u043E\u043A\u0443\u0431\u043A\u0438 / \u041F\u043B\u0435\u0439-\u043E\u0444\u0444',
    zoneRel: '\u0417\u043E\u043D\u0430 \u0432\u044B\u043B\u0435\u0442\u0430',
  },
};

function getZoneBorderClass(rank: number, total: number): string {
  if (total >= 6 && rank <= 2) return 'border-l-2 border-l-emerald-400';
  if (total >= 8 && (rank === 3 || rank === 4)) return 'border-l-2 border-l-sky-400';
  if (total >= 12 && rank > total - 3) return 'border-l-2 border-l-rose-500';
  return 'border-l-2 border-l-transparent';
}

export function LeagueStandingsTable({ rows, showZones = true }: { rows: LeagueStandingViewRow[]; showZones?: boolean }) {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';
  const copy = COPY[activeLang];
  const hasAnyForm = rows.some((r) => Boolean(r.form && r.form.length > 0));
  const showLegend = showZones && rows.length >= 6;

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto no-scrollbar">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-950/90 text-slate-400 border-b border-slate-800">
            <tr>
              <th className="py-3 pl-3 pr-2 w-10">#</th>
              <th className="py-3 px-2.5 min-w-[150px]">{copy.team}</th>
              <th className="py-3 px-2 text-center">{copy.played}</th>
              <th className="py-3 px-2 text-center hidden sm:table-cell">{copy.win}</th>
              <th className="py-3 px-2 text-center hidden sm:table-cell">{copy.draw}</th>
              <th className="py-3 px-2 text-center hidden sm:table-cell">{copy.lose}</th>
              <th className="py-3 px-2 text-center hidden md:table-cell">{copy.goals}</th>
              <th className="py-3 px-2 text-center">{copy.diff}</th>
              <th className="py-3 px-2.5 text-center font-bold text-white">{copy.points}</th>
              {hasAnyForm && (
                <th className="py-3 pl-2 pr-3 text-right hidden lg:table-cell">{copy.form}</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 tabular-nums-strict">
            {rows.map((row) => (
              <tr
                key={row.teamId}
                className={`hover:bg-slate-800/40 transition-colors ${showZones ? getZoneBorderClass(row.rank, rows.length) : 'border-l-2 border-l-transparent'}`}
              >
                <td className="py-2.5 pl-3 pr-2 font-bold text-slate-400">{row.rank}</td>
                <td className="py-2.5 px-2.5">
                  <Link
                    href={`/takim/t-${row.teamId}`}
                    className="flex items-center gap-2.5 min-w-0 hover:text-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-md"
                  >
                    <EntityLogo src={row.teamLogo} alt={row.teamName} size="sm" />
                    <span className="truncate font-semibold text-white">{row.teamName}</span>
                  </Link>
                </td>
                <td className="py-2.5 px-2 text-center text-slate-300">{row.played}</td>
                <td className="py-2.5 px-2 text-center text-slate-300 hidden sm:table-cell">
                  {row.win}
                </td>
                <td className="py-2.5 px-2 text-center text-slate-300 hidden sm:table-cell">
                  {row.draw}
                </td>
                <td className="py-2.5 px-2 text-center text-slate-300 hidden sm:table-cell">
                  {row.lose}
                </td>
                <td className="py-2.5 px-2 text-center text-slate-400 hidden md:table-cell whitespace-nowrap">
                  {row.goalsFor}:{row.goalsAgainst}
                </td>
                <td
                  className={`py-2.5 px-2 text-center font-medium ${
                    row.goalsDiff > 0
                      ? 'text-emerald-400'
                      : row.goalsDiff < 0
                        ? 'text-rose-400'
                        : 'text-slate-400'
                  }`}
                >
                  {formatGoalDiff(row.goalsDiff)}
                </td>
                <td className="py-2.5 px-2.5 text-center font-bold text-lime-400">{row.points}</td>
                {hasAnyForm && (
                  <td className="py-2.5 pl-2 pr-3 text-right hidden lg:table-cell">
                    <FormBadges form={row.form} />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showLegend && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-800/70 px-4 py-2.5 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-1 rounded-full bg-emerald-400" />
            {copy.zoneTop}
          </span>
          {rows.length >= 8 && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-1 rounded-full bg-sky-400" />
              {copy.zoneEurope}
            </span>
          )}
          {rows.length >= 12 && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-1 rounded-full bg-rose-500" />
              {copy.zoneRel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}