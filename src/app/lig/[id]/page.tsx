import { cache } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Calendar, Trophy, BookOpen } from 'lucide-react';
import { EmptyDetailState } from '@/components/EmptyDetailState';
import { DetailContextSummary } from '@/components/DetailContextSummary';
import { SiteFooter } from '@/components/SiteFooter';
import { fetchApiFootball } from '@/lib/apiFootball';
import { supabaseAdmin } from '@/lib/supabase/admin';

export const runtime = 'edge';

interface DbLeagueRow {
  id: string | number;
  name: string;
  country: string | null;
  logo_url: string | null;
}

interface DbTeamRow {
  id: string | number;
  name: string;
  logo_url: string | null;
  country: string | null;
}

interface DbMatchRow {
  id: string | number;
  league_id: string | number;
  fixture_date: string | null;
  kickoff_time: string | null;
  status: string | null;
  home_team_id: string | number | null;
  away_team_id: string | number | null;
  home_score: number | null;
  away_score: number | null;
}

interface ApiStandingRow {
  rank: number;
  team: { id: number | string; name: string; logo?: string };
  all: { played: number; win: number; draw: number; lose: number; goals?: { for?: number; against?: number } };
  goalsDiff: number;
  points: number;
}

interface NormalizedStandingRow {
  rank: number;
  teamId: string;
  teamName: string;
  teamLogo: string | null;
  played: number;
  win: number;
  draw: number;
  lose: number;
  goalsFor: number;
  goalsAgainst: number;
  goalsDiff: number;
  points: number;
}

interface LeagueMatchView {
  id: string;
  dateLabel: string;
  status: string;
  kickoffTime: string;
  homeId: string;
  homeName: string;
  homeLogo: string | null;
  awayId: string;
  awayName: string;
  awayLogo: string | null;
  homeScore: number | null;
  awayScore: number | null;
}

interface LeaguePageData {
  cleanId: string;
  hasRealContent: boolean;
  name: string;
  country: string;
  logo: string | null;
  season: string;
  standingSource: 'api' | 'supabase' | 'none';
  standings: NormalizedStandingRow[];
  recentMatches: LeagueMatchView[];
  upcomingMatches: LeagueMatchView[];
  totalMatchesCount: number;
  completedMatchesCount: number;
  totalGoals: number;
}

function formatShortDate(isoDate: string | null): string {
  if (!isoDate) return '-';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '-';
  return parsed.toLocaleDateString('tr-TR', { day: '2-digit', month: 'short' });
}

function teamDisplayName(teamMap: Map<string, DbTeamRow>, rawId: string): string {
  const found = teamMap.get(rawId) || teamMap.get(`t-${rawId.replace(/^t-/, '')}`);
  return found?.name || `Takım #${rawId.replace(/^t-/, '')}`;
}

function teamDisplayLogo(teamMap: Map<string, DbTeamRow>, rawId: string): string | null {
  const found = teamMap.get(rawId) || teamMap.get(`t-${rawId.replace(/^t-/, '')}`);
  return found?.logo_url || null;
}

