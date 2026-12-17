'use client';

import React from 'react';
import { BarChart3 } from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';

export interface MatchStatInput {
  type: string;
  home: string | number | null;
  away: string | number | null;
}

const TITLE_MAP: Record<LangCode, string> = {
  tr: 'Ma\u00E7 \u0130statistikleri',
  en: 'Match Statistics',
  ru: '\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043C\u0430\u0442\u0447\u0430',
};

const LABEL_MAP: Record<string, Record<LangCode, string>> = {
  'Ball Possession': {
    tr: 'Topa Sahip Olma',
    en: 'Ball Possession',
    ru: '\u0412\u043B\u0430\u0434\u0435\u043D\u0438\u0435 \u043C\u044F\u0447\u043E\u043C',
  },
  'Total Shots': {
    tr: 'Toplam \u015Eut',
    en: 'Total Shots',
    ru: '\u0412\u0441\u0435\u0433\u043E \u0443\u0434\u0430\u0440\u043E\u0432',
  },
  'Shots on Goal': {
    tr: '\u0130sabetli \u015Eut',
    en: 'Shots on Target',
    ru: '\u0423\u0434\u0430\u0440\u044B \u0432 \u0441\u0442\u0432\u043E\u0440',
  },
  'Shots off Goal': {
    tr: '\u0130sabetsiz \u015Eut',
    en: 'Shots off Target',
    ru: '\u0423\u0434\u0430\u0440\u044B \u043C\u0438\u043C\u043E',
  },
  'Blocked Shots': {
    tr: 'Engellenen \u015Eut',
    en: 'Blocked Shots',
    ru: '\u0417\u0430\u0431\u043B\u043E\u043A. \u0443\u0434\u0430\u0440\u044B',
  },
  'Corner Kicks': {
    tr: 'Korner',
    en: 'Corner Kicks',
    ru: '\u0423\u0433\u043B\u043E\u0432\u044B\u0435',
  },
  Offsides: {
    tr: 'Ofsayt',
    en: 'Offsides',
    ru: '\u041E\u0444\u0441\u0430\u0439\u0434\u044B',
  },
  Fouls: {
    tr: 'Faul',
    en: 'Fouls',
    ru: '\u0424\u043E\u043B\u044B',
  },
  'Yellow Cards': {
    tr: 'Sar\u0131 Kart',
    en: 'Yellow Cards',
    ru: '\u0416\u0451\u043B\u0442\u044B\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438',
  },
  'Red Cards': {
    tr: 'K\u0131rm\u0131z\u0131 Kart',
    en: 'Red Cards',
    ru: '\u041A\u0440\u0430\u0441\u043D\u044B\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438',
  },
  'Goalkeeper Saves': {
    tr: 'Kaleci Kurtar\u0131\u015F\u0131',
    en: 'Goalkeeper Saves',
    ru: '\u0421\u0435\u0439\u0432\u044B \u0432\u0440\u0430\u0442\u0430\u0440\u044F',
  },
  'Total passes': {
    tr: 'Toplam Pas',
    en: 'Total Passes',
    ru: '\u0412\u0441\u0435\u0433\u043E \u043F\u0435\u0440\u0435\u0434\u0430\u0447',
  },
  'Passes accurate': {
    tr: '\u0130sabetli Pas',
    en: 'Accurate Passes',
    ru: '\u0422\u043E\u0447\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438',
  },
  'Passes %': {
    tr: 'Pas \u0130sabeti %',
    en: 'Pass Accuracy %',
    ru: '\u0422\u043E\u0447\u043D\u043E\u0441\u0442\u044C \u043F\u0430\u0441\u0430 %',
  },
  expected_goals: {
    tr: 'Gol Beklentisi (xG)',
    en: 'Expected Goals (xG)',
    ru: '\u041E\u0436\u0438\u0434\u0430\u0435\u043C\u044B\u0435 \u0433\u043E\u043B\u044B (xG)',
  },
};

function parseStatNumber(raw: string | number | null): number {
  if (typeof raw === 'number' && Number.isFinite(raw)) return Math.max(0, raw);
  if (typeof raw === 'string') {
    const cleaned = raw.replace('%', '').trim();
    const parsed = Number.parseFloat(cleaned);
    if (Number.isFinite(parsed)) return Math.max(0, parsed);
  }
  return 0;
}

export function MatchStatsCard({
  statistics,
  homeName,
  awayName,
}: {
  statistics: MatchStatInput[];
  homeName?: string;
  awayName?: string;
}) {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';

  if (!statistics.length) return null;

  return (
    <section className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
          <BarChart3 className="h-4 w-4 text-lime-400" />
          {TITLE_MAP[activeLang]}
        </h3>
        {(homeName || awayName) && (
          <div className="flex items-center gap-3 text-[10px] font-semibold text-slate-400 max-w-[55%]">
            <span className="inline-flex items-center gap-1 truncate">
              <span className="h-2 w-2 rounded-full bg-lime-400 shrink-0" />
              <span className="truncate">{homeName || 'EV'}</span>
            </span>
            <span className="inline-flex items-center gap-1 truncate">
              <span className="h-2 w-2 rounded-full bg-sky-400 shrink-0" />
              <span className="truncate">{awayName || 'DEP'}</span>
            </span>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {statistics.map((stat, idx) => {
          const homeVal = parseStatNumber(stat.home);
          const awayVal = parseStatNumber(stat.away);
          const total = homeVal + awayVal;
          const homePct = total > 0 ? Math.round((homeVal / total) * 100) : 50;
          const awayPct = total > 0 ? 100 - homePct : 50;
          const homeLeads = homeVal > awayVal;
          const awayLeads = awayVal > homeVal;
          const label = LABEL_MAP[stat.type]?.[activeLang] || stat.type;

          return (
            <div key={`${stat.type}-${idx}`} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs tabular-nums-strict">
                <span
                  className={`w-12 text-left font-bold ${
                    homeLeads ? 'text-lime-400' : 'text-slate-300'
                  }`}
                >
                  {stat.home ?? 0}
                </span>
                <span className="flex-1 text-center text-[11px] font-medium text-slate-400 truncate">
                  {label}
                </span>
                <span
                  className={`w-12 text-right font-bold ${
                    awayLeads ? 'text-sky-400' : 'text-slate-300'
                  }`}
                >
                  {stat.away ?? 0}
                </span>
              </div>
              <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80 gap-0.5">
                <div
                  className={`h-full rounded-l-full transition-all duration-300 ${
                    homeLeads ? 'bg-lime-400' : 'bg-lime-400/45'
                  }`}
                  style={{ width: `${homePct}%` }}
                />
                <div
                  className={`h-full rounded-r-full transition-all duration-300 ${
                    awayLeads ? 'bg-sky-400' : 'bg-sky-400/45'
                  }`}
                  style={{ width: `${awayPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}