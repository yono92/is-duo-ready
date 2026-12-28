import { expect, it } from 'vitest';
import { fixtureApps } from '@/lib/data/fixtures';
import { compareFavorites, readFavorites } from '@/lib/directory/favorites';
import { citedVersions, matchingVersion } from '@/lib/directory/versions';
import { defaultQuery, selectApps } from '@/lib/directory/query';
import type { RealDirectoryApp, SupportStatus } from '@/lib/directory/types';

it('orders browsing by public status within each group and leaves name searches in chart order', () => {
  const states: SupportStatus[] = ['unknown', 'unsupported', 'planned', 'partial', 'supported'];
  const apps = states.map((status, index) => ({
    ...fixtureApps[index],
    status,
    chartRank: index + 1,
    aliases: ['match'],
  }));
  const home = selectApps(apps, defaultQuery, 'en');
  expect(home.apps.map((app) => app.chartRank)).toEqual([5, 4, 3, 1, 2]);
  expect(
    selectApps(apps, { ...defaultQuery, q: 'match' }, 'ko').apps.map((app) => app.chartRank),
  ).toEqual([1, 2, 3, 4, 5]);
  expect(selectApps(apps, { ...defaultQuery, q: 'absent' }, 'ko').categoryStats).toEqual(
    home.categoryStats,
  );
});

it('compares only exact documented versions, independent of the current store version', () => {
  const app: RealDirectoryApp = {
    ...fixtureApps[0],
    fictional: false,
    storeUrl: 'https://apps.apple.com/kr/app/id990000000',
    supportVersion: '1.2',
    currentVersion: '2.0',
    investigationReason: null,
    previousSlugs: [],
    features: [],
    evidence: [
      {
        id: 'test',
        title: 'Test',
        kind: 'developer',
        url: 'https://example.com',
        quote: 'Fictional test only',
        supportVersion: '1.1',
        country: 'KR',
      },
    ],
  };
  const versions = citedVersions(app);
  expect(versions).toEqual(['1.2', '1.1']);
  expect(matchingVersion(' v1.2 ', versions)).toBe('1.2');
  expect(matchingVersion('1.20', versions)).toBeUndefined();
  expect(matchingVersion('2.0', versions)).toBeUndefined();
  expect(citedVersions({ ...app, status: 'planned' })).toEqual([]);
  expect(citedVersions({ ...app, evidence: [] })).toEqual([]);
});

it('keeps unavailable entries distinct from changes and follows store IDs across renames', () => {
  const a = { id: '101', status: 'unknown' as const, names: { ko: '가', en: 'A' } };
  const b = { ...a, id: '102' };
  const saved = readFavorites(JSON.stringify([a, b]), false)!;
  expect(readFavorites(JSON.stringify([a]), true)).toBeNull();
  expect(readFavorites(JSON.stringify([b, b]), false)).toBeNull();
  expect(readFavorites('invalid', false)).toBeNull();
  expect(compareFavorites(saved, null).some((row) => row.changed)).toBe(false);
  const rows = compareFavorites(saved, [{ id: b.id, slug: 'new-slug', status: 'partial' }]);
  expect(rows[0]).toMatchObject({ saved: b, changed: true, app: { slug: 'new-slug' } });
  expect(rows[1]).toMatchObject({ saved: a, changed: false, app: undefined });
  expect(saved[1].status).toBe('unknown');
});
