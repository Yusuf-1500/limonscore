import type { MetadataRoute } from 'next';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { GUIDES } from '@/lib/guides';

export const runtime = 'edge';

interface SitemapMatchRow {
  id: string | number;
  league_id: string | number | null;
  home_team_id: string | number | null;
  away_team_id: string | number | null;
  fixture_date: string | null;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://limonscore.com';
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'always', priority: 1.0 },
    { url: `${baseUrl}/rehber`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
  ];

  const guideRoutes: MetadataRoute.Sitemap = GUIDES.map((guide) => ({
    url: `${baseUrl}/rehber/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  try {
    const { data: matches } = await supabaseAdmin
      .from('matches')
      .select('id, league_id, home_team_id, away_team_id, fixture_date')
      .order('fixture_date', { ascending: false })
      .limit(600);

    const safeMatches = (matches as SitemapMatchRow[] | null) || [];
    const activeLeagueIds = new Set<string>();
    const activeTeamIds = new Set<string>();

    const matchRoutes: MetadataRoute.Sitemap = [];
    for (const m of safeMatches) {
      if (m.league_id !== null && String(m.league_id).trim() !== '') {
        activeLeagueIds.add(String(m.league_id).replace(/^l-/, ''));
      }
      if (m.home_team_id !== null && String(m.home_team_id).trim() !== '') {
        activeTeamIds.add(String(m.home_team_id).replace(/^t-/, ''));
      }
      if (m.away_team_id !== null && String(m.away_team_id).trim() !== '') {
        activeTeamIds.add(String(m.away_team_id).replace(/^t-/, ''));
      }

      const parsedDate = m.fixture_date ? new Date(m.fixture_date) : now;
      const lastModified = Number.isNaN(parsedDate.getTime()) ? now : parsedDate;

      matchRoutes.push({
        url: `${baseUrl}/mac/${m.id}`,
        lastModified,
        changeFrequency: 'hourly',
        priority: 0.65,
      });
    }

    const leagueRoutes: MetadataRoute.Sitemap = Array.from(activeLeagueIds)
      .slice(0, 200)
      .map((cleanLeagueId) => ({
        url: `${baseUrl}/lig/l-${cleanLeagueId}`,
        lastModified: now,
        changeFrequency: 'daily',
        priority: 0.8,
      }));

    const teamRoutes: MetadataRoute.Sitemap = Array.from(activeTeamIds)
      .slice(0, 600)
      .map((cleanTeamId) => ({
        url: `${baseUrl}/takim/t-${cleanTeamId}`,
        lastModified: now,
        changeFrequency: 'daily',
        priority: 0.75,
      }));

    return [...staticRoutes, ...guideRoutes, ...leagueRoutes, ...teamRoutes, ...matchRoutes];
  } catch (err) {
    console.error('Sitemap generation failed:', err);
    return [...staticRoutes, ...guideRoutes];
  }
}