import { EntityLogo } from '@/components/ui/EntityLogo';
import { cache } from 'react';
import type { Metadata } from 'next';
import { SiteFooter } from '@/components/SiteFooter';
import Link from 'next/link';
import { EmptyDetailState } from '@/components/EmptyDetailState';
import { DetailContextSummary } from '@/components/DetailContextSummary';
import { fetchApiFootball } from '@/lib/apiFootball';

export const runtime = 'edge';

function getCandidateSeasons(): number[] {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const currentSeason = month >= 7 ? year : year - 1;
  return [currentSeason, currentSeason - 1, 2024];
}

const getPlayerPageData = cache(async (id: string) => {
  const seasons = Array.from(new Set(getCandidateSeasons()));

  let statData: any = null;
  for (const s of seasons) {
    const statJson = await fetchApiFootball(`/players?id=${id}&season=${s}`, 21600);
    if (statJson?.response?.length) {
      statData = statJson.response[0];
      break;
    }
  }

  let profilePlayer: any = null;
  if (!statData) {
    const profileJson = await fetchApiFootball(`/players/profiles?player=${id}`, 21600);
    profilePlayer = profileJson?.response?.[0]?.player || null;
  }

  return { statData, profilePlayer };
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const { statData, profilePlayer } = await getPlayerPageData(id);
  const p = statData?.player || profilePlayer;

  if (!p?.name) {
    return {
      title: 'Oyuncu Profili Bulunamadı',
      robots: { index: false, follow: true },
    };
  }

  const teamName = statData?.statistics?.[0]?.team?.name || '';
  const descParts = [
    `${p.name} oyuncu profili`,
    p.nationality ? `(${p.nationality})` : '',
    p.position ? `— Mevki: ${p.position}.` : '',
    teamName ? `Kulüp: ${teamName}.` : '',
    'Temel bilgiler ve mevcut sezon istatistikleri LimonScore üzerinde.',
  ].filter(Boolean);
  const description = descParts.join(' ').trim();

  return {
    title: `${p.name} — Oyuncu Profili ve İstatistikleri`,
    description,
    alternates: {
      canonical: `https://limonscore.com/oyuncu/${id}`,
    },
    openGraph: {
      title: `${p.name} | LimonScore`,
      description,
      url: `https://limonscore.com/oyuncu/${id}`,
      type: 'profile',
      images: p.photo ? [p.photo] : [],
    },
  };
}

export default async function PlayerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { statData, profilePlayer } = await getPlayerPageData(id);

  const player = statData?.player || profilePlayer;
  const stat = statData?.statistics?.[0] || null;

  if (!player) {
    return (<div className="min-h-screen flex flex-col bg-slate-950"><div className="flex-1"><EmptyDetailState kind="player" /></div><SiteFooter /></div>);
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <main className="flex-1 w-full p-4 md:p-8 max-w-4xl mx-auto space-y-6">
      <Link href="/" className="text-xs text-lime-400 hover:underline">&larr; Ana Sayfaya Dön</Link>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6">
        <EntityLogo src={player.photo} alt={player.name} size="3xl" shape="circle" priority className="border-2 border-lime-400/40 bg-slate-800" />
        <div className="text-center sm:text-left flex-1 space-y-1.5">
          <h1 className="text-2xl font-black text-white">{player.name}</h1>
          <p className="text-slate-400 text-sm">
            {player.nationality || '-'} {player.age ? `• ${player.age} yaş` : ''}{' '}
            {player.position ? `• ${player.position}` : ''}
          </p>
          {(player.height || player.weight) && (
            <p className="text-xs text-slate-500">
              Boy: {player.height || '-'} &bull; Kilo: {player.weight || '-'}
            </p>
          )}
          {stat?.team && (
            <div className="pt-2">
              <Link
                href={`/takim/t-${stat.team.id}`}
                className="inline-flex items-center gap-2 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl hover:border-lime-400/50 transition"
              >
                <EntityLogo src={stat.team.logo} alt={stat.team.name} size="sm" />
                <span className="text-xs font-semibold text-white">{stat.team.name}</span>
              </Link>
            </div>
          )}
        </div>
      </div>
      <DetailContextSummary
          kind="player"
          title={player.name}
          subtitle={player.position || player.nationality || undefined}
          summary={`${player.name}${player.nationality ? ` (${player.nationality})` : ''}${player.age ? `, ${player.age} yaşında` : ''}${player.position ? ` ${player.position} mevkiinde` : ''} forma giyen oyuncunun profil bilgileri${stat?.team?.name ? ` ve ${stat.team.name} dönemine ait mevcut istatistikleri` : ''} bu sayfada derlenir.`}
          facts={[
            player.nationality ? `Uyruk: ${player.nationality}` : '',
            player.age ? `Yaş: ${player.age}` : '',
            player.position ? `Mevki: ${player.position}` : '',
            stat?.team?.name ? `Kulüp: ${stat.team.name}` : '',
            player.height ? `Boy: ${player.height}` : '',
          ].filter(Boolean)}
        />

      {stat && (
        <div className="space-y-2">
          <div className="text-xs text-slate-400 px-1">
            Sezon İstatistikleri ({stat.league?.name} {stat.league?.season})
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
              <span className="text-xs text-slate-400 block">Maç</span>
              <span className="text-2xl font-black text-white">{stat.games?.appearences ?? 0}</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
              <span className="text-xs text-slate-400 block">Gol</span>
              <span className="text-2xl font-black text-lime-400">{stat.goals?.total ?? 0}</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
              <span className="text-xs text-slate-400 block">Asist</span>
              <span className="text-2xl font-black text-white">{stat.goals?.assists ?? 0}</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
              <span className="text-xs text-slate-400 block">Reyting</span>
              <span className="text-2xl font-black text-amber-400">
                {stat.games?.rating ? Number(stat.games.rating).toFixed(2) : '-'}
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
      <SiteFooter />
    </div>
  );
}