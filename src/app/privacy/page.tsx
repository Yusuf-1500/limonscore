'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const COPY = {
  tr: {
    title: 'Gizlilik Politikası',
    back: '← Ana Sayfaya Dön',
    updated: 'Son güncelleme: Aralık 2026',
    s1Title: '1. Toplanan Veriler ve Yerel Depolama',
    s1Body: 'LimonScore, canlı futbol skorları, fikstürler ve maç istatistikleri sunan bir spor bilgi platformudur. Favori takımlarınız, seçtiğiniz arayüz dili (TR/EN/RU) ve sesli gol bildirimi tercihleriniz yalnızca tarayıcınızın yerel depolama alanında (localStorage) saklanır.',
    s2Title: '2. Çerezler ve Google AdSense Reklamları',
    s2Body: 'Sitemizde üçüncü taraf tedarikçi olarak Google AdSense reklamları yayınlanabilir. Google ve iş ortakları, kullanıcıların sitemize veya diğer web sitelerine yaptığı önceki ziyaretlere dayalı olarak reklam sunmak amacıyla çerezleri (cookies) kullanır. Kullanıcılar Google Reklam Ayarları sayfasından kişiselleştirilmiş reklamcılığı devre dışı bırakabilir.',
    s3Title: '3. İletişim',
    s3Before: 'Gizlilik politikamızla ilgili sorularınız için ',
    s3Link: 'İletişim',
    s3After: ' sayfasından bize ulaşabilirsiniz.',
  },
  en: {
    title: 'Privacy Policy',
    back: '← Back to Home',
    updated: 'Last updated: December 2026',
    s1Title: '1. Collected Data and Local Storage',
    s1Body: 'LimonScore is a sports information platform providing live football scores, fixtures, and match statistics. Your favorite teams, selected interface language (TR/EN/RU), and goal sound alert preferences are stored locally in your browser (localStorage).',
    s2Title: '2. Cookies and Google AdSense Ads',
    s2Body: 'Google AdSense ads may be served on our site as a third-party vendor. Google and its partners use cookies to serve ads based on users’ prior visits to our site or other websites. Users can opt out of personalized advertising via Google Ad Settings.',
    s3Title: '3. Contact',
    s3Before: 'For questions about our privacy policy, reach us via the ',
    s3Link: 'Contact',
    s3After: ' page.',
  },
  ru: {
    title: 'Политика конфиденциальности',
    back: '← На главную',
    updated: 'Обновлено: декабрь 2026',
    s1Title: '1. Собираемые данные и локальное хранилище',
    s1Body: 'LimonScore — это спортивный информационный сервис с результатами матчей, расписанием и статистикой. Избранные команды, выбранный язык интерфейса (TR/EN/RU) и настройки звуковых оповещений о голах сохраняются локально в браузере (localStorage).',
    s2Title: '2. Файлы cookie и реклама Google AdSense',
    s2Body: 'На сайте могут показываться объявления Google AdSense как стороннего поставщика. Google и партнёры используют файлы cookie для показа рекламы на основе предыдущих посещений этого и других сайтов. Отключить персонализированную рекламу можно в настройках рекламы Google.',
    s3Title: '3. Контакты',
    s3Before: 'По вопросам политики конфиденциальности перейдите на страницу ',
    s3Link: 'Контакты',
    s3After: '.',
  },
} as const;

export default function PrivacyPage() {
  const { lang } = useLanguage();
  const t = COPY[lang] ?? COPY.en;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 px-4 py-12">
      <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-extrabold text-white">{t.title}</h1>
          <Link href="/" className="text-xs font-bold text-lime-400 hover:underline">
            {t.back}
          </Link>
        </div>
        <p className="text-sm text-slate-400">{t.updated}</p>
        <section className="space-y-2 text-sm leading-relaxed text-slate-300">
          <h2 className="text-base font-bold text-white">{t.s1Title}</h2>
          <p>{t.s1Body}</p>
        </section>
        <section className="space-y-2 text-sm leading-relaxed text-slate-300">
          <h2 className="text-base font-bold text-white">{t.s2Title}</h2>
          <p>{t.s2Body}</p>
        </section>
        <section className="space-y-2 text-sm leading-relaxed text-slate-300">
          <h2 className="text-base font-bold text-white">{t.s3Title}</h2>
          <p>
            {t.s3Before}
            <Link href="/contact" className="text-lime-400 underline">{t.s3Link}</Link>
            {t.s3After}
          </p>
        </section>
      </div>
    </main>
  );
}