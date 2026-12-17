import { cache } from 'react';
import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { EmptyDetailState } from '@/components/EmptyDetailState';
import { fetchApiFootball } from '@/lib/apiFootball';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { TeamHubClient } from '@/components/TeamHubClient';

export const runtime = 'edge';

import type { Metadata } from 'next';

interface DbTeamRecord {
  id: string | number;
  name: string;
  country: string | null;
  logo_url: string | null;
}

const getTeamRecord = cache(async (id: string): Promise<{ cleanId: string; teamObj: any; dbTeam: DbTeamRecord | null }> => {
  const cleanId = id.replace(/^t-/, '');
  let teamObj: any = null;
  try {
    const teamJson = await fetchApiFootball(`/teams?id=${cleanId}`, 21600);
    teamObj = teamJson?.response?.[0] || null;
  } catch {
    teamObj = null;
  }

  let dbTeam: DbTeamRecord | null = null;
  if (!teamObj) {
    try {
      const { data } = await supabaseAdmin
        .from('teams')
        .select('id, name, country, logo_url')
        .in('id', [id, `t-${cleanId}`, cleanId])
        .maybeSingle();
      dbTeam = (data as unknown as DbTeamRecord | null) ?? null;
    } catch {
      dbTeam = null;
    }
  }

  return { cleanId, teamObj, dbTeam };
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const { cleanId, teamObj, dbTeam } = await getTeamRecord(id);
  const teamName = teamObj?.team?.name || dbTeam?.name || null;
  const country = teamObj?.team?.country || dbTeam?.country || '';

  if (!teamName) {
    return {
      title: 'Takım Kaydı Bulunamadı',
      robots: { index: false, follow: true },
    };
  }

  const countryPart = country ? ' (' + country + ')' : '';
  const description = `${teamName}${countryPart} canlı maç sonuçları, fikstür, puan durumu ve kadro bilgileri LimonScore’da.`;

  return {
    title: `${teamName} — Skorlar, Fikstür ve Kadro`,
    description,
    alternates: {
      canonical: `https://limonscore.com/takim/t-${cleanId}`,
    },
    openGraph: {
      title: `${teamName} | LimonScore`,
      description,
      url: `https://limonscore.com/takim/t-${cleanId}`,
      type: 'website',
    },
  };
}

export default async function TeamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { cleanId, teamObj, dbTeam } = await getTeamRecord(id);

  if (!teamObj && !dbTeam) {
    return (<div className="min-h-screen flex flex-col bg-slate-950"><div className="flex-1"><EmptyDetailState kind="team" /></div><SiteFooter /></div>);
  }

  const resolvedId = String(teamObj?.team?.id || cleanId);
  const normalizedTeam = {
    name: teamObj?.team?.name || dbTeam?.name,
    logo: teamObj?.team?.logo || dbTeam?.logo_url,
    country: teamObj?.team?.country || dbTeam?.country || '',
    founded: teamObj?.team?.founded || null,
    venue: teamObj?.venue || null,
  };

    const teamCandidateIds = Array.from(new Set([id, `t-${resolvedId}`, resolvedId]));
  const ssrMatchesMap = new Map<string, {
    id: string | number;
    fixture_date: string | null;
    kickoff_time: string | null;
    status: string | null;
    home_team_id: string | number | null;
    away_team_id: string | number | null;
    home_score: number | null;
    away_score: number | null;
  }>();
  const ssrTeamNameMap = new Map<string, string>();

  try {
    const [{ data: homeRows }, { data: awayRows }] = await Promise.all([
      supabaseAdmin
        .from('matches')
        .select('id, fixture_date, kickoff_time, status, home_team_id, away_team_id, home_score, away_score')
        .in('home_team_id', teamCandidateIds)
        .order('fixture_date', { ascending: false })
        .limit(8),
      supabaseAdmin
        .from('matches')
        .select('id, fixture_date, kickoff_time, status, home_team_id, away_team_id, home_score, away_score')
        .in('away_team_id', teamCandidateIds)
        .order('fixture_date', { ascending: false })
        .limit(8),
    ]);

    for (const row of [...(homeRows || []), ...(awayRows || [])]) {
      ssrMatchesMap.set(String(row.id), row);
    }

    const oppIds = new Set<string>();
    ssrMatchesMap.forEach((m) => {
      if (m.home_team_id !== null) oppIds.add(String(m.home_team_id));
      if (m.away_team_id !== null) oppIds.add(String(m.away_team_id));
    });

    if (oppIds.size > 0) {
      const { data: oppTeams } = await supabaseAdmin
        .from('teams')
        .select('id, name')
        .in('id', Array.from(oppIds));
      for (const t of oppTeams || []) {
        ssrTeamNameMap.set(String(t.id), String(t.name));
      }
    }
  } catch {
    // SSR ozeti opsiyoneldir; hata durumunda TeamHubClient tek basina render edilir.
  }

  const ssrMatches = Array.from(ssrMatchesMap.values())
    .sort((a, b) => String(b.fixture_date || '').localeCompare(String(a.fixture_date || '')))
    .slice(0, 10);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <div className="flex-1">
        <TeamHubClient team={normalizedTeam} cleanId={resolvedId} />
        {ssrMatches.length > 0 && (
          <section className="max-w-5xl mx-auto px-4 pb-6 pt-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-3">
              <h2 className="text-sm font-bold text-white">
                {normalizedTeam.name} — Kayıtlı Son ve Güncel Maçlar
              </h2>
              <ul className="divide-y divide-slate-800/70">
                {ssrMatches.map((m) => {
                  const homeName =
                    ssrTeamNameMap.get(String(m.home_team_id)) ||
                    `Takım #${String(m.home_team_id ?? '').replace(/^t-/, '')}`;
                  const awayName =
                    ssrTeamNameMap.get(String(m.away_team_id)) ||
                    `Takım #${String(m.away_team_id ?? '').replace(/^t-/, '')}`;
                  const scoreText =
                    m.home_score !== null && m.away_score !== null
                      ? `${m.home_score} : ${m.away_score}`
                      : m.kickoff_time || '-';
                  return (
                    <li key={String(m.id)} className="py-2">
                      <Link
                        href={`/mac/${m.id}`}
                        className="flex items-center justify-between gap-3 text-xs hover:text-lime-400 transition-colors"
                      >
                        <span className="truncate text-slate-200 font-medium">
                          {homeName} - {awayName}
                        </span>
                        <span className="font-mono font-bold text-lime-400 shrink-0">
                          {scoreText}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}