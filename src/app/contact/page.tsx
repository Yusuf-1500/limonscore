'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, Copy, Check, Send, Clock } from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';

type TopicKey = 'data' | 'technical' | 'copyright' | 'partnership' | 'other';

interface ContactCopy {
  title: string;
  back: string;
  intro: string;
  directEmailLabel: string;
  copyBtn: string;
  copiedBtn: string;
  responseNote: string;
  topicLabel: string;
  topics: Record<TopicKey, string>;
  nameLabel: string;
  namePh: string;
  emailLabel: string;
  emailPh: string;
  msgLabel: string;
  msgPh: string;
  submit: string;
  draftReadyTitle: string;
  draftReadyDesc: string;
  openMailBtn: string;
  editBtn: string;
}

const CONTACT_EMAIL = 'info@limonscore.com';

const COPY: Record<LangCode, ContactCopy> = {
  tr: {
    title: 'İletişim',
    back: 'Ana Sayfaya Dön',
    intro:
      'Skor ve veri düzeltmeleri, teknik sorunlar, gizlilik/telif talepleri veya iş birliği önerileriniz için doğrudan e-posta gönderebilir ya da aşağıdaki alanları doldurarak hazır e-posta taslağı oluşturabilirsiniz.',
    directEmailLabel: 'Doğrudan E-posta Adresi',
    copyBtn: 'Kopyala',
    copiedBtn: 'Kopyalandı',
    responseNote: 'Talepler genellikle 24–72 saat içinde incelenir.',
    topicLabel: 'Konu',
    topics: {
      data: 'Veri / Skor Hatası Bildirimi',
      technical: 'Teknik Sorun',
      copyright: 'Gizlilik / Telif Talebi',
      partnership: 'İş Birliği / Reklam',
      other: 'Diğer',
    },
    nameLabel: 'Adınız',
    namePh: 'Adınız Soyadınız',
    emailLabel: 'E-posta Adresiniz',
    emailPh: 'ornek@domain.com',
    msgLabel: 'Mesajınız',
    msgPh: 'İlgili sayfa adresini veya maç/lig bilgisini ekleyerek kısaca açıklayın...',
    submit: 'E-posta Taslağını Oluştur ve Aç',
    draftReadyTitle: 'E-posta Taslağı Hazır',
    draftReadyDesc:
      'Varsayılan e-posta uygulamanız doldurulmuş mesajla açılmadıysa aşağıdaki düğmeyi kullanabilir veya mesajınızı doğrudan info@limonscore.com adresine gönderebilirsiniz.',
    openMailBtn: 'E-posta Uygulamasında Aç',
    editBtn: 'Mesajı Düzenle',
  },
  en: {
    title: 'Contact',
    back: 'Back to Home',
    intro:
      'For score or data corrections, technical feedback, privacy/copyright requests, or partnership inquiries, email us directly or prepare a prefilled draft using the form below.',
    directEmailLabel: 'Direct Email Address',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    responseNote: 'Inquiries are typically reviewed within 24–72 hours.',
    topicLabel: 'Subject',
    topics: {
      data: 'Data / Score Correction',
      technical: 'Technical Issue',
      copyright: 'Privacy / Copyright Request',
      partnership: 'Partnership / Advertising',
      other: 'Other',
    },
    nameLabel: 'Your Name',
    namePh: 'Full Name',
    emailLabel: 'Your Email',
    emailPh: 'you@example.com',
    msgLabel: 'Message',
    msgPh: 'Include the relevant page URL or match/league details...',
    submit: 'Prepare & Open Email Draft',
    draftReadyTitle: 'Email Draft Ready',
    draftReadyDesc:
      'If your default mail app did not open automatically with the prefilled message, use the button below or email info@limonscore.com directly.',
    openMailBtn: 'Open in Mail App',
    editBtn: 'Edit Message',
  },
  ru: {
    title: 'Контакты',
    back: 'На главную',
    intro:
      'По вопросам исправления данных, технических ошибок, конфиденциальности, авторских прав или сотрудничества напишите нам напрямую либо сформируйте готовое письмо ниже.',
    directEmailLabel: 'Электронная почта',
    copyBtn: 'Копировать',
    copiedBtn: 'Скопировано',
    responseNote: 'Обращения обычно рассматриваются в течение 24–72 часов.',
    topicLabel: 'Тема',
    topics: {
      data: 'Ошибка в данных / счёте',
      technical: 'Техническая проблема',
      copyright: 'Конфиденциальность / Авторские права',
      partnership: 'Сотрудничество / Реклама',
      other: 'Другое',
    },
    nameLabel: 'Ваше имя',
    namePh: 'Имя и фамилия',
    emailLabel: 'Ваш e-mail',
    emailPh: 'you@example.com',
    msgLabel: 'Сообщение',
    msgPh: 'Укажите ссылку на страницу или название матча/лиги...',
    submit: 'Создать и открыть черновик письма',
    draftReadyTitle: 'Черновик письма готов',
    draftReadyDesc:
      'Если почтовый клиент не открылся автоматически, нажмите кнопку ниже или напишите напрямую на info@limonscore.com.',
    openMailBtn: 'Открыть в почте',
    editBtn: 'Изменить сообщение',
  },
};

export default function ContactPage() {
  const { lang } = useLanguage();
  const t = COPY[lang] || COPY.tr;

  const [topic, setTopic] = useState<TopicKey>('data');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = `[LimonScore] ${t.topics[topic]}`;
    const bodyLines = [
      `${t.nameLabel}: ${name.trim()}`,
      `${t.emailLabel}: ${email.trim()}`,
      `${t.topicLabel}: ${t.topics[topic]}`,
      '',
      message.trim(),
    ];
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    setPreparedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  return (
    <main className="w-full max-w-2xl mx-auto px-4 py-8 sm:py-12 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-lime-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        {t.back}
      </Link>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{t.title}</h1>
          <p className="text-sm text-slate-300 leading-relaxed">{t.intro}</p>
        </header>

        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-1">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {t.directEmailLabel}
            </span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-lime-400 hover:underline"
            >
              <Mail className="w-4 h-4 shrink-0" />
              {CONTACT_EMAIL}
            </a>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-lime-400/50 hover:text-white transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-lime-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? t.copiedBtn : t.copyBtn}
          </button>
        </div>

        <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
          <Clock className="w-3.5 h-3.5 text-lime-400" />
          {t.responseNote}
        </p>

        {preparedMailto ? (
          <div className="rounded-xl border border-lime-400/30 bg-lime-400/10 p-5 space-y-3">
            <h2 className="text-sm font-bold text-lime-300">{t.draftReadyTitle}</h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{t.draftReadyDesc}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={preparedMailto}
                className="inline-flex items-center gap-1.5 rounded-xl bg-lime-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-lime-300 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                {t.openMailBtn}
              </a>
              <button
                type="button"
                onClick={() => setPreparedMailto(null)}
                className="inline-flex items-center rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 transition-colors"
              >
                {t.editBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="contact-topic"
                className="block text-xs font-bold uppercase text-slate-400 mb-1"
              >
                {t.topicLabel}
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value as TopicKey)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-lime-400"
              >
                {(Object.keys(t.topics) as TopicKey[]).map((key) => (
                  <option key={key} value={key}>
                    {t.topics[key]}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold uppercase text-slate-400 mb-1"
                >
                  {t.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePh}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold uppercase text-slate-400 mb-1"
                >
                  {t.emailLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPh}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-bold uppercase text-slate-400 mb-1"
              >
                {t.msgLabel}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.msgPh}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-lime-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-extrabold text-sm transition-colors inline-flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              {t.submit}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}