import { expect, it } from 'vitest';
import ko from '@/messages/ko.json';
import en from '@/messages/en.json';
import { fixtureApps } from '@/lib/data/fixtures';
import { createTranslator } from 'next-intl';
import { appContent, publicInvestigation, readerCheck } from '@/lib/directory/content';
import { appChecks } from '@/messages/app-checks';
import { coreApps } from '@/lib/directory/core-apps';
import type { RealDirectoryApp } from '@/lib/directory/types';
function keys(value: object, prefix = ''): string[] {
  return Object.entries(value)
    .flatMap(([k, v]) => (typeof v === 'object' ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`]))
    .sort();
}
it('keeps dictionaries complete and matched', () => {
  expect(keys(ko)).toEqual(keys(en));
});
it('formats free/paid ranking attribution in both languages without ICU errors', () => {
  for (const [locale, messages] of [
    ['ko', ko],
    ['en', en],
  ] as const) {
    const t = createTranslator({
      locale,
      messages,
      namespace: 'Directory',
      onError(error) {
        throw error;
      },
    });
    for (const kind of ['free', 'paid']) {
      const result = t('rankingAsOf', { kind, date: '2026-11-02' });
      expect(result).toContain('2026-11-02');
      expect(result).toContain(
        locale === 'ko'
          ? kind === 'free'
            ? '전체 무료'
            : '전체 유료'
          : kind === 'free'
            ? 'overall free'
            : 'overall paid',
      );
    }
  }
});
it('uses original content for missing and stale translations', () => {
  for (const index of [1, 2]) {
    expect(appContent(fixtureApps[index], 'en')).toEqual({
      summary: fixtureApps[index].translations.ko?.summary,
      original: true,
    });
  }
  expect(appContent(fixtureApps[0], 'en').original).toBe(false);
});

it('replaces only the obsolete unsupported claim on unknown apps without altering source data', () => {
  const app: RealDirectoryApp = {
    ...fixtureApps[0],
    fictional: false,
    status: 'unknown',
    evidence: [],
    features: [],
    storeUrl: 'https://apps.apple.com/kr/app/id990000010',
    currentVersion: null,
    supportVersion: null,
    investigationReason: null,
    previousSlugs: [],
    originalLocale: 'ko',
    translations: { ko: { summary: ko.InitialPublication.summary, state: 'current' } },
  };
  expect(appContent(app, 'ko').summary).toBe(ko.Directory.unknownDescription);
  expect(appContent(app, 'en')).toEqual({
    summary: en.Directory.unknownDescription,
    original: false,
  });
  expect(app.translations.ko?.summary).toBe(ko.InitialPublication.summary);
  app.translations.ko!.summary = 'Actual source-language research summary';
  expect(appContent(app, 'en')).toEqual({
    summary: 'Actual source-language research summary',
    original: true,
  });
});

it('uses reader questions only for the matching public KR app with a generic unknown summary', () => {
  const app: RealDirectoryApp = {
    ...fixtureApps[0],
    fictional: false,
    status: 'unknown',
    evidence: [],
    features: [],
    storeUrl: 'https://apps.apple.com/kr/app/id6448311069',
    currentVersion: null,
    supportVersion: null,
    investigationReason: ko.InitialPublication.summary,
    previousSlugs: [],
    originalLocale: 'ko',
    translations: { ko: { summary: ko.PopularImport.summary, state: 'current' } },
  };
  const summary = appContent(app, 'en').summary;
  expect(summary).toBe(en.Directory.unknownDescription);
  expect(publicInvestigation(app, 'en')).toBeNull();
  expect(
    publicInvestigation({ ...app, investigationReason: ko.PopularImport.investigation }, 'en'),
  ).toBe(en.Detail.importScope);
  expect(publicInvestigation({ ...app, investigationReason: 'Individual research' }, 'ko')).toBe(
    'Individual research',
  );
  expect(readerCheck(app, 'en', summary)?.question).toContain('cursor');
  expect(readerCheck({ ...app, status: 'unsupported' }, 'ko', summary)?.question).toContain('커서');
  for (const status of ['supported', 'partial', 'planned'] as const)
    expect(readerCheck({ ...app, status }, 'ko', summary)).toBeNull();
  expect(readerCheck({ ...app, publication: 'draft' }, 'ko', summary)).toBeNull();
  expect(readerCheck(fixtureApps[0], 'ko', null)).toBeNull();
  for (const storeUrl of [
    'https://apps.apple.com/us/app/id6448311069',
    'https://apps.apple.com/kr/app/id64483110690',
    'https://apps.apple.com/kr/app/id6448311069?other=1',
  ])
    expect(readerCheck({ ...app, storeUrl }, 'en', summary)).toBeNull();
  app.translations.ko!.summary = '앱별 고유 조사 내용';
  app.translations.en = { state: 'needs-review', summary: en.PopularImport.summary };
  const original = appContent(app, 'en');
  expect(original).toEqual({ summary: '앱별 고유 조사 내용', original: true });
  expect(readerCheck(app, 'en', original.summary)).toBeNull();
});

it('pairs each editorial question with its own steps in both languages', () => {
  for (const [id, check] of Object.entries(appChecks)) {
    expect(Object.hasOwn(coreApps, id)).toBe(true);
    for (const locale of ['ko', 'en'] as const) {
      expect(check[locale].question).toMatch(/\?$/);
      expect(check[locale].steps.trim()).not.toBe('');
    }
  }
});
