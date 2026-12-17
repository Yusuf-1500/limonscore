'use client';

import React from 'react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';

export type DetailKind = 'league' | 'team' | 'player' | 'coach' | 'match';

export interface DetailContextSummaryProps {
  kind: DetailKind;
  title?: string;
  subtitle?: string;
  localizedSubtitle?: Partial<Record<LangCode, string>>;
  summary?: string;
  localizedSummary?: Partial<Record<LangCode, string>>;
  facts?: string[];
  localizedFacts?: Partial<Record<LangCode, string[]>>;
}

const COPY: Record<DetailKind, Record<LangCode, string>> = {
  league: {
    tr: 'Bu lig sayfasında güncel puan durumu, takım sıralamaları, fikstür akışı ve sezon istatistikleri düzenli olarak derlenir.',
    en: 'This league page compiles current standings, team rankings, fixture schedules, and seasonal performance statistics.',
    ru: 'На этой странице лиги собраны актуальная турнирная таблица, расписание матчей и сезонная статистика команд.',
  },
  team: {
    tr: 'Bu takım sayfasında güncel kadro bilgileri, maç sonuçları, gelecek fikstür ve lig bağlamı tek ekranda sunulur.',
    en: 'This team page presents squad information, recent match results, upcoming fixtures, and league context in one view.',
    ru: 'На странице команды собраны данные о составе, результаты последних игр, расписание и турнирный контекст.',
  },
  player: {
    tr: 'Bu oyuncu sayfasında profil bilgileri, bağlı olduğu kulüp ve sezonluk performans kayıtları listelenir.',
    en: 'This player page lists profile details, club affiliation, and seasonal performance records.',
    ru: 'На странице игрока отображаются данные профиля, текущий клуб и сезонные показатели выступлений.',
  },
  coach: {
    tr: 'Bu teknik direktör sayfasında kariyer geçmişi, çalıştırdığı kulüpler ve temel profil bilgileri yer alır.',
    en: 'This coach page provides career history, club assignments, and key profile details.',
    ru: 'На странице тренера представлены история работы, клубы и основные данные профиля.',
  },
  match: {
    tr: 'Bu maç sayfasında karşılaşma durumu, skor akışı, temel saha bilgileri ve mevcut maç istatistikleri takip edilir.',
    en: 'This match page tracks fixture status, score updates, venue details, and available match statistics.',
    ru: 'На странице матча отслеживаются статус встречи, счет, данные о стадионе и доступная статистика.',
  },
};

export function DetailContextSummary({
  kind,
  title,
  subtitle,
  localizedSubtitle,
  summary,
  localizedSummary,
  facts,
  localizedFacts,
}: DetailContextSummaryProps) {
  const { lang } = useLanguage();
  const activeLang: LangCode = lang === 'en' || lang === 'ru' ? lang : 'tr';
  const resolvedSubtitle = localizedSubtitle?.[activeLang]?.trim() || subtitle;
  const bodyText =
    localizedSummary?.[activeLang]?.trim() ||
    summary?.trim() ||
    COPY[kind][activeLang] ||
    COPY[kind].tr;
  const heading = title ? `${title}${resolvedSubtitle ? ` \u2014 ${resolvedSubtitle}` : ''}` : undefined;
  const sourceFacts = localizedFacts?.[activeLang] ?? facts ?? [];
  const validFacts = sourceFacts.filter((item) => item && item.trim().length > 0);
  return (
    <section className="mb-4 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-xs sm:text-sm text-slate-300 space-y-2">
      {heading && <p className="font-semibold text-slate-100">{heading}</p>}
      <p className="text-slate-300 leading-relaxed">{bodyText}</p>
      {validFacts.length > 0 && (
        <ul className="flex flex-wrap gap-2 pt-1">
          {validFacts.map((fact) => (
            <li
              key={fact}
              className="rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-300"
            >
              {fact}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}