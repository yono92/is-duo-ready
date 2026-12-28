import type { DatabaseClient } from '../db/types.ts';
import type {
  DirectoryQuery,
  DirectoryResult,
  Locale,
  RealDirectoryApp,
  PublicHistory,
  DirectoryStats,
} from '../directory/types.ts';
import { assertDirectoryStats } from '../directory/stats.ts';
import { coreAppStoreIds } from '../directory/core-apps.ts';
import { publicSupportStatus, type SupportStatus } from '../directory/types.ts';
const PAGE_SIZE = 24;

// No favorite IDs are sent by the browser. Return only public identifiers and status.
export async function queryPublicStatuses(db: DatabaseClient) {
  const { rows } = await db.query<{ id: string; slug: string; status: SupportStatus }>(
    `SELECT substring(snapshot->>'storeUrl' from '/id([0-9]+)$') AS id, slug,
       snapshot->>'status' AS status
     FROM public.directory_entries WHERE country='KR' AND publication='published'`,
  );
  return rows
    .filter((row) => row.id)
    .map((row) => ({ ...row, status: publicSupportStatus(row.status) }));
}

// Call only inside an anonymous-role transaction. All query input is bound data;
// ORDER BY fragments below are a closed allow-list, never interpolated user SQL.
export async function queryDirectory(
  db: DatabaseClient,
  query: DirectoryQuery,
  locale: Locale,
): Promise<DirectoryResult> {
  const where = `($2='all' OR snapshot->>'category'=$2)
    AND ($3='all' OR snapshot->>'status'=$3 OR ($3='unknown' AND snapshot->>'status'='unsupported'))
    AND strpos(lower(normalize(concat_ws(' ', snapshot->'names'->>'ko', snapshot->'names'->>'en',
      (SELECT string_agg(value,' ') FROM jsonb_array_elements_text(snapshot->'aliases'))),NFC)),lower(normalize($1,NFC)))>0`;
  const language = locale === 'ko' ? 'ko' : 'en';
  const nameOrder = `snapshot->'names'->>'${language}',slug`;
  const chartKind =
    query.sort === 'familiar'
      ? 'top-free'
      : query.sort === 'top-free' || query.sort === 'top-paid'
        ? query.sort
        : null;
  // Core membership always reads the free chart, independently of the selected sort.
  // Missing chart tables fall back to editorial membership during additive rollout.
  const available = (
    await db.query<{ available: boolean }>(
      "SELECT to_regclass('public.app_chart_rankings') IS NOT NULL AS available",
    )
  ).rows[0].available;
  const rankings = available
    ? `SELECT app_id,chart_kind,rank,source_url,observed_at FROM public.app_chart_rankings WHERE country='KR'`
    : `SELECT NULL::uuid AS app_id,NULL::text AS chart_kind,NULL::integer AS rank,NULL::text AS source_url,NULL::timestamptz AS observed_at WHERE false`;
  const supportOrder = `CASE snapshot->>'status' WHEN 'supported' THEN 0 WHEN 'partial' THEN 1 WHEN 'planned' THEN 2 ELSE 3 END`;
  const sort =
    query.sort === 'familiar'
      ? `core DESC,${query.q ? '' : supportOrder + ','}chart_rank ASC NULLS LAST,${nameOrder}`
      : chartKind
        ? `CASE WHEN snapshot->>'status'='supported' THEN 0 ELSE 1 END,chart_rank ASC NULLS LAST,${nameOrder}`
        : query.sort === 'updated'
          ? `support_changed_at DESC,${nameOrder}`
          : query.sort === 'name'
            ? nameOrder
            : `${supportOrder},reviewed_at DESC,${nameOrder}`;
  // Counts, filtering, page clamping and rows share one PostgreSQL statement snapshot.
  // Separate SELECTs under READ COMMITTED can otherwise disagree during publication.
  const result = await db.query<{
    apps: RealDirectoryApp[];
    total: number;
    page: number;
    pages: number;
    stats: DirectoryStats;
    categoryStats: DirectoryResult['categoryStats'];
    ranking: DirectoryResult['ranking'];
  }>(
    `WITH rankings AS MATERIALIZED (${rankings}), selected_rankings AS MATERIALIZED (
      SELECT * FROM rankings WHERE chart_kind=$5
    ), published AS MATERIALIZED (
      SELECT e.*,r.rank AS chart_rank,
        (coalesce(substring(e.snapshot->>'storeUrl' from '/id([0-9]+)')=ANY($6::text[]),false)
          OR EXISTS(SELECT 1 FROM rankings f WHERE f.app_id=e.app_id AND f.chart_kind='top-free')) AS core
      FROM public.directory_entries e
      LEFT JOIN selected_rankings r ON r.app_id=e.app_id
      WHERE e.publication='published' AND e.country='KR'
    ), scoped AS MATERIALIZED (
      SELECT * FROM published WHERE ${where}
    ), pagination AS (
      SELECT count(*)::int AS total,greatest(1,(count(*)+${PAGE_SIZE - 1})/${PAGE_SIZE})::int AS pages FROM scoped
    ), bounds AS (
      SELECT *,least(greatest(1,$4::int),pages) AS page FROM pagination
    ), ordered AS (
      SELECT app_id,snapshot,chart_rank,core,row_number() OVER(ORDER BY ${sort}) AS position FROM scoped
      ORDER BY ${sort} LIMIT ${PAGE_SIZE} OFFSET (SELECT (page-1)*${PAGE_SIZE} FROM bounds)
    ), category_counts AS (
      SELECT snapshot->>'category' AS category, count(*)::int AS total,
        count(*) FILTER(WHERE snapshot->>'status'='supported')::int AS supported
      FROM published GROUP BY snapshot->>'category'
    ), overview AS (
      SELECT jsonb_build_object('total',count(*)::int,
        'supported',count(*) FILTER(WHERE snapshot->>'status'='supported')::int,
        'partial',count(*) FILTER(WHERE snapshot->>'status'='partial')::int,
        'planned',count(*) FILTER(WHERE snapshot->>'status'='planned')::int,
        'unknown',count(*) FILTER(WHERE snapshot->>'status'='unknown')::int,
        'unsupported',count(*) FILTER(WHERE snapshot->>'status'='unsupported')::int) AS stats
      FROM published
    )
    SELECT bounds.*,overview.stats,
      coalesce((SELECT jsonb_agg(category_counts ORDER BY category) FROM category_counts),'[]'::jsonb) AS "categoryStats",
      (SELECT jsonb_build_object('sourceUrl',min(source_url),'observedAt',min(observed_at))
        FROM selected_rankings HAVING count(*)>0) AS ranking,
      coalesce((SELECT jsonb_agg(snapshot || jsonb_build_object('iconUrl',
        CASE WHEN EXISTS(SELECT 1 FROM public.app_icon_assets i WHERE i.app_id=ordered.app_id)
        THEN '/api/app-icons/' || app_id::text ELSE NULL END,'chartRank',chart_rank,'core',core) ORDER BY position) FROM ordered),'[]'::jsonb) AS apps
    FROM bounds CROSS JOIN overview`,
    [query.q, query.category, query.status, query.page, chartKind, coreAppStoreIds],
  );
  const row = result.rows[0];
  return { ...row, stats: assertDirectoryStats(row.stats) };
}

