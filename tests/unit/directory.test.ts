import { describe, expect, it } from 'vitest';
import {
  parseQuery,
  queryString,
  changeQuery,
  selectApps,
  defaultQuery,
} from '@/lib/directory/query';
import { fixtureApps } from '@/lib/data/fixtures';
describe('directory URL contract', () => {
  it('maps retired status links and fixtures into the public information-missing filter', () => {
    const query = parseQuery({ status: 'unsupported', category: 'music', q: 'test', page: '2' });
    expect(query).toEqual({
      ...defaultQuery,
      status: 'unknown',
      category: 'music',
      q: 'test',
      page: 2,
    });
    expect(queryString(query)).toContain('status=unknown');
    const apps = [
      { ...fixtureApps[0], status: 'unknown' as const },
      { ...fixtureApps[1], status: 'unsupported' as const },
      { ...fixtureApps[2], status: 'supported' as const },
    ];
    const result = selectApps(apps, { ...defaultQuery, status: 'unknown' }, 'ko');
    expect(result.total).toBe(2);
    expect(result.apps.map((app) => app.slug).sort()).toEqual([apps[0].slug, apps[1].slug].sort());
    expect(apps[1].status).toBe('unsupported');
  });
  it('normalizes legacy collections into one catalogue without losing explicit filters', () => {
    expect(parseQuery({})).toEqual(defaultQuery);
    for (const collection of ['core', 'all', 'bogus']) {
      expect(parseQuery({ collection, q: 'local', category: 'music', page: '2' })).toEqual({
        ...defaultQuery,
        q: 'local',
        category: 'music',
        page: 2,
      });
    }
    const legacySupport = parseQuery({ collection: 'supported', q: 'notes', page: '2' });
    expect(legacySupport).toEqual({ ...defaultQuery, q: 'notes', status: 'supported', page: 2 });
    expect(queryString(legacySupport)).toBe('q=notes&status=supported&page=2');
    for (const status of ['all', 'supported', 'planned', 'unknown', 'unsupported'] as const) {
      const query = parseQuery({ collection: 'supported', status });
      expect(query.status).toBe(status === 'unsupported' ? 'unknown' : status);
      expect(queryString(query)).not.toContain('collection');
    }
    expect(parseQuery({ collection: 'supported', status: 'bogus' }).status).toBe('supported');
  });
  it('keeps search and category when changing status, resetting only pagination', () => {
    const query = { ...defaultQuery, q: 'notes', category: 'productivity' as const, page: 2 };
    expect(changeQuery(query, { status: 'supported' })).toEqual({
      ...query,
      status: 'supported',
      page: 1,
    });
    expect(changeQuery({ ...query, status: 'supported' }, { q: 'paper' })).toEqual({
      ...query,
      q: 'paper',
      status: 'supported',
      page: 1,
    });
  });
  it('promotes familiar apps while retaining specialists and global support counts', () => {
    const apps = [
      { ...fixtureApps[0], core: false, status: 'unknown' as const, chartRank: 1 },
      { ...fixtureApps[1], core: true, status: 'supported' as const, chartRank: null },
      { ...fixtureApps[2], core: false, status: 'supported' as const, chartRank: null },
      { ...fixtureApps[3], core: false, status: 'unknown' as const },
      { ...fixtureApps[4], core: true, publication: 'draft' as const },
    ];
    const all = selectApps(apps, defaultQuery, 'ko');
    expect(all.apps.slice(0, 2).map((app) => app.slug)).toEqual([apps[1].slug, apps[0].slug]);
    expect(all.categoryStats.reduce((sum, item) => sum + item.total, 0)).toBe(4);
    expect(all.categoryStats.reduce((sum, item) => sum + item.supported, 0)).toBe(2);
    expect(all.total).toBe(4);
    expect(all.stats).toEqual({
      total: 4,
      supported: 2,
      partial: 0,
      planned: 0,
      unknown: 2,
      unsupported: 0,
    });
    const supported = selectApps(apps, { ...defaultQuery, status: 'supported' }, 'ko');
    expect(supported.total).toBe(2);
    expect(supported.stats).toEqual(all.stats);
    expect(supported.categoryStats).toEqual(all.categoryStats);
    expect(selectApps(apps, parseQuery({ q: apps[3].names.en }), 'en').apps[0].slug).toBe(
      apps[3].slug,
    );
    expect(selectApps(apps, { ...defaultQuery, q: 'no-match' }, 'ko').stats).toEqual(all.stats);
    const unranked = selectApps(
      apps.map((app) => ({ ...app, chartRank: null })),
      defaultQuery,
      'en',
    );
    expect(unranked.apps[0].slug).toBe(apps[1].slug);
    expect(unranked.total).toBe(4);
  });
  it('normalizes malformed and duplicated inputs', () => {
    expect(
      parseQuery({
        q: ['  메모  ', 'ignored'],
        page: '-1',
        category: 'bogus',
        status: 'bogus',
        sort: 'bad',
      }),
    ).toEqual({ ...defaultQuery, q: '메모' });
    expect(parseQuery({ page: '1.5' }).page).toBe(1);
    expect(parseQuery({ page: '99999999' }).page).toBe(10000);
    expect(parseQuery({ q: 'a'.repeat(101) }).q).toHaveLength(100);
  });
  it('roundtrips query and resets page on search/filter/sort', () => {
    const query = { ...defaultQuery, q: '메모 & notes', status: 'supported' as const, page: 2 };
    expect(parseQuery(Object.fromEntries(new URLSearchParams(queryString(query))))).toEqual(query);
    expect(changeQuery(query, { category: 'graphics-design' }).page).toBe(1);
    expect(changeQuery(query, { page: 3 }).page).toBe(3);
    for (const sort of [
      'familiar',
      'top-free',
      'top-paid',
      'recommended',
      'updated',
      'name',
    ] as const) {
      const sorted = { ...defaultQuery, sort };
      expect(parseQuery(Object.fromEntries(new URLSearchParams(queryString(sorted))))).toEqual(
        sorted,
      );
    }
  });
  it('normalizes the legacy creativity category and emits the canonical URL slug', () => {
    const legacy = parseQuery({ category: 'creativity', status: 'supported' });
    const canonical = parseQuery({ category: 'graphics-design', status: 'supported' });
    expect(legacy).toEqual(canonical);
    expect(queryString(legacy)).toBe('category=graphics-design&status=supported');
    expect(selectApps(fixtureApps, legacy, 'ko').apps.map((app) => app.slug)).toEqual(
      selectApps(fixtureApps, canonical, 'ko').apps.map((app) => app.slug),
    );
  });
  it('filters the explicit App Store category assignments independently of UI language', () => {
    const examples = {
      productivity: 'sample-01',
      'graphics-design': 'sample-02',
      music: 'sample-03',
      books: 'sample-07',
      travel: 'sample-04',
      navigation: 'sample-20',
      'photo-video': 'sample-22',
      entertainment: 'sample-15',
      lifestyle: 'sample-08',
    } as const;
    for (const [category, slug] of Object.entries(examples)) {
      const query = parseQuery({ category });
      const korean = selectApps(fixtureApps, query, 'ko');
      const english = selectApps(fixtureApps, query, 'en');
      expect(korean.apps.some((app) => app.slug === slug)).toBe(true);
      expect(korean.apps.every((app) => app.category === category && app.country === 'KR')).toBe(
        true,
      );
      expect(korean.apps.map((app) => app.slug).sort()).toEqual(
        english.apps.map((app) => app.slug).sort(),
      );
    }
  });
  it('searches both languages and aliases in either UI language', () => {
    for (const locale of ['ko', 'en'] as const) {
      for (const q of ['종이숲', 'PAPER GROVE', 'notes', '메모'])
        expect(
          selectApps(fixtureApps, { ...defaultQuery, q }, locale).apps.some(
            (a) => a.slug === 'sample-01',
          ),
        ).toBe(true);
    }
  });
  it('intersects filters, paginates and clamps, hides drafts', () => {
    const filtered = selectApps(
      fixtureApps,
      { ...defaultQuery, category: 'graphics-design', status: 'supported' },
      'en',
    );
    expect(filtered.total).toBeGreaterThan(0);
    expect(
      filtered.apps.every((a) => a.category === 'graphics-design' && a.status === 'supported'),
    ).toBe(true);
    expect(selectApps(fixtureApps, defaultQuery, 'en').apps).toHaveLength(24);
    expect(selectApps(fixtureApps, { ...defaultQuery, page: 100 }, 'en').apps).toHaveLength(6);
    expect(
      selectApps([{ ...fixtureApps[0], publication: 'draft' }], defaultQuery, 'en').total,
    ).toBe(0);
  });
  it('sorts by support review/change dates, never collection dates', () => {
    const a = {
      ...fixtureApps[0],
      reviewedAt: '2026-01-01T00:00:00Z',
      supportChangedAt: '2026-05-01T00:00:00Z',
    };
    const b = {
      ...fixtureApps[1],
      reviewedAt: '2026-02-01T00:00:00Z',
      supportChangedAt: '2026-03-01T00:00:00Z',
    };
    expect(selectApps([a, b], { ...defaultQuery, sort: 'recommended' }, 'en').apps[0].slug).toBe(
      b.slug,
    );
    expect(selectApps([a, b], { ...defaultQuery, sort: 'updated' }, 'en').apps[0].slug).toBe(
      a.slug,
    );
    expect(
      selectApps(
        [a, { ...b, status: 'unsupported' }],
        { ...defaultQuery, sort: 'recommended' },
        'en',
      ).apps[0].slug,
    ).toBe(a.slug);
  });
  it('uses free chart order within familiar apps and keeps every app', () => {
    expect(defaultQuery.sort).toBe('familiar');
    const apps = [
      { ...fixtureApps[0], status: 'unknown' as const, chartRank: 8 },
      { ...fixtureApps[1], status: 'unknown' as const, chartRank: null },
      { ...fixtureApps[2], status: 'unknown' as const, chartRank: 2 },
    ];
    const result = selectApps(apps, defaultQuery, 'en');
    expect(result.apps.map((app) => app.slug)).toEqual([apps[2].slug, apps[0].slug, apps[1].slug]);
    expect(result.total).toBe(3);
  });
  it('puts every supported app before higher-ranked unverified apps in either chart', () => {
    const apps = [
      { ...fixtureApps[0], status: 'unknown' as const, chartRank: 1 },
      { ...fixtureApps[1], status: 'supported' as const, chartRank: 30 },
      { ...fixtureApps[2], status: 'supported' as const, chartRank: null },
      { ...fixtureApps[3], status: 'supported' as const, chartRank: 10 },
      { ...fixtureApps[4], status: 'planned' as const, chartRank: 2 },
    ];
    for (const sort of ['top-free', 'top-paid'] as const) {
      const result = selectApps(apps, { ...defaultQuery, sort }, 'en');
      expect(result.apps.map((app) => app.slug)).toEqual([
        apps[3].slug,
        apps[1].slug,
        apps[2].slug,
        apps[0].slug,
        apps[4].slug,
      ]);
      expect(result.total).toBe(5);
      const noRanks = selectApps(
        apps.map((app) => ({ ...app, chartRank: null })),
        { ...defaultQuery, sort },
        'en',
      );
      expect(noRanks.apps.slice(0, 3).every((app) => app.status === 'supported')).toBe(true);
    }
  });
});
