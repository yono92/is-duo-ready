import { it, expect } from 'vitest';
import { readings, issueDate, readingForApp } from '@/messages/readings';
import { reportByDate } from '@/lib/directory/reports';
import { versionIndexFor, type VersionIndex } from '@/lib/directory/version-index';
import raw from '@/data/version-index.json';
import { appChecks } from '@/messages/app-checks';
import { readingMetadata } from '@/lib/data/seo';

it('keeps the complete dated version sample separate from support and guards the evidence boundary', () => {
  const apps = raw as unknown as VersionIndex;
  expect(Object.keys(apps).length).toBe(2561);
  const rows = Object.values(apps).flatMap((app) => app.releases);
  expect(rows).toHaveLength(44283);
  expect(Object.values(apps).filter((a) => !a.releases.length)).toHaveLength(79);
  expect(
    Object.entries(apps).every(
      ([id, a]) =>
        /^\d+$/.test(id) &&
        a.observed === '2026-12-28' &&
        a.releases.every(
          ([v, d, n], i) =>
            v && d <= a.observed && d <= (a.releases[i - 1]?.[1] ?? a.observed) && (!n || n === 1),
        ),
    ),
  ).toBe(true);
  expect(versionIndexFor('toString')).toBeNull();
  expect(versionIndexFor('6448311069')?.releases[0]).toEqual(['1.2026.342', '2026-12-18']);
  expect(Object.keys(appChecks).length).toBeGreaterThanOrEqual(52);
});
it('ties every case to its own source, dated app identity, locale metadata and practical check', () => {
  const report = reportByDate(issueDate)!;
  expect(report.apps.filter((item) => item.kind === 'new')).toHaveLength(11);
  expect(report.apps.filter((item) => item.supportVersion)).toHaveLength(42);
  expect(report.charts?.map((c) => [c.count, c.confirmed])).toEqual([
    [100, 9],
    [98, 26],
  ]);
  expect(report.charts?.[0].examples.map((app) => app.rank)).toEqual([
    2, 4, 17, 31, 38, 44, 45, 65, 90,
  ]);
  for (const item of readings) {
    expect(item.steps).toHaveLength(3);
    for (const entry of item.cases) {
      expect(report.apps.find((source) => source.appStoreId === entry.id)?.sourceUrl).toMatch(
        /^https:\/\//,
      );
      expect(readingForApp(entry.id)).toBe(item);
      expect(versionIndexFor(entry.id)).not.toBeNull();
      for (const locale of ['ko', 'en'] as const) {
        expect(entry.limit[locale].trim()).toBeTruthy();
        expect(entry.body[locale].trim()).toBeTruthy();
        expect(
          readingMetadata(locale, item, { DIRECTORY_DATA_SOURCE: 'fixtures' }).robots,
        ).toMatchObject({ index: false });
      }
    }
  }
});