export async function queryApp(
  db: DatabaseClient,
  slug: string,
): Promise<{ id: string; app: RealDirectoryApp } | { redirect: string } | null> {
  const { rows } = await db.query<{ app_id: string; slug: string; snapshot: RealDirectoryApp }>(
    `SELECT app_id,slug,snapshot || jsonb_build_object('iconUrl',
      CASE WHEN EXISTS(SELECT 1 FROM public.app_icon_assets i WHERE i.app_id=directory_entries.app_id)
      THEN '/api/app-icons/' || app_id::text ELSE NULL END) AS snapshot FROM public.directory_entries
    WHERE publication='published' AND (slug=$1 OR snapshot->'previousSlugs' ? $1)
    ORDER BY (slug=$1) DESC LIMIT 1`,
    [slug],
  );
  if (!rows.length) return null;
  const row = rows[0];
  return row.slug === slug ? { id: row.app_id, app: row.snapshot } : { redirect: row.slug };
}

// Published apps only, in the requested order; unpublished or unknown slugs are omitted.
export async function queryAppsBySlugs(
  db: DatabaseClient,
  slugs: string[],
): Promise<RealDirectoryApp[]> {
  const { rows } = await db.query<{ snapshot: RealDirectoryApp }>(
    `SELECT snapshot || jsonb_build_object('iconUrl',
      CASE WHEN EXISTS(SELECT 1 FROM public.app_icon_assets i WHERE i.app_id=e.app_id)
      THEN '/api/app-icons/' || app_id::text ELSE NULL END) AS snapshot
    FROM public.directory_entries e
    WHERE publication='published' AND country='KR' AND slug=ANY($1::text[])
    ORDER BY array_position($1::text[],slug)`,
    [slugs],
  );
  return rows.map((row) => row.snapshot);
}

export async function queryHistory(
  db: DatabaseClient,
  requestedPage = 1,
  appId: string | null = null,
): Promise<{ items: PublicHistory[]; total: number; page: number; pages: number }> {
  // Detail history shows changes after registration. Filter before counting/paging
  // so an initial entry cannot create an empty section or a redundant next page.
  const where = `e.publication='published' AND ($1::uuid IS NULL OR h.app_id=$1::uuid)
    AND ($1::uuid IS NULL OR h.before_snapshot IS NOT NULL)`;
  const total = (
    await db.query<{ total: number }>(
      `SELECT count(*)::integer AS total FROM public.support_history h
    JOIN public.directory_entries e ON e.app_id=h.app_id WHERE ${where}`,
      [appId],
    )
  ).rows[0].total;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(1, requestedPage), pages);
  const { rows } = await db.query<{ entry: PublicHistory }>(
    `SELECT jsonb_build_object('id',h.id,'slug',e.slug,'names',e.snapshot->'names',
    'beforeStatus',h.before_snapshot->>'status','afterStatus',h.after_snapshot->>'status',
    'reason',h.change_reason,'changedAt',h.changed_at) AS entry
    FROM public.support_history h JOIN public.directory_entries e ON e.app_id=h.app_id
    WHERE ${where} ORDER BY h.changed_at DESC,h.id LIMIT $2 OFFSET $3`,
    [appId, PAGE_SIZE, (page - 1) * PAGE_SIZE],
  );
  return { items: rows.map((row) => row.entry), total, page, pages };
}
