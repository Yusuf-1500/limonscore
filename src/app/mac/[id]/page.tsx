import { EntityLogo } from '@/components/ui/EntityLogo';
import { MatchStatsCard } from '@/components/match/MatchStatsCard';
import { ContextualGuideCard, type ConfirmedGuideSlug } from '@/components/match/ContextualGuideCard';
import { SiteFooter } from '@/components/SiteFooter';
import { EmptyDetailState } from '@/components/EmptyDetailState';
import { DetailContextSummary } from '@/components/DetailContextSummary';
import type { Metadata } from 'next';
import Link from 'next/link';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { PitchView } from '@/components/PitchView';
import { ArrowLeft, MapPin, UserCheck, Trophy } from 'lucide-react';

export const runtime = 'edge';

interface PageProps {
  params: { id: string };
}

async function getMatchWithDetails(rawId: string) {
  const matchId = rawId.startsWith('f-') ? rawId : `f-${rawId}`;
  const fixtureId = matchId.replace(/^f-/, '');

  const [{ data: match }, { data: cache }] = await Promise.all([
    supabaseAdmin
      .from('matches')
      .select(`
        *,
        home_team:teams!matches_home_team_id_fkey(*),
        away_team:teams!matches_away_team_id_fkey(*),
        league:leagues!matches_league_id_fkey(*)
      `)
      .eq('id', matchId)
      .maybeSingle(),
    supabaseAdmin
      .from('match_details_cache')
      .select('*')
      .eq('fixture_id', fixtureId)
      .maybeSingle(),
  ]);

  return { match, cache };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { match } = await getMatchWithDetails(params.id);

  if (!match) {
    return {
      title: 'Maç Kaydı Bulunamadı',
      description: 'Aradığınız maç kaydına ulaşılamadı.',
      robots: { index: false, follow: true },
    };
  }

  const scoreStr =
    match.home_score !== null && match.away_score !== null
      ? `${match.home_score} - ${match.away_score}`
      : match.kickoff_time;

  const title = `${match.home_team?.name} (${scoreStr}) ${match.away_team?.name}`;
  const description = `${match.league?.country} - ${match.league?.name} canlı maç skoru, goller, istatistikler ve 2D kadro dizilişi — limonscore.com`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://limonscore.com/mac/${match.id}`,
    },
    openGraph: {
      title,
      description,
      siteName: 'LimonScore',
      url: `https://limonscore.com/mac/${match.id}`,
      type: 'website',
      images: match.home_team?.logo_url ? [match.home_team.logo_url] : [],
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}

export default async function SingleMatchPage({ params }: PageProps) {
  const { match, cache } = await getMatchWithDetails(params.id);

  if (!match) {
    return (<div className="min-h-screen flex flex-col bg-slate-950"><div className="flex-1"><EmptyDetailState kind="match" /></div><SiteFooter /></div>);
  }

  const events = cache?.events ?? [];
  const statistics = cache?.statistics ?? [];
  const lineups = cache?.lineups ?? [];
  const hasVarEvent = events.some((ev: any) => String(ev?.type || '').toLowerCase() === 'var');
  const guideSlug: ConfirmedGuideSlug = hasVarEvent
    ? 'ofsayt-ve-var-kurallari-rehberi'
    : statistics.length > 0
      ? 'xg-gol-beklentisi-nedir'
      : 'futbol-dizilisleri-taktik-rehberi';
  const rawStandings = Array.isArray(cache?.standings) ? cache.standings : [];
  const standings = (Array.isArray(rawStandings[0]) ? rawStandings[0] : rawStandings).filter((r: any) => r && r.team);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-12">
      <div className="border-b border-slate-800/80 bg-slate-950/60">
        <div className="max-w-4xl mx-auto px-4 h-11 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-lime-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-lg"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-lime-400" />
            {'Tüm Maçlar'}
          </Link>
          <span className="text-[11px] font-medium text-slate-400 truncate">
            {match.league?.country ? `${match.league.country} • ` : ''}{match.league?.name || ''}
          </span>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 pt-6 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 mb-5">
            {match.league?.logo_url && (
              <EntityLogo src={match.league.logo_url} alt={match.league.name} size="xs" />
            )}
            <span>
              {match.league?.country} — {match.league?.name}
            </span>
          </div>

          <div className="grid grid-cols-3 items-center text-center gap-4">
            <div className="flex flex-col items-center gap-2">
              {match.home_team?.logo_url && (
                <EntityLogo src={match.home_team.logo_url} alt={match.home_team.name} size="xl" priority />
              )}
              <Link href={`/takim/${match.home_team_id}`} className="text-sm sm:text-base font-bold text-white hover:text-lime-400 transition">{match.home_team?.name}</Link>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-3xl sm:text-4xl font-black font-mono text-white">
                {match.home_score ?? '-'} : {match.away_score ?? '-'}
              </div>
              <span className="mt-2 px-3 py-0.5 rounded-full text-xs font-bold bg-lime-400/20 text-lime-400">
                {match.status === 'LIVE'
                  ? `${match.minute}' Canlı`
                  : match.status === 'FT'
                  ? 'Maç Sonucu'
                  : match.status === 'HT'
                  ? 'İlk Yarı'
                  : match.kickoff_time}
              </span>
              {match.ht_home !== null && (
                <span className="text-xs text-slate-500 mt-1">
                  İY: {match.ht_home} - {match.ht_away}
                </span>
              )}
            </div>

            <div className="flex flex-col items-center gap-2">
              {match.away_team?.logo_url && (
                <EntityLogo src={match.away_team.logo_url} alt={match.away_team.name} size="xl" priority />
              )}
              <Link href={`/takim/${match.away_team_id}`} className="text-sm sm:text-base font-bold text-white hover:text-lime-400 transition">{match.away_team?.name}</Link>
            </div>
          </div>

          {(match.venue_name || match.referee_name) && (
            <div className="mt-5 pt-3 border-t border-slate-800 flex flex-wrap justify-center gap-4 text-xs text-slate-400">
              {match.venue_name && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {match.venue_name}
                </span>
              )}
              {match.referee_name && (
                <span className="flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5" /> {match.referee_name}
                </span>
              )}
            </div>
          )}
        </div>

        <DetailContextSummary
          kind="match"
          title={`${match.home_team?.name || ''} vs ${match.away_team?.name || ''}`.trim()}
          subtitle={match.league?.name || undefined}
        />

        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 text-xs text-slate-400 leading-relaxed space-y-1.5">
          <h2 className="text-slate-200 font-bold text-xs uppercase tracking-wider">
            Karşılaşma Özeti ve Maç Merkezi Bilgisi
          </h2>
          <p>
            {match.home_team?.name} ile {match.away_team?.name} arasındaki {match.league?.name || 'futbol'} karşılaşmasına ait güncel skor, maç olayları, istatistikler, 2D saha dizilimi ve puan durumu bu sayfada bir araya getirilir.
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-lime-400 font-medium">
            {match.home_team_id && <Link href={`/takim/${match.home_team_id}`} className="hover:underline">{match.home_team?.name} Takım Sayfası →</Link>}
            {match.away_team_id && <Link href={`/takim/${match.away_team_id}`} className="hover:underline">{match.away_team?.name} Takım Sayfası →</Link>}
            {match.league_id && <Link href={`/lig/${match.league_id}`} className="hover:underline">{match.league?.name || 'Lig'} Puan Durumu →</Link>}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Maç Olayları
              </h3>
              {events.length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center">Bu karşılaşma için henüz gol, kart veya oyuncu değişikliği kaydı paylaşılmadı; maç başladığında veya veri güncellendiğinde olay akışı burada görünür.</p>
              ) : (
                <div className="space-y-2">
                  {events.map((ev: any, idx: number) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-800/40"
                    >
                      <span className="font-mono font-bold text-lime-400">{ev.time?.elapsed}&apos;</span>
                      <span className="font-semibold text-slate-100">{ev.player?.name}</span>
                      <span className="text-slate-400 text-[11px]">{ev.type}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <MatchStatsCard statistics={statistics} homeName={match.home_team?.name} awayName={match.away_team?.name} />
          </div>

          <div>
            <PitchView lineups={lineups} events={events} />
          </div>
        </div>

        {standings.length > 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-lime-400" /> Puan Durumu
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left tabular-nums-strict">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-800">
                    <th className="py-2">#</th>
                    <th className="py-2">Takım</th>
                    <th className="py-2 text-center">O</th>
                    <th className="py-2 text-center">AV</th>
                    <th className="py-2 text-right">P</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {standings.map((row: any) => (
                    <tr key={row.team.id}>
                      <td className="py-2 font-mono text-slate-400">{row.rank}</td>
                      <td className="py-2 flex items-center gap-2">
                        <EntityLogo src={row.team.logo} alt={row.team.name} size="xs" />
                        <span>{row.team.name}</span>
                      </td>
                      <td className="py-2 text-center font-mono">{row.all?.played ?? '-'}</td>
                      <td className="py-2 text-center font-mono">{row.goalsDiff}</td>
                      <td className="py-2 text-right font-mono font-bold text-lime-400">{row.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
            <ContextualGuideCard slug={guideSlug} />
      </main>
      <SiteFooter />
    </div>
  );
}
