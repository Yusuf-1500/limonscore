import type { LangCode } from '@/context/LanguageContext';

const LOCALE_MAP: Record<LangCode, string> = {
  tr: 'tr-TR',
  en: 'en-US',
  ru: 'ru-RU',
};

const LIVE_STATUSES = new Set(['LIVE', '1H', '2H', 'HT', 'ET', 'P', 'BT', 'INT']);
const FINISHED_STATUSES = new Set(['FT', 'AET', 'PEN']);
const POSTPONED_STATUSES = new Set(['PST', 'CANC', 'ABD', 'AWD', 'WO', 'SUSP']);

export function getLocale(lang: LangCode): string {
  return LOCALE_MAP[lang] || 'tr-TR';
}

export function formatMatchDate(isoDate: string | null | undefined, lang: LangCode = 'tr'): string {
  if (!isoDate) return '-';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '-';
  return parsed.toLocaleDateString(getLocale(lang), { day: '2-digit', month: 'short' });
}

export function formatMatchDateFull(
  isoDate: string | null | undefined,
  lang: LangCode = 'tr'
): string {
  if (!isoDate) return '-';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '-';
  return parsed.toLocaleDateString(getLocale(lang), {
    weekday: 'short',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export function formatGoalDiff(diff: number): string {
  if (diff > 0) return `+${diff}`;
  return String(diff);
}

export function formatScore(
  home: number | null | undefined,
  away: number | null | undefined,
  fallback = '-'
): string {
  if (typeof home === 'number' && typeof away === 'number') {
    return `${home} : ${away}`;
  }
  return fallback;
}

export function getInitials(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) return 'LS';
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0].charAt(0)}${words[1].charAt(0)}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

export function normalizeLeagueId(id: string | number): string {
  const clean = String(id).replace(/^l-/, '');
  return `l-${clean}`;
}

export function normalizeTeamId(id: string | number): string {
  const clean = String(id).replace(/^t-/, '');
  return `t-${clean}`;
}

export function isLiveStatus(status?: string | null): boolean {
  if (!status) return false;
  return LIVE_STATUSES.has(status.toUpperCase());
}

export function isFinishedStatus(status?: string | null): boolean {
  if (!status) return false;
  return FINISHED_STATUSES.has(status.toUpperCase());
}

export function isPostponedStatus(status?: string | null): boolean {
  if (!status) return false;
  return POSTPONED_STATUSES.has(status.toUpperCase());
}

export function getStatusLabel(status: string | null | undefined, lang: LangCode = 'tr'): string {
  const code = (status || 'NS').toUpperCase();
  if (code === 'HT') {
    return lang === 'ru' ? 'ПЕР' : lang === 'en' ? 'HT' : 'DEV';
  }
  if (code === 'FT' || code === 'AET' || code === 'PEN') {
    return lang === 'ru' ? 'ЗАВ' : lang === 'en' ? 'FT' : 'MS';
  }
  if (LIVE_STATUSES.has(code)) {
    return lang === 'ru' ? 'LIVE' : lang === 'en' ? 'LIVE' : 'CANLI';
  }
  if (code === 'PST' || code === 'SUSP') {
    return lang === 'ru' ? 'ПЕРЕН' : lang === 'en' ? 'PST' : 'ERT';
  }
  if (code === 'CANC' || code === 'ABD') {
    return lang === 'ru' ? 'ОТМ' : lang === 'en' ? 'CANC' : 'İPT';
  }
  return code === 'NS' ? '-' : code;
}