function buildStandingsFromMatches(
  matches: DbMatchRow[],
  teamMap: Map<string, DbTeamRow>
): { rows: NormalizedStandingRow[]; totalGoals: number } {
  const table = new Map<string, NormalizedStandingRow>();
  let totalGoals = 0;

  const ensureTeam = (rawId: string): NormalizedStandingRow => {
    const cleanTeamId = rawId.replace(/^t-/, '');
    const existing = table.get(cleanTeamId);
    if (existing) return existing;
    const row: NormalizedStandingRow = {
      rank: 0,
      teamId: cleanTeamId,
      teamName: teamDisplayName(teamMap, rawId),
      teamLogo: teamDisplayLogo(teamMap, rawId),
      played: 0,
      win: 0,
      draw: 0,
      lose: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      goalsDiff: 0,
      points: 0,
    };
    table.set(cleanTeamId, row);
    return row;
  };

  for (const m of matches) {
    if (
      m.status !== 'FT' ||
      typeof m.home_score !== 'number' ||
      typeof m.away_score !== 'number' ||
      m.home_team_id === null ||
      m.away_team_id === null
    ) {
      continue;
    }

    const home = ensureTeam(String(m.home_team_id));
    const away = ensureTeam(String(m.away_team_id));

    home.played += 1;
    away.played += 1;
    home.goalsFor += m.home_score;
    home.goalsAgainst += m.away_score;
    away.goalsFor += m.away_score;
    away.goalsAgainst += m.home_score;
    totalGoals += m.home_score + m.away_score;

    if (m.home_score > m.away_score) {
      home.win += 1;
      home.points += 3;
      away.lose += 1;
    } else if (m.home_score < m.away_score) {
      away.win += 1;
      away.points += 3;
      home.lose += 1;
    } else {
      home.draw += 1;
      away.draw += 1;
      home.points += 1;
      away.points += 1;
    }
  }

  const rows = Array.from(table.values()).map((row) => ({
    ...row,
    goalsDiff: row.goalsFor - row.goalsAgainst,
  }));

  rows.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalsDiff !== a.goalsDiff) return b.goalsDiff - a.goalsDiff;
    if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
    return a.teamName.localeCompare(b.teamName, 'tr');
  });

  rows.forEach((row, idx) => {
    row.rank = idx + 1;
  });

  return { rows, totalGoals };
}

const getLeaguePageData = cache(async (rawId: string): Promise<LeaguePageData> => {
  const cleanId = rawId.replace(/^l-/, '');
  const year = new Date().getFullYear();
  const candidateLeagueIds = Array.from(new Set([rawId, `l-${cleanId}`, cleanId]));

  // 1. API-Football (opsiyonel birincil kaynak)
  let apiLeague: {
    name?: string;
    country?: string;
    logo?: string;
    season?: number | string;
    standings?: ApiStandingRow[][];
  } | null = null;

  try {
    let json = await fetchApiFootball(`/standings?league=${cleanId}&season=${year}`, 21600);
    if (!json?.response?.length) {
      json = await fetchApiFootball(`/standings?league=${cleanId}&season=${year - 1}`, 21600);
    }
    apiLeague = json?.response?.[0]?.league || null;
  } catch {
    apiLeague = null;
  }

  // 2. Supabase (kalici yedek + mac listesi)
  let dbLeague: DbLeagueRow | null = null;
  let dbMatches: DbMatchRow[] = [];
  const teamMap = new Map<string, DbTeamRow>();

  try {
    const { data: leagueRow } = await supabaseAdmin
      .from('leagues')
      .select('id, name, country, logo_url')
      .in('id', candidateLeagueIds)
      .maybeSingle();

    dbLeague = (leagueRow as DbLeagueRow | null) || null;

    const queryLeagueIds = dbLeague
      ? Array.from(new Set([...candidateLeagueIds, String(dbLeague.id)]))
      : candidateLeagueIds;

    const { data: matchRows } = await supabaseAdmin
      .from('matches')
      .select(
        'id, league_id, fixture_date, kickoff_time, status, home_team_id, away_team_id, home_score, away_score'
      )
      .in('league_id', queryLeagueIds)
      .order('fixture_date', { ascending: false })
      .limit(120);

    dbMatches = (matchRows as DbMatchRow[] | null) || [];

    const teamIds = new Set<string>();
    for (const m of dbMatches) {
      if (m.home_team_id !== null) teamIds.add(String(m.home_team_id));
      if (m.away_team_id !== null) teamIds.add(String(m.away_team_id));
    }

    if (teamIds.size > 0) {
      const { data: teamRows } = await supabaseAdmin
        .from('teams')
        .select('id, name, logo_url, country')
        .in('id', Array.from(teamIds));

      for (const t of (teamRows as DbTeamRow[] | null) || []) {
        teamMap.set(String(t.id), t);
      }
    }
  } catch {
    dbLeague = null;
    dbMatches = [];
  }

  const hasApiStandings = Boolean(apiLeague?.standings?.[0]?.length);
  const { rows: computedStandings, totalGoals } = buildStandingsFromMatches(dbMatches, teamMap);

  const standings: NormalizedStandingRow[] = hasApiStandings
    ? (apiLeague?.standings?.[0] || []).map((row) => ({
        rank: row.rank,
        teamId: String(row.team.id).replace(/^t-/, ''),
        teamName: row.team.name,
        teamLogo: row.team.logo || null,
        played: row.all.played,
        win: row.all.win,
        draw: row.all.draw,
        lose: row.all.lose,
        goalsFor: row.all.goals?.for ?? 0,
        goalsAgainst: row.all.goals?.against ?? 0,
        goalsDiff: row.goalsDiff,
        points: row.points,
      }))
    : computedStandings;

  const standingSource: 'api' | 'supabase' | 'none' = hasApiStandings
    ? 'api'
    : computedStandings.length > 0
      ? 'supabase'
      : 'none';

  const toView = (m: DbMatchRow): LeagueMatchView => {
    const homeRaw = String(m.home_team_id ?? '');
    const awayRaw = String(m.away_team_id ?? '');
    return {
      id: String(m.id),
      dateLabel: formatShortDate(m.fixture_date),
      status: m.status || 'NS',
      kickoffTime: m.kickoff_time || '-',
      homeId: homeRaw.startsWith('t-') ? homeRaw : `t-${homeRaw}`,
      homeName: teamDisplayName(teamMap, homeRaw),
      homeLogo: teamDisplayLogo(teamMap, homeRaw),
      awayId: awayRaw.startsWith('t-') ? awayRaw : `t-${awayRaw}`,
      awayName: teamDisplayName(teamMap, awayRaw),
      awayLogo: teamDisplayLogo(teamMap, awayRaw),
      homeScore: m.home_score,
      awayScore: m.away_score,
    };
  };

  const completedRaw = dbMatches.filter((m) => m.status === 'FT');
  const activeOrUpcomingRaw = dbMatches.filter((m) => m.status !== 'FT');

  const hasRealContent = Boolean(apiLeague || (dbLeague && dbMatches.length > 0) || dbMatches.length > 0);
  const name = apiLeague?.name || dbLeague?.name || `Lig #${cleanId}`;
  const country = apiLeague?.country || dbLeague?.country || 'World';
  const logo = apiLeague?.logo || dbLeague?.logo_url || null;
  const season = apiLeague?.season ? String(apiLeague.season) : String(year);

  return {
    cleanId,
    hasRealContent,
    name,
    country,
    logo,
    season,
    standingSource,
    standings,
    recentMatches: completedRaw.slice(0, 12).map(toView),
    upcomingMatches: activeOrUpcomingRaw.slice(0, 12).map(toView),
    totalMatchesCount: dbMatches.length,
    completedMatchesCount: completedRaw.length,
    totalGoals,
  };
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const data = await getLeaguePageData(id);

  if (!data.hasRealContent) {
    return {
      title: 'Lig Verisi Bulunamadı',
      robots: { index: false, follow: true },
    };
  }

  const leaderNote =
    data.standings.length > 0 ? ` Lider: ${data.standings[0].teamName} (${data.standings[0].points} puan).` : '';
  const description = `${data.country} - ${data.name} ${data.season} sezonu puan durumu, son maç sonuçları ve fikstür akışı.${leaderNote}`.trim();

  return {
    title: `${data.name} Puan Durumu ve Maçları (${data.season})`,
    description,
    alternates: {
      canonical: `https://limonscore.com/lig/l-${data.cleanId}`,
    },
    openGraph: {
      title: `${data.name} | LimonScore`,
      description,
      url: `https://limonscore.com/lig/l-${data.cleanId}`,
      type: 'website',
      images: data.logo ? [data.logo] : [],
    },
  };
}

export default async function LeaguePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getLeaguePageData(id);

  if (!data.hasRealContent) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-950">
        <div className="flex-1">
          <EmptyDetailState kind="league" />
        </div>
        <SiteFooter />
      </div>
    );
  }

  const avgGoals =
    data.completedMatchesCount > 0
      ? (data.totalGoals / data.completedMatchesCount).toFixed(2)
      : null;

  const leader = data.standings[0];
  const uniqueSummaryParts: string[] = [
    `${data.name} (${data.country}) ${data.season} sezonu için LimonScore veritabanında ${data.totalMatchesCount} karşılaşma ve ${data.standings.length} takımlık sıralama kaydı takip ediliyor.`,
  ];
  if (leader) {
    uniqueSummaryParts.push(
      `Mevcut tabloda lider konumda ${leader.teamName} (${leader.points} puan, ${leader.goalsDiff >= 0 ? `+${leader.goalsDiff}` : leader.goalsDiff} averaj) yer alıyor.`
    );
  }
  if (avgGoals && data.completedMatchesCount > 0) {
    uniqueSummaryParts.push(
      `Tamamlanan ${data.completedMatchesCount} karşılaşmada maç başına ortalama ${avgGoals} gol kaydedildi.`
    );
  }

  const facts: string[] = [
    `Ülke: ${data.country}`,
    `Sezon: ${data.season}`,
    data.standings.length > 0 ? `Takım: ${data.standings.length}` : '',
    data.completedMatchesCount > 0 ? `Biten Maç: ${data.completedMatchesCount}` : '',
    avgGoals ? `Gol Ortalaması: ${avgGoals}` : '',
  ].filter(Boolean);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <main className="flex-1 w-full max-w-5xl mx-auto p-4 md:p-8 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-lime-400 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Ana Sayfaya Dön
        </Link>

        <header className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center gap-5">
          {data.logo && (
            <img
              src={data.logo}
              alt={data.name}
              className="w-16 h-16 object-contain shrink-0"
            />
          )}
          <div>
            <h1 className="text-2xl font-bold text-white">{data.name}</h1>
            <p className="text-slate-400 text-sm mt-1">
              {data.country} &bull; Sezon {data.season}
            </p>
          </div>
        </header>

        <DetailContextSummary
          kind="league"
          title={data.name}
          subtitle={`${data.country} • ${data.season}`}
          summary={uniqueSummaryParts.join(' ')}
          facts={facts}
        />

        {data.standings.length > 0 && (
          <section className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <h2 className="inline-flex items-center gap-2 text-sm font-bold text-white">
                <Trophy className="w-4 h-4 text-lime-400" />
                {data.standingSource === 'api'
                  ? 'Resmi Puan Durumu'
                  : 'Tamamlanan Son Maçlara Göre Geçici Sıralama'}
              </h2>
              {data.standingSource === 'supabase' && (
                <span className="text-[11px] text-slate-400">
                  Kayıtlı {data.completedMatchesCount} biten maçtan hesaplandı
                </span>
              )}
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="py-3 px-3 w-10">#</th>
                      <th className="py-3 px-3">Takım</th>
                      <th className="py-3 px-2 text-center">O</th>
                      <th className="py-3 px-2 text-center">G</th>
                      <th className="py-3 px-2 text-center">B</th>
                      <th className="py-3 px-2 text-center">M</th>
                      <th className="py-3 px-2 text-center">AV</th>
                      <th className="py-3 px-3 text-center font-bold text-white">P</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {data.standings.map((row) => (
                      <tr key={row.teamId} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-2.5 px-3 font-mono font-bold text-slate-400">
                          {row.rank}
                        </td>
                        <td className="py-2.5 px-3">
                          <Link
                            href={`/takim/t-${row.teamId}`}
                            className="flex items-center gap-2.5 hover:text-lime-400 transition-colors"
                          >
                            {row.teamLogo && (
                              <img
                                src={row.teamLogo}
                                alt={row.teamName}
                                className="w-5 h-5 object-contain shrink-0"
                              />
                            )}
                            <span className="font-semibold text-white">{row.teamName}</span>
                          </Link>
                        </td>
                        <td className="py-2.5 px-2 text-center text-slate-300">{row.played}</td>
                        <td className="py-2.5 px-2 text-center text-slate-300">{row.win}</td>
                        <td className="py-2.5 px-2 text-center text-slate-300">{row.draw}</td>
                        <td className="py-2.5 px-2 text-center text-slate-300">{row.lose}</td>
                        <td className="py-2.5 px-2 text-center text-slate-300">{row.goalsDiff}</td>
                        <td className="py-2.5 px-3 text-center font-mono font-bold text-lime-400">
                          {row.points}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {(data.upcomingMatches.length > 0 || data.recentMatches.length > 0) && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {data.upcomingMatches.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                <h2 className="inline-flex items-center gap-2 text-sm font-bold text-white">
                  <Calendar className="w-4 h-4 text-lime-400" />
                  Güncel ve Yaklaşan Maçlar
                </h2>
                <ul className="divide-y divide-slate-800/70">
                  {data.upcomingMatches.map((m) => (
                    <li key={m.id} className="py-2.5">
                      <Link
                        href={`/mac/${m.id}`}
                        className="flex items-center justify-between gap-3 text-xs hover:text-lime-400 transition-colors"
                      >
                        <span className="text-slate-400 shrink-0 w-14">
                          {m.status === 'LIVE' ? 'Canlı' : m.dateLabel}
                        </span>
                        <span className="flex-1 text-slate-100 font-medium truncate">
                          {m.homeName} - {m.awayName}
                        </span>
                        <span className="font-mono font-bold text-lime-400 shrink-0">
                          {m.homeScore !== null && m.awayScore !== null
                            ? `${m.homeScore}:${m.awayScore}`
                            : m.kickoffTime}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {data.recentMatches.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                <h2 className="inline-flex items-center gap-2 text-sm font-bold text-white">
                  <Calendar className="w-4 h-4 text-lime-400" />
                  Son Tamamlanan Sonuçlar
                </h2>
                <ul className="divide-y divide-slate-800/70">
                  {data.recentMatches.map((m) => (
                    <li key={m.id} className="py-2.5">
                      <Link
                        href={`/mac/${m.id}`}
                        className="flex items-center justify-between gap-3 text-xs hover:text-lime-400 transition-colors"
                      >
                        <span className="text-slate-400 shrink-0 w-14">{m.dateLabel}</span>
                        <span className="flex-1 text-slate-100 font-medium truncate">
                          {m.homeName} - {m.awayName}
                        </span>
                        <span className="font-mono font-bold text-white shrink-0">
                          {m.homeScore ?? '-'}:{m.awayScore ?? '-'}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        <aside className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
          <div className="inline-flex items-center gap-2 text-slate-300">
            <BookOpen className="w-4 h-4 text-lime-400 shrink-0" />
            <span>
              Lig tablolarındaki eşitlik bozma, ikili averaj ve istatistik yorumlama kurallarını rehberlerimizde inceleyin.
            </span>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/rehber/puan-durumu-ve-averaj-kurallari"
              className="font-semibold text-lime-400 hover:underline"
            >
              Averaj Rehberi
            </Link>
            <Link
              href="/rehber/xg-gol-beklentisi-nedir"
              className="font-semibold text-lime-400 hover:underline"
            >
              xG Rehberi
            </Link>
          </div>
        </aside>
      </main>
      <SiteFooter />
    </div>
  );
}