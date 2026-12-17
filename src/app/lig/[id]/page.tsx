import { EntityLogo } from '@/components/ui/EntityLogo';
import { LeagueBackLink, LeagueSeasonLine, LeagueStandingsHeader, LeagueMatchesHeading, LeagueLiveLabel, LeagueGuidesAside, LeagueMatchDate } from '@/components/league/LeagueLocalizedText';
import { LeagueStandingsTable } from '@/components/league/LeagueStandingsTable';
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
  form?: string | null;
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
  form?: string | null;
}

interface LeagueMatchView {
  id: string;
  dateLabel: string;
  fixtureDate?: string | null;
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

  const formMap = new Map<string, string>();
  if (!hasApiStandings && dbMatches.length > 0) {
    const finishedSorted = [...dbMatches]
      .filter(
        (m) =>
          ['FT', 'AET', 'PEN'].includes(String(m.status || '').toUpperCase()) &&
          typeof m.home_score === 'number' &&
          typeof m.away_score === 'number'
      )
      .sort((a, b) => {
        const ta = a.fixture_date ? new Date(a.fixture_date).getTime() : 0;
        const tb = b.fixture_date ? new Date(b.fixture_date).getTime() : 0;
        return ta - tb;
      });
    for (const m of finishedSorted) {
      const hId = String(m.home_team_id ?? '').replace(/^t-/, '');
      const aId = String(m.away_team_id ?? '').replace(/^t-/, '');
      if (!hId || !aId) continue;
      const hs = m.home_score as number;
      const as = m.away_score as number;
      const hRes = hs > as ? 'W' : hs < as ? 'L' : 'D';
      const aRes = as > hs ? 'W' : as < hs ? 'L' : 'D';
      formMap.set(hId, ((formMap.get(hId) || '') + hRes).slice(-5));
      formMap.set(aId, ((formMap.get(aId) || '') + aRes).slice(-5));
    }
  }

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
        form: row.form || null,
      }))
    : computedStandings.map((row) => ({
        ...row,
        form: formMap.get(row.teamId) || null,
      }));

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
      fixtureDate: m.fixture_date || null,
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
  const toKickoffMinutes = (t?: string | null): number => {
    const hit = String(t || '').match(/^(\d{1,2}):(\d{2})/);
    return hit ? Number(hit[1]) * 60 + Number(hit[2]) : 9999;
  };
  const activeOrUpcomingRaw = dbMatches
    .filter((m) => m.status !== 'FT')
    .sort((a, b) => {
      const aLive = a.status === 'LIVE' ? 0 : 1;
      const bLive = b.status === 'LIVE' ? 0 : 1;
      if (aLive !== bLive) return aLive - bLive;
      const da = String(a.fixture_date || '').slice(0, 10);
      const db = String(b.fixture_date || '').slice(0, 10);
      if (da !== db) return da.localeCompare(db);
      return toKickoffMinutes(a.kickoff_time) - toKickoffMinutes(b.kickoff_time);
    });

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

  const enSummaryParts: string[] = [
    `${data.name} (${data.country}) ${data.season} season tracks ${data.totalMatchesCount} matches and ${data.standings.length} ranked teams in LimonScore.`,
  ];
  if (leader) {
    enSummaryParts.push(`Current leader: ${leader.teamName} (${leader.points} pts, ${leader.goalsDiff >= 0 ? `+${leader.goalsDiff}` : leader.goalsDiff} GD).`);
  }
  if (avgGoals && data.completedMatchesCount > 0) {
    enSummaryParts.push(`Across ${data.completedMatchesCount} completed matches, the average is ${avgGoals} goals per match.`);
  }

  const ruSummaryParts: string[] = [
    `${data.name} (${data.country}), \u0441\u0435\u0437\u043E\u043D ${data.season}: ${data.totalMatchesCount} \u043C\u0430\u0442\u0447\u0435\u0439 \u0438 ${data.standings.length} \u043A\u043E\u043C\u0430\u043D\u0434 \u0432 \u0431\u0430\u0437\u0435 LimonScore.`,
  ];
  if (leader) {
    ruSummaryParts.push(`\u041B\u0438\u0434\u0435\u0440 \u0442\u0430\u0431\u043B\u0438\u0446\u044B: ${leader.teamName} (${leader.points} \u043E\u0447\u043A., ${leader.goalsDiff >= 0 ? `+${leader.goalsDiff}` : leader.goalsDiff} \u0420\u041C).`);
  }
  if (avgGoals && data.completedMatchesCount > 0) {
    ruSummaryParts.push(`\u0412 ${data.completedMatchesCount} \u0437\u0430\u0432\u0435\u0440\u0448. \u043C\u0430\u0442\u0447\u0430\u0445 \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C \u0437\u0430\u0431\u0438\u0442о ${avgGoals} \u0433\u043E\u043B\u0430 \u0437\u0430 \u0438\u0433\u0440\u0443.`);
  }

  const localizedSummary = {
    tr: uniqueSummaryParts.join(' '),
    en: enSummaryParts.join(' '),
    ru: ruSummaryParts.join(' '),
  };

  const localizedFacts = {
    tr: facts,
    en: [
      `Country: ${data.country}`,
      `Season: ${data.season}`,
      data.standings.length > 0 ? `Teams: ${data.standings.length}` : '',
      data.completedMatchesCount > 0 ? `Completed Matches: ${data.completedMatchesCount}` : '',
      avgGoals ? `Avg Goals: ${avgGoals}` : '',
    ].filter(Boolean),
    ru: [
      `\u0421\u0442\u0440\u0430\u043D\u0430: ${data.country}`,
      `\u0421\u0435\u0437\u043E\u043D: ${data.season}`,
      data.standings.length > 0 ? `\u041A\u043E\u043C\u0430\u043D\u0434: ${data.standings.length}` : '',
      data.completedMatchesCount > 0 ? `\u0421\u044B\u0433\u0440\u0430\u043D\u043E: ${data.completedMatchesCount}` : '',
      avgGoals ? `\u0421\u0440\u0435\u0434. \u0433\u043E\u043B\u043E\u0432: ${avgGoals}` : '',
    ].filter(Boolean),
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <main className="flex-1 w-full max-w-5xl mx-auto p-4 md:p-8 space-y-6">
        <LeagueBackLink />

        <header className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center gap-5">
          {data.logo && (
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-slate-100/95 p-2.5 ring-1 ring-white/10">
              <EntityLogo src={data.logo} alt={data.name} size="full" priority />
            </div>
          )}
          <div>
            <h1 className="text-2xl font-bold text-white">{data.name}</h1>
            <LeagueSeasonLine country={data.country} season={data.season} />
          </div>
        </header>

        <DetailContextSummary
          kind="league"
          title={data.name}
          subtitle={`${data.country} • ${data.season}`}
          summary={uniqueSummaryParts.join(' ')}
          localizedSummary={localizedSummary}
          facts={facts}
          localizedFacts={localizedFacts}
        />

        {data.standings.length > 0 && (
          <section className="space-y-2.5">
            <LeagueStandingsHeader isOfficial={data.standingSource === 'api'} completedMatchesCount={data.completedMatchesCount} />
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <LeagueStandingsTable rows={data.standings} showZones={data.standingSource === 'api'} />
            </div>
          </section>
        )}

        {(data.upcomingMatches.length > 0 || data.recentMatches.length > 0) && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {data.upcomingMatches.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                <LeagueMatchesHeading variant="all" />
                <ul className="divide-y divide-slate-800/70">
                  {data.upcomingMatches.map((m) => (
                    <li key={m.id} className="py-2.5">
                      <Link
                        href={`/mac/${m.id}`}
                        className="flex items-center justify-between gap-3 text-xs hover:text-lime-400 transition-colors"
                      >
                        <span className="text-slate-400 shrink-0 w-16">
                            {m.status === 'LIVE' ? <LeagueLiveLabel /> : <LeagueMatchDate isoDate={m.fixtureDate} fallback={m.dateLabel} />}
                          </span>
                        <span className="flex-1 text-slate-100 font-medium truncate">
                          {m.homeName} - {m.awayName}
                        </span>
                        <span className="font-bold text-lime-400 shrink-0 tabular-nums-strict">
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
                <LeagueMatchesHeading variant="recent" />
                <ul className="divide-y divide-slate-800/70">
                  {data.recentMatches.map((m) => (
                    <li key={m.id} className="py-2.5">
                      <Link
                        href={`/mac/${m.id}`}
                        className="flex items-center justify-between gap-3 text-xs hover:text-lime-400 transition-colors"
                      >
                        <span className="text-slate-400 shrink-0 w-16"><LeagueMatchDate isoDate={m.fixtureDate} fallback={m.dateLabel} /></span>
                        <span className="flex-1 text-slate-100 font-medium truncate">
                          {m.homeName} - {m.awayName}
                        </span>
                        <span className="font-bold text-white shrink-0 tabular-nums-strict">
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

        <LeagueGuidesAside />
      </main>
      <SiteFooter />
    </div>
  );
}