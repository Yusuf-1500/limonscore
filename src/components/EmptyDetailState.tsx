'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export type EmptyKind = 'league' | 'team' | 'player' | 'coach' | 'match';

const COPY = {
  tr: {
    back: '← Ana Sayfaya Dön',
    leagueTitle: 'Lig veya Sezon Verisi Bulunamadı',
    leagueDesc: 'Bu lig veya sezon için güncel puan durumu verisi henüz paylaşılmadı. Ana sayfadaki fikstür üzerinden diğer ligleri ve güncel karşılaşmaları inceleyebilirsiniz.',
    teamTitle: 'Takım Bilgisi Bulunamadı',
    teamDesc: 'Aradığınız takım kaydına şu an ulaşılamıyor. Ana sayfa ve lig tabloları üzerinden aktif takımlara ve fikstürlere göz atabilirsiniz.',
    playerTitle: 'Oyuncu Profili Bulunamadı',
    playerDesc: 'Aradığınız oyuncu profili bulunamadı veya veri sağlayıcısında henüz kayıtlı değil. Ana sayfa ve takım sayfalarından aktif kadrolara ulaşabilirsiniz.',
    coachTitle: 'Teknik Direktör Kaydı Bulunamadı',
    coachDesc: 'Bu teknik direktör veya antrenör kaydı bulunamadı. Takım sayfaları ve lig puan durumları üzerinden güncel kadroları inceleyebilirsiniz.',
    matchTitle: 'Karşılaşma Bulunamadı',
    matchDesc: 'Bu karşılaşma kaydı henüz senkronize edilmemiş veya arşivlenmiş olabilir. Ana sayfadaki günlük fikstürden güncel maçlara ve lig/takım sayfalarına ulaşabilirsiniz.',
  },
  en: {
    back: '← Back to Home',
    leagueTitle: 'League or Season Data Not Found',
    leagueDesc: 'Current standings for this league or season are not available yet. Explore other leagues and live fixtures from the home schedule.',
    teamTitle: 'Team Details Not Found',
    teamDesc: 'The requested team record is currently unavailable. Browse active teams and fixtures from the home page and league tables.',
    playerTitle: 'Player Profile Not Found',
    playerDesc: 'The requested player profile was not found or is not yet listed by the data provider. Access active squads from the home and team pages.',
    coachTitle: 'Coach Record Not Found',
    coachDesc: 'This manager or coach record was not found. Check current squads and league standings for updated team details.',
    matchTitle: 'Match Not Found',
    matchDesc: 'This match record may not be synchronized yet or may be archived. Find current matches and league/team pages from the daily fixture list.',
  },
  ru: {
    back: '← На главную',
    leagueTitle: 'Данные лиги или сезона не найдены',
    leagueDesc: 'Актуальная турнирная таблица для этой лиги или сезона пока недоступна. Перейдите на главную страницу, чтобы посмотреть другие лиги и матчи.',
    teamTitle: 'Информация о команде не найдена',
    teamDesc: 'Запрошенная команда сейчас недоступна. Откройте главную страницу и таблицы лиг для просмотра активных команд и расписания.',
    playerTitle: 'Профиль игрока не найден',
    playerDesc: 'Профиль игрока не найден или ещё не добавлен поставщиком данных. Текущие составы доступны на главной и страницах команд.',
    coachTitle: 'Данные тренера не найдены',
    coachDesc: 'Запись тренера или главного штаба не найдена. Актуальные составы и таблицы доступны на страницах команд и лиг.',
    matchTitle: 'Матч не найден',
    matchDesc: 'Этот матч ещё не синхронизирован или перенесён в архив. Актуальные игры и страницы лиг/команд доступны в расписании на главной.',
  },
} as const;

export function EmptyDetailState({ kind }: { kind: EmptyKind }) {
  const { lang } = useLanguage();
  const t = COPY[lang] ?? COPY.en;

  const map = {
    league: { title: t.leagueTitle, desc: t.leagueDesc },
    team: { title: t.teamTitle, desc: t.teamDesc },
    player: { title: t.playerTitle, desc: t.playerDesc },
    coach: { title: t.coachTitle, desc: t.coachDesc },
    match: { title: t.matchTitle, desc: t.matchDesc },
  }[kind];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center p-6 text-center gap-3">
      <h1 className="text-lg font-bold text-white">{map.title}</h1>
      <p className="text-xs sm:text-sm text-slate-400 max-w-md">{map.desc}</p>
      <Link href="/" className="mt-2 px-4 py-2 rounded-xl bg-lime-400 text-slate-950 font-bold text-xs hover:bg-lime-300 transition">
        {t.back}
      </Link>
    </div>
  );
}