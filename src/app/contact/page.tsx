'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const COPY = {
  tr: {
    title: 'İletişim',
    back: '← Ana Sayfaya Dön',
    introBefore: 'Görüş, öneri, veri bildirimi veya reklam iş birlikleri için aşağıdaki formu doldurabilir ya da ',
    introAfter: ' adresine ulaşabilirsiniz.',
    sent: 'Mesajınız başarıyla alındı. En kısa sürede dönüş yapılacaktır.',
    nameLabel: 'Adınız',
    namePh: 'Adınız Soyadınız',
    emailLabel: 'E-posta',
    emailPh: 'ornek@email.com',
    msgLabel: 'Mesajınız',
    msgPh: 'Mesajınızı buraya yazın...',
    submit: 'Mesajı Gönder',
  },
  en: {
    title: 'Contact Us',
    back: '← Back to Home',
    introBefore: 'For feedback, suggestions, data reports, or advertising inquiries, fill out the form below or email ',
    introAfter: '.',
    sent: 'Your message has been received. We will get back to you as soon as possible.',
    nameLabel: 'Your Name',
    namePh: 'Full Name',
    emailLabel: 'Email',
    emailPh: 'name@example.com',
    msgLabel: 'Message',
    msgPh: 'Write your message here...',
    submit: 'Send Message',
  },
  ru: {
    title: 'Контакты',
    back: '← На главную',
    introBefore: 'По вопросам отзывов, предложений, ошибок в данных или рекламы заполните форму ниже либо напишите на ',
    introAfter: '.',
    sent: 'Сообщение отправлено. Мы свяжемся с вами в ближайшее время.',
    nameLabel: 'Ваше имя',
    namePh: 'Имя и фамилия',
    emailLabel: 'Электронная почта',
    emailPh: 'name@example.com',
    msgLabel: 'Сообщение',
    msgPh: 'Введите сообщение...',
    submit: 'Отправить сообщение',
  },
} as const;

export default function ContactPage() {
  const { lang } = useLanguage();
  const t = COPY[lang] ?? COPY.en;
  const [sent, setSent] = useState(false);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 px-4 py-12">
      <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-10 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-extrabold text-white">{t.title}</h1>
          <Link href="/" className="text-xs font-bold text-lime-400 hover:underline">
            {t.back}
          </Link>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          {t.introBefore}
          <span className="text-lime-400 font-semibold">info@limonscore.com</span>
          {t.introAfter}
        </p>
        {sent ? (
          <div className="p-4 rounded-xl bg-lime-400/10 border border-lime-400/30 text-lime-300 text-sm font-medium">
            {t.sent}
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">{t.nameLabel}</label>
              <input type="text" required placeholder={t.namePh} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-lime-400" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">{t.emailLabel}</label>
              <input type="email" required placeholder={t.emailPh} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-lime-400" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">{t.msgLabel}</label>
              <textarea rows={4} required placeholder={t.msgPh} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-lime-400" />
            </div>
            <button type="submit" className="w-full py-3 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-extrabold text-sm transition">
              {t.submit}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}