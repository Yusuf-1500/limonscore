import { cache } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, User, BookOpen } from 'lucide-react';
import { EmptyDetailState } from '@/components/EmptyDetailState';
import { DetailContextSummary } from '@/components/DetailContextSummary';
import { SiteFooter } from '@/components/SiteFooter';
import { fetchApiFootball } from '@/lib/apiFootball';

export const runtime = 'edge';

interface CoachCareerItem {
  team?: {
    id?: number | string;
    name?: string;
    logo?: string | null;
  };
  start?: string | null;
  end?: string | null;
}

interface CoachData {
  id?: number | string;
  name: string;
  photo?: string | null;
  nationality?: string | null;
  age?: number | null;
  career?: CoachCareerItem[];
}

interface ApiCoachResponse {
  response?: CoachData[];
}

const getCoachData = cache(async (id: string): Promise<CoachData | null> => {
  try {
    const json = (await fetchApiFootball(`/coachs?id=${id}`, 21600)) as ApiCoachResponse | null;
    return json?.response?.[0] || null;
  } catch {
    return null;
  }
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const coach = await getCoachData(id);

  if (!coach) {
    return {
      title: 'Teknik Direktör Kaydı Bulunamadı',
      robots: { index: false, follow: true },
    };
  }

  const careerCount = coach.career?.length || 0;
  const activeClub = coach.career?.find((item) => !item.end && item.team?.name)?.team?.name;
  const descParts: string[] = [
    `${coach.name} teknik direktör profili`,
    coach.nationality ? `(${coach.nationality})` : '',
    activeClub ? `— Güncel takım: ${activeClub}.` : '.',
    careerCount > 0 ? `Kariyerinde kayıtlı ${careerCount} kulüp görevi bulunuyor.` : '',
  ].filter(Boolean);

  const description = descParts.join(' ').replace(/\s+\./g, '.').trim();

  return {
    title: `${coach.name} — Teknik Direktör Profili ve Kariyeri`,
    description,
    alternates: {
      canonical: `https://limonscore.com/antrenor/${id}`,
    },
    openGraph: {
      title: `${coach.name} | LimonScore`,
      description,
      url: `https://limonscore.com/antrenor/${id}`,
      type: 'profile',
      images: coach.photo ? [coach.photo] : [],
    },
  };
}

export default async function CoachPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const coach = await getCoachData(id);

  if (!coach) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-950">
        <div className="flex-1">
          <EmptyDetailState kind="coach" />
        </div>
        <SiteFooter />
      </div>
    );
  }

  const careerList = coach.career || [];
  const activeClub = careerList.find((item) => !item.end && item.team?.name)?.team?.name;
  const summaryParts: string[] = [
    `${coach.name}${coach.nationality ? `, ${coach.nationality} uyruklu` : ''} teknik direktör olarak LimonScore veri kayıtlarında yer alıyor.`,
  ];
  if (activeClub) {
    summaryParts.push(`Mevcut kayıtlara göre ${activeClub} bünyesinde görev yapıyor.`);
  }
  if (careerList.length > 0) {
    summaryParts.push(`Kariyer geçmişinde toplam ${careerList.length} dönem/kulüp kaydı listeleniyor.`);
  }

  const facts: string[] = [
    coach.nationality ? `Uyruk: ${coach.nationality}` : '',
    coach.age ? `Yaş: ${coach.age}` : '',
    activeClub ? `Güncel Kulüp: ${activeClub}` : '',
    careerList.length > 0 ? `Kayıtlı Dönem: ${careerList.length}` : '',
  ].filter(Boolean);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <main className="flex-1 w-full max-w-4xl mx-auto p-4 md:p-8 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-lime-400 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Ana Sayfaya Dön
        </Link>

        <header className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center gap-6">
          {coach.photo ? (
            <img
              src={coach.photo}
              alt={coach.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-lime-400/40 bg-slate-800 shrink-0"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-slate-800 border-2 border-lime-400/40 flex items-center justify-center shrink-0">
              <User className="w-8 h-8 text-slate-400" />
            </div>
          )}
          <div>
            <h1 className="text-2xl font-bold text-white">{coach.name}</h1>
            <p className="text-slate-400 text-sm mt-1">
              {coach.nationality || 'Bilinmiyor'}
              {coach.age ? ` • ${coach.age} yaş` : ''}
            </p>
          </div>
        </header>

        <DetailContextSummary
          kind="coach"
          title={coach.name}
          subtitle={coach.nationality || undefined}
          summary={summaryParts.join(' ')}
          facts={facts}
        />

        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold text-white">Kariyer Geçmişi</h2>
          {careerList.length === 0 ? (
            <p className="text-xs text-slate-400">
              Bu teknik direktör için kayıtlı takım geçmişi bulunmuyor.
            </p>
          ) : (
            <div className="space-y-2.5">
              {careerList.map((item, idx) => {
                const teamId = item.team?.id;
                const teamName = item.team?.name || 'Bilinmeyen Takım';
                const rowContent = (
                  <>
                    <div className="flex items-center gap-3 min-w-0">
                      {item.team?.logo && (
                        <img
                          src={item.team.logo}
                          alt={teamName}
                          className="w-7 h-7 object-contain shrink-0"
                        />
                      )}
                      <span className="text-sm font-medium text-white truncate">{teamName}</span>
                    </div>
                    <span className="text-xs text-slate-400 shrink-0">
                      {item.start || '-'} &mdash; {item.end || 'Devam ediyor'}
                    </span>
                  </>
                );

                return teamId ? (
                  <Link
                    key={`${teamId}-${idx}`}
                    href={`/takim/t-${teamId}`}
                    className="flex items-center justify-between gap-3 bg-slate-950 border border-slate-800 hover:border-lime-400/50 rounded-xl p-3 transition-colors"
                  >
                    {rowContent}
                  </Link>
                ) : (
                  <div
                    key={`career-${idx}`}
                    className="flex items-center justify-between gap-3 bg-slate-950 border border-slate-800 rounded-xl p-3"
                  >
                    {rowContent}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <aside className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
          <span className="inline-flex items-center gap-2 text-slate-300">
            <BookOpen className="w-4 h-4 text-lime-400 shrink-0" />
            Modern futbolda teknik direktörlerin tercih ettiği 4-3-3, 4-2-3-1 ve 3-5-2 sistemlerini karşılaştırın.
          </span>
          <Link
            href="/rehber/futbol-dizilisleri-taktik-rehberi"
            className="font-semibold text-lime-400 hover:underline shrink-0"
          >
            Taktik Rehberi
          </Link>
        </aside>
      </main>
      <SiteFooter />
    </div>
  );
}