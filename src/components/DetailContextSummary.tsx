'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

type DetailKind = 'league' | 'team' | 'player' | 'coach' | 'match';

interface DetailContextSummaryProps {
  kind: DetailKind;
  title?: string;
  subtitle?: string;
}

const COPY: Record<DetailKind, { tr: string; en: string; ru: string }> = {
  league: {
    tr: 'Bu lig sayfasinda puan durumu, fikstur ve takim performans verileri guncel olarak derlenir.',
    en: 'This league page compiles current standings, fixtures, and team performance data.',
    ru: 'На этой странице лиги собраны актуальные таблицы, расписание и показатели команд.',
  },
  team: {
    tr: 'Bu takim sayfasinda guncel kadro, fikstur akisi ve mac sonuclari tek ekranda sunulur.',
    en: 'This team page presents the current squad, fixture schedule, and match results in one view.',
    ru: 'На странице команды собраны текущий состав, расписание и результаты матчей.',
  },
  player: {
    tr: 'Bu oyuncu sayfasinda profil bilgileri, kulup baglantisi ve performans kayitlari listelenir.',
    en: 'This player page lists profile details, club affiliation, and performance records.',
    ru: 'На странице игрока отображаются данные профиля, клуб и показатели выступлений.',
  },
  coach: {
    tr: 'Bu teknik adam sayfasinda gorev gecmisi, takim baglantilari ve guncel bilgiler yer alir.',
    en: 'This coach page provides career history, club assignments, and current profile details.',
    ru: 'На странице тренера представлены история работы, клубы и актуальные данные.',
  },
  match: {
    tr: 'Bu mac sayfasinda karsilasma durumu, skor akisi ve temel mac bilgileri takip edilir.',
    en: 'This match page tracks fixture status, score updates, and key match details.',
    ru: 'На странице матча отслеживаются статус встречи, счет и основные данные игры.',
  },
};

export function DetailContextSummary({ kind, title, subtitle }: DetailContextSummaryProps) {
  const { lang } = useLanguage();
  const baseText = COPY[kind][lang] || COPY[kind].tr;
  const heading = title ? `${title}${subtitle ? ` — ${subtitle}` : ''}` : undefined;

  return (
    <section className="mb-4 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-xs sm:text-sm text-slate-300">
      {heading && <p className="font-medium text-slate-100 mb-1">{heading}</p>}
      <p className="text-slate-300 leading-relaxed">{baseText}</p>
    </section>
  );
}