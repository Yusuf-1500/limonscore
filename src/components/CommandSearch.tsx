'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  X,
  Trophy,
  Shield,
  BookOpen,
  Users,
  Clock,
  CornerDownLeft,
  Loader2,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useLanguage, type LangCode } from '@/context/LanguageContext';
import { supabase } from '@/lib/supabase/client';
import { GUIDES } from '@/lib/guides';
import { EntityLogo } from '@/components/ui/EntityLogo';
import { normalizeLeagueId, normalizeTeamId } from '@/lib/formatters';

interface DbLeagueHit {
  id: string | number;
  name: string;
  country: string | null;
  logo_url: string | null;
}

interface DbTeamHit {
  id: string | number;
  name: string;
  country: string | null;
  logo_url: string | null;
}

interface ApiTeamHit {
  team?: {
    id?: number | string;
    name?: string;
    country?: string | null;
    logo?: string | null;
  };
}

interface ApiPlayerHit {
  player?: {
    id?: number | string;
    name?: string;
    nationality?: string | null;
    position?: string | null;
    photo?: string | null;
  };
}

interface SearchOption {
  key: string;
  href: string;
  group: 'guide' | 'league' | 'team' | 'player';
  title: string;
  subtitle: string;
  logo?: string | null;
  circle?: boolean;
}

interface SearchCopy {
  dialogLabel: string;
  placeholder: string;
  close: string;
  recent: string;
  clearRecent: string;
  guides: string;
  leagues: string;
  teams: string;
  players: string;
  apiSection: string;
  apiButton: string;
  apiHint: string;
  emptyPrompt: string;
  noResults: string;
  navHint: string;
  selectHint: string;
  escHint: string;
}

const RECENT_KEY = 'limonscore_recent_searches';
const MAX_RECENT = 5;

const COPY: Record<LangCode, SearchCopy> = {
  tr: {
    dialogLabel: 'Hızlı Arama',
    placeholder: 'Takım, lig veya futbol rehberi ara...',
    close: 'Kapat',
    recent: 'Son Aramalar',
    clearRecent: 'Temizle',
    guides: 'Rehberler',
    leagues: 'Ligler',
    teams: 'Takımlar',
    players: 'Oyuncular (API)',
    apiSection: 'Genişletilmiş Arama',
    apiButton: 'Oyuncu ve tüm kulüplerde API ile ara',
    apiHint: 'Ücretsiz API kotasını korumak için yalnızca tıkladığınızda çağrılır.',
    emptyPrompt: 'En az 2 karakter yazın veya rehberlerden birini seçin.',
    noResults: 'Yerel veritabanında eşleşen sonuç bulunamadı.',
    navHint: 'Gez',
    selectHint: 'Aç',
    escHint: 'Kapat',
  },
  en: {
    dialogLabel: 'Quick Search',
    placeholder: 'Search teams, leagues, or football guides...',
    close: 'Close',
    recent: 'Recent Searches',
    clearRecent: 'Clear',
    guides: 'Guides',
    leagues: 'Leagues',
    teams: 'Teams',
    players: 'Players (API)',
    apiSection: 'Extended Search',
    apiButton: 'Search players & global clubs via API',
    apiHint: 'Only triggered on click to preserve free API quota.',
    emptyPrompt: 'Type at least 2 characters or jump into a guide.',
    noResults: 'No matching results found locally.',
    navHint: 'Move',
    selectHint: 'Open',
    escHint: 'Close',
  },
  ru: {
    dialogLabel: 'Быстрый поиск',
    placeholder: 'Поиск команд, лиг или руководств...',
    close: 'Закрыть',
    recent: 'Недавние запросы',
    clearRecent: 'Очистить',
    guides: 'Руководства',
    leagues: 'Лиги',
    teams: 'Команды',
    players: 'Игроки (API)',
    apiSection: 'Расширенный поиск',
    apiButton: 'Искать игроков и клубы через API',
    apiHint: 'Запускается только по нажатию для экономии квоты API.',
    emptyPrompt: 'Введите минимум 2 символа или выберите статью.',
    noResults: 'Локально совпадений не найдено.',
    navHint: 'Выбор',
    selectHint: 'Открыть',
    escHint: 'Закрыть',
  },
};

export function CommandSearch() {
  const router = useRouter();
  const { lang } = useLanguage();
  const copy = COPY[lang] || COPY.tr;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [recent, setRecent] = useState<string[]>([]);

  const [dbLeagues, setDbLeagues] = useState<DbLeagueHit[]>([]);
  const [dbTeams, setDbTeams] = useState<DbTeamHit[]>([]);
  const [dbLoading, setDbLoading] = useState(false);

  const [apiTeams, setApiTeams] = useState<ApiTeamHit[]>([]);
  const [apiPlayers, setApiPlayers] = useState<ApiPlayerHit[]>([]);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiSearchedQuery, setApiSearchedQuery] = useState('');

  const inputRef = useRef<HTMLInputElement | null>(null);

  const loadRecent = useCallback(() => {
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        setRecent(parsed.filter((item): item is string => typeof item === 'string').slice(0, MAX_RECENT));
      }
    } catch {
      setRecent([]);
    }
  }, []);

  const saveRecent = useCallback((term: string) => {
    const clean = term.trim();
    if (clean.length < 2) return;
    setRecent((prev) => {
      const next = [clean, ...prev.filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(
        0,
        MAX_RECENT
      );
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        // Depolama kullanilamiyorsa sessizce gec
      }
      return next;
    });
  }, []);

  const clearRecent = () => {
    setRecent([]);
    try {
      localStorage.removeItem(RECENT_KEY);
    } catch {
      // Sessiz
    }
  };

  useEffect(() => {
    loadRecent();
  }, [loadRecent]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        e.preventDefault();
        setOpen(false);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('limonscore:open-search', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('limonscore:open-search', onCustomOpen);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(focusTimer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setDbLeagues([]);
      setDbTeams([]);
      setDbLoading(false);
      setApiTeams([]);
      setApiPlayers([]);
      setApiSearchedQuery('');
      return;
    }

    let cancelled = false;
    setDbLoading(true);
    const timer = setTimeout(async () => {
      try {
        const pattern = `%${trimmed}%`;
        const [{ data: leaguesData }, { data: teamsData }] = await Promise.all([
          supabase.from('leagues').select('id, name, country, logo_url').ilike('name', pattern).limit(5),
          supabase.from('teams').select('id, name, country, logo_url').ilike('name', pattern).limit(6),
        ]);

        if (!cancelled) {
          setDbLeagues((leaguesData as DbLeagueHit[] | null) || []);
          setDbTeams((teamsData as DbTeamHit[] | null) || []);
        }
      } catch {
        if (!cancelled) {
          setDbLeagues([]);
          setDbTeams([]);
        }
      } finally {
        if (!cancelled) setDbLoading(false);
      }
    }, 250);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [open, query]);

  const handleApiSearch = async () => {
    const trimmed = query.trim();
    if (trimmed.length < 3 || apiLoading) return;
    setApiLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
      if (!res.ok) {
        setApiTeams([]);
        setApiPlayers([]);
        setApiSearchedQuery(trimmed);
        return;
      }
      const data = (await res.json()) as {
        teams?: ApiTeamHit[];
        players?: ApiPlayerHit[];
      };
      setApiTeams(data.teams || []);
      setApiPlayers(data.players || []);
      setApiSearchedQuery(trimmed);
    } catch {
      setApiTeams([]);
      setApiPlayers([]);
      setApiSearchedQuery(trimmed);
    } finally {
      setApiLoading(false);
    }
  };

  const guideMatches = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (trimmed.length === 0) return GUIDES.slice(0, 3);
    return GUIDES.filter((g) => {
      const haystack = [
        g.title.tr,
        g.title.en,
        g.title.ru,
        g.category[lang],
        g.excerpt[lang],
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(trimmed);
    }).slice(0, 4);
  }, [query, lang]);

  const options = useMemo<SearchOption[]>(() => {
    const list: SearchOption[] = [];
    for (const g of guideMatches) {
      list.push({
        key: `guide-${g.slug}`,
        href: `/rehber/${g.slug}`,
        group: 'guide',
        title: g.title[lang],
        subtitle: `${g.category[lang]} • ${g.readMinutes} dk`,
      });
    }
    for (const l of dbLeagues) {
      list.push({
        key: `league-${l.id}`,
        href: `/lig/${normalizeLeagueId(l.id)}`,
        group: 'league',
        title: l.name,
        subtitle: l.country || 'World',
        logo: l.logo_url,
      });
    }
    for (const t of dbTeams) {
      list.push({
        key: `team-${t.id}`,
        href: `/takim/${normalizeTeamId(t.id)}`,
        group: 'team',
        title: t.name,
        subtitle: t.country || 'World',
        logo: t.logo_url,
      });
    }
    for (const item of apiTeams) {
      if (!item.team?.id || !item.team?.name) continue;
      const href = `/takim/${normalizeTeamId(item.team.id)}`;
      if (list.some((existing) => existing.href === href)) continue;
      list.push({
        key: `api-team-${item.team.id}`,
        href,
        group: 'team',
        title: item.team.name,
        subtitle: item.team.country || 'API',
        logo: item.team.logo,
      });
    }
    for (const item of apiPlayers) {
      if (!item.player?.id || !item.player?.name) continue;
      list.push({
        key: `api-player-${item.player.id}`,
        href: `/oyuncu/${item.player.id}`,
        group: 'player',
        title: item.player.name,
        subtitle: [item.player.nationality, item.player.position].filter(Boolean).join(' • ') || 'Player',
        logo: item.player.photo,
        circle: true,
      });
    }
    return list;
  }, [guideMatches, dbLeagues, dbTeams, apiTeams, apiPlayers, lang]);

  useEffect(() => {
    setActiveIndex(0);
  }, [options.length, query]);

  const navigateTo = (opt: SearchOption) => {
    if (query.trim().length >= 2) {
      saveRecent(query.trim());
    }
    setOpen(false);
    setQuery('');
    router.push(opt.href);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' && options.length > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % options.length);
    } else if (e.key === 'ArrowUp' && options.length > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
    } else if (e.key === 'Enter' && options[activeIndex]) {
      e.preventDefault();
      navigateTo(options[activeIndex]);
    }
  };

  if (!open) return null;

  const trimmed = query.trim();
  const groupIcons: Record<SearchOption['group'], React.ReactNode> = {
    guide: <BookOpen className="w-4 h-4 text-lime-400 shrink-0" />,
    league: <Trophy className="w-4 h-4 text-amber-400 shrink-0" />,
    team: <Shield className="w-4 h-4 text-slate-300 shrink-0" />,
    player: <Users className="w-4 h-4 text-emerald-400 shrink-0" />,
  };

  const groupedOrder: Array<{ group: SearchOption['group']; label: string }> = [
    { group: 'league', label: copy.leagues },
    { group: 'team', label: copy.teams },
    { group: 'player', label: copy.players },
    { group: 'guide', label: copy.guides },
  ];

  const optionIndexMap = new Map<string, number>();
  options.forEach((opt, idx) => optionIndexMap.set(opt.key, idx));

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/75 backdrop-blur-sm px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label={copy.dialogLabel}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="w-4 h-4 text-lime-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder={copy.placeholder}
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          {dbLoading && <Loader2 className="w-4 h-4 animate-spin text-slate-400 shrink-0" />}
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={copy.close}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
          {trimmed.length === 0 && recent.length > 0 && (
            <section className="space-y-1.5">
              <div className="flex items-center justify-between px-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <Clock className="w-3 h-3" />
                  {copy.recent}
                </span>
                <button
                  type="button"
                  onClick={clearRecent}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-rose-400 transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                  {copy.clearRecent}
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 px-2">
                {recent.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-xs text-slate-300 hover:border-lime-400/50 hover:text-white transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </section>
          )}

          {trimmed.length > 0 && trimmed.length < 2 && (
            <p className="px-2 py-1 text-xs text-slate-400">{copy.emptyPrompt}</p>
          )}

          {groupedOrder.map(({ group, label }) => {
            const items = options.filter((o) => o.group === group);
            if (items.length === 0) return null;
            return (
              <section key={group} className="space-y-1">
                <h3 className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {label}
                </h3>
                <ul className="space-y-0.5">
                  {items.map((opt) => {
                    const idx = optionIndexMap.get(opt.key) ?? -1;
                    const isActive = idx === activeIndex;
                    return (
                      <li key={opt.key}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigateTo(opt)}
                          className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors ${
                            isActive
                              ? 'bg-lime-400/15 text-white border border-lime-400/30'
                              : 'border border-transparent text-slate-200 hover:bg-slate-800/60'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {opt.group === 'guide' ? (
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-lime-400/20 bg-lime-400/10">
                                {groupIcons[opt.group]}
                              </span>
                            ) : (
                              <EntityLogo
                                src={opt.logo}
                                alt={opt.title}
                                size="md"
                                shape={opt.circle ? 'circle' : 'rounded'}
                              />
                            )}
                            <div className="min-w-0">
                              <p className="truncate text-xs sm:text-sm font-semibold">{opt.title}</p>
                              <p className="truncate text-[11px] text-slate-400">{opt.subtitle}</p>
                            </div>
                          </div>
                          {isActive && <CornerDownLeft className="w-3.5 h-3.5 text-lime-400 shrink-0" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}

          {trimmed.length >= 2 && !dbLoading && options.length === 0 && (
            <p className="px-2 py-4 text-center text-xs text-slate-400">{copy.noResults}</p>
          )}

          {trimmed.length >= 3 && apiSearchedQuery !== trimmed && (
            <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
              <div className="space-y-0.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                  <Sparkles className="w-3.5 h-3.5 text-lime-400" />
                  {copy.apiSection}
                </p>
                <p className="text-[11px] text-slate-500">{copy.apiHint}</p>
              </div>
              <button
                type="button"
                onClick={handleApiSearch}
                disabled={apiLoading}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-lime-400 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-lime-300 disabled:opacity-60 transition-colors"
              >
                {apiLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {copy.apiButton}
              </button>
            </div>
          )}
        </div>

        <div className="hidden sm:flex items-center justify-between border-t border-slate-800 bg-slate-950/80 px-4 py-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">↑↓</kbd>{' '}
              {copy.navHint}
            </span>
            <span>
              <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">↵</kbd>{' '}
              {copy.selectHint}
            </span>
          </div>
          <span>
            <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">Esc</kbd>{' '}
            {copy.escHint}
          </span>
        </div>
      </div>
    </div>
  );
}