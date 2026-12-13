'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const COPY = {
  tr: {
    title: 'Kullanım Koşulları',
    back: '← Ana Sayfaya Dön',
    s1Title: '1. Hizmet Kapsamı',
    s1Body: 'LimonScore, dünya genelindeki futbol ligleri ve turnuvalarına ait canlı skorlar, maç olayları, kadrolar ve puan durumlarını genel bilgilendirme amacıyla sunar.',
    s2Title: '2. Veri Doğruluğu ve Sorumluluk Reddi',
    s2Body: 'Canlı maç verileri uluslararası spor veri sağlayıcıları üzerinden senkronize edilir. Ağ gecikmelerinden kaynaklanabilecek anlık farklılıklardan LimonScore sorumlu tutulamaz. Sitemiz bahis veya kumar hizmeti sunmaz.',
  },
  en: {
    title: 'Terms of Service',
    back: '← Back to Home',
    s1Title: '1. Scope of Service',
    s1Body: 'LimonScore provides live scores, match events, lineups, and standings for football leagues and tournaments worldwide for general informational purposes.',
    s2Title: '2. Data Accuracy and Disclaimer',
    s2Body: 'Live match data is synchronized via international sports data providers. LimonScore is not liable for temporary discrepancies caused by network delays. Our site does not offer betting or gambling services.',
  },
  ru: {
    title: 'Условия использования',
    back: '← На главную',
    s1Title: '1. Объём сервиса',
    s1Body: 'LimonScore предоставляет результаты матчей, события игр, составы и турнирные таблицы футбольных лиг и кубков по всему миру в информационных целях.',
    s2Title: '2. Точность данных и отказ от ответственности',
    s2Body: 'Данные матчей синхронизируются через сторонних поставщиков спортивной информации. LimonScore не несёт ответственности за возможные задержки или расхождения данных. Сервис не предоставляет услуг ставок и азартных игр.',
  },
} as const;

export default function TermsPage() {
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
        <section className="space-y-2 text-sm leading-relaxed text-slate-300">
          <h2 className="text-base font-bold text-white">{t.s1Title}</h2>
          <p>{t.s1Body}</p>
        </section>
        <section className="space-y-2 text-sm leading-relaxed text-slate-300">
          <h2 className="text-base font-bold text-white">{t.s2Title}</h2>
          <p>{t.s2Body}</p>
        </section>
      </div>
    </main>
  );
}