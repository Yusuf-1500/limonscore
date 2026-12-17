'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Activity, Database, ShieldCheck, Globe, Mail } from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';
import { SiteFooter } from '@/components/SiteFooter';

interface AboutSection {
  title: string;
  body: string;
}

interface AboutCopy {
  backHome: string;
  badge: string;
  title: string;
  lead: string;
  sections: {
    mission: AboutSection;
    dataPolicy: AboutSection;
    independence: AboutSection;
    multilingual: AboutSection;
  };
  contactTitle: string;
  contactBody: string;
  contactCta: string;
  privacyCta: string;
  termsCta: string;
}

const ABOUT_COPY: Record<LangCode, AboutCopy> = {
  tr: {
    backHome: 'Ana Sayfaya Dön',
    badge: 'Kurumsal Bilgi & Yayın İlkeleri',
    title: 'LimonScore Hakkında',
    lead: 'LimonScore, futbolseverlere dünya liglerinden canlı maç skorlarını, puan durumlarını, fikstür akışını, takım kadrolarını ve temel maç istatistiklerini sade ve hızlı bir arayüzde sunmak amacıyla geliştirilmiş bağımsız bir spor veri platformudur.',
    sections: {
      mission: {
        title: 'Neler Sunuyoruz?',
        body: 'Canlı skor merkezimizde karşılaşma durumları, gol ve kart olayları, 2D saha dizilişleri, geçmiş kafa kafaya (H2H) kayıtlar ve lig puan tabloları tek ekranda birleştirilir. Lig, takım, oyuncu ve teknik adam sayfaları üzerinden ilgili maçlara ve kadro bilgilerine doğrudan ulaşabilirsiniz.',
      },
      dataPolicy: {
        title: 'Veri Kaynakları ve Güncellik',
        body: 'Platformdaki skor, fikstür ve istatistik verileri uluslararası spor veri sağlayıcılarından düzenli aralıklarla güncellenir ve önbellek katmanı aracılığıyla sunulur. Resmi maç raporları ile canlı veri akışı arasında kısa süreli gecikmeler veya sonradan yapılan düzeltmeler olabilir.',
      },
      independence: {
        title: 'Bağımsızlık ve Sorumluluk Beyanı',
        body: 'LimonScore herhangi bir futbol federasyonu, lig yönetimi, kulüp veya bahis kuruluşuyla resmi bağlantı içinde değildir. Sitede yer alan tüm veriler ve özetler yalnızca bilgilendirme ve istatistiksel takip amaçlıdır; bahis, kupon veya finansal yatırım tavsiyesi içermez.',
      },
      multilingual: {
        title: 'Çok Dilli Erişim (TR / EN / RU)',
        body: 'Farklı ülkelerden kullanıcıların skorlara ve maç detaylarına kendi dillerinde ulaşabilmesi için arayüzümüz Türkçe, İngilizce ve Rusça olarak desteklenmektedir. Dil tercihinizi tarayıcınızda otomatik algılatabilir veya profil ayarlarından değiştirebilirsiniz.',
      },
    },
    contactTitle: 'İletişim ve Geri Bildirim',
    contactBody: 'Veri hataları, teknik sorunlar, içerik önerileri veya telif/gizlilik bildirimleri için bizimle doğrudan iletişim sayfamız üzerinden bağlantıya geçebilirsiniz.',
    contactCta: 'İletişim Sayfası',
    privacyCta: 'Gizlilik Politikası',
    termsCta: 'Kullanım Şartları',
  },
  en: {
    backHome: 'Back to Home',
    badge: 'Platform Overview & Editorial Standards',
    title: 'About LimonScore',
    lead: 'LimonScore is an independent sports data platform built to deliver live football scores, standings, fixtures, squad profiles, and match statistics from competitions worldwide in a fast and uncluttered interface.',
    sections: {
      mission: {
        title: 'What We Provide',
        body: 'Our match center combines live score updates, goal and card timelines, interactive 2D lineups, head-to-head (H2H) history, and league tables in a single view. Dedicated league, team, player, and coach hubs let you move directly between related fixtures and career records.',
      },
      dataPolicy: {
        title: 'Data Sources & Freshness',
        body: 'Scores, schedules, and statistical figures are refreshed regularly from third-party sports data feeds and cached for responsive access. Brief delays or post-match corrections may occur compared with official competition reports.',
      },
      independence: {
        title: 'Independence & Disclaimer',
        body: 'LimonScore is not affiliated with any football federation, league organizer, club, or betting operator. All figures and summaries published on the site are provided strictly for informational and statistical reference and do not constitute betting or financial advice.',
      },
      multilingual: {
        title: 'Multilingual Access (TR / EN / RU)',
        body: 'To serve football fans across regions, our interface supports Turkish, English, and Russian. Language selection can be detected automatically from your browser or switched manually in profile settings.',
      },
    },
    contactTitle: 'Contact & Corrections',
    contactBody: 'For data corrections, technical feedback, partnership inquiries, or privacy requests, please reach out through our contact page.',
    contactCta: 'Contact Page',
    privacyCta: 'Privacy Policy',
    termsCta: 'Terms of Use',
  },
  ru: {
    backHome: 'На главную',
    badge: 'О платформе и принципах работы',
    title: 'О проекте LimonScore',
    lead: 'LimonScore — это независимая платформа спортивных данных, созданная для удобного отслеживания live-результатов, турнирных таблиц, расписания, составов и базовой статистики футбольных матчей со всего мира.',
    sections: {
      mission: {
        title: 'Что мы предлагаем',
        body: 'В матч-центре объединены хронология голов и карточек, интерактивные 2D-составы, история очных встреч (H2H) и таблицы лиг. Отдельные страницы лиг, команд, игроков и тренеров позволяют быстро переходить к связанным матчам и профилям.',
      },
      dataPolicy: {
        title: 'Источники данных и обновление',
        body: 'Счета, расписание и статистические показатели регулярно обновляются через внешние спортивные фиды данных с кэшированием для быстрой загрузки. По сравнению с официальными протоколами возможны небольшие задержки или последующие корректировки.',
      },
      independence: {
        title: 'Независимость и отказ от ответственности',
        body: 'LimonScore не связан официально с футбольными федерациями, лигами, клубами или букмекерскими операторами. Вся информация предназначена исключительно для ознакомления и статистики и не является рекомендацией для ставок.',
      },
      multilingual: {
        title: 'Многоязычный интерфейс (TR / EN / RU)',
        body: 'Платформа поддерживает турецкий, английский и русский языки. Язык определяется автоматически по настройкам браузера или выбирается вручную в профиле.',
      },
    },
    contactTitle: 'Обратная связь',
    contactBody: 'Если вы заметили неточность в данных или хотите направить предложение, технический отзыв или запрос по конфиденциальности, воспользуйтесь страницей контактов.',
    contactCta: 'Контакты',
    privacyCta: 'Политика конфиденциальности',
    termsCta: 'Условия использования',
  },
};

export function AboutClient() {
  const { lang } = useLanguage();
  const copy = ABOUT_COPY[lang] || ABOUT_COPY.tr;

  const cards = [
    { icon: Activity, ...copy.sections.mission },
    { icon: Database, ...copy.sections.dataPolicy },
    { icon: ShieldCheck, ...copy.sections.independence },
    { icon: Globe, ...copy.sections.multilingual },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-lime-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {copy.backHome}
        </Link>

        <header className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 space-y-3">
          <span className="inline-block rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-[11px] font-semibold text-lime-400">
            {copy.badge}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{copy.title}</h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{copy.lead}</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cards.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-2.5"
            >
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-lime-400/10 border border-lime-400/20 text-lime-400">
                <Icon className="w-4 h-4" />
              </div>
              <h2 className="text-base font-semibold text-white">{title}</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{body}</p>
            </article>
          ))}
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
          <div className="flex items-center gap-2 text-white font-semibold">
            <Mail className="w-4 h-4 text-lime-400" />
            <h2>{copy.contactTitle}</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{copy.contactBody}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-lime-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-lime-300 transition-colors"
            >
              {copy.contactCta}
            </Link>
            <Link
              href="/privacy"
              className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 text-xs font-medium text-slate-200 hover:border-lime-400/50 transition-colors"
            >
              {copy.privacyCta}
            </Link>
            <Link
              href="/terms"
              className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 text-xs font-medium text-slate-200 hover:border-lime-400/50 transition-colors"
            >
              {copy.termsCta}
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}