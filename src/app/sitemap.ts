import type { MetadataRoute } from 'next';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { GUIDES } from '@/lib/guides';

export const runtime = 'edge';

interface SitemapMatchRow {
  id: string | number;
  league_id: string | number | null;
  fixture_date: string | null;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://limonscore.com';
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'always', priority: 1.0 },
    { url: `${baseUrl}/rehber`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
  ];

  const guideRoutes: MetadataRoute.Sitemap = GUIDES.map((guide) => ({
    url: `${baseUrl}/rehber/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  try {
    const { data: matches } = await supabaseAdmin
      .from('matches')
      .select('id, league_id, fixture_date')
      .order('fixture_date', { ascending: false })
      .limit(600);

    const safeMatches = (matches as SitemapMatchRow[] | null) || [];
    const leagueMatchCounts = new Map<string, number>();

    for (const m of safeMatches) {
      if (m.league_id !== null && String(m.league_id).trim() !== '') {
        const cleanLeagueId = String(m.league_id).replace(/^l-/, '');
        leagueMatchCounts.set(cleanLeagueId, (leagueMatchCounts.get(cleanLeagueId) || 0) + 1);
      }
    }

    const activeLeagueIds = Array.from(leagueMatchCounts.entries())
      .filter(([, count]) => count >= 4)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 25)
      .map(([cleanId]) => cleanId);

    const leagueRoutes: MetadataRoute.Sitemap = activeLeagueIds.map((cleanLeagueId) => ({
      url: `${baseUrl}/lig/l-${cleanLeagueId}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.75,
    }));

    return [...staticRoutes, ...guideRoutes, ...leagueRoutes];
  } catch (err) {
    console.error('Sitemap generation failed:', err);
    return [...staticRoutes, ...guideRoutes];
  }
}
