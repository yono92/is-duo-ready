import { dataSource } from '@/lib/data/directory';
import { queryPublicStatuses } from '@/lib/data/postgres-query';
import { database } from '@/lib/db/server';
import { publicSupportStatus } from '@/lib/directory/types';

const headers = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };

export async function GET() {
  const source = dataSource();
  if (source === 'fixtures') {
    const { fixtureApps } = await import('@/lib/data/fixtures');
    const apps = fixtureApps
      .filter((app) => app.fictional && app.country === 'KR' && app.publication === 'published')
      .map((app) => ({ id: app.slug, slug: app.slug, status: publicSupportStatus(app.status) }));
    return Response.json({ fictional: true, apps }, { headers });
  }
  if (source === 'postgres') {
    try {
      const apps = await database(null, queryPublicStatuses);
      return Response.json({ fictional: false, apps }, { headers });
    } catch {
      console.error('Unable to load public app statuses.');
    }
  }
  return new Response(null, { status: 503, headers });
}
