import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import ko from '../../src/messages/ko.json' with { type: 'json' };
import en from '../../src/messages/en.json' with { type: 'json' };
import { selectOption } from './select-option';
import { favoritesKey } from '../../src/lib/directory/favorites';

test('a saved app follows the locale and an explicit acknowledgment persists on return', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto('/ko/apps/sample-01');
  const save = page.getByRole('button', { name: ko.Favorites.save });
  await save.focus();
  await save.press('Space');
  await expect(page.getByRole('button', { name: ko.Favorites.remove })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.goto('/en');
  await page.getByRole('button', { name: 'Favorites (1)' }).click();
  const dialog = page.getByRole('dialog', { name: en.Favorites.title });
  await expect(dialog.getByRole('link', { name: 'Paper Grove' })).toHaveAttribute(
    'href',
    '/en/apps/sample-01',
  );
  await expect(dialog.getByText(en.Status.supported)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await page.route('**/api/directory/statuses', (route) =>
    route.fulfill({
      json: { fictional: true, apps: [{ id: 'sample-01', slug: 'sample-01', status: 'partial' }] },
    }),
  );
  await page.goto('/ko');
  await page.getByRole('button', { name: '즐겨찾기 · 1개 변경' }).click();
  const changed = page.getByRole('dialog', { name: ko.Favorites.title });
  await expect(changed.getByText('지원 확인 → 부분 대응')).toBeVisible();
  const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(scan.violations).toEqual([]);
  await page.screenshot({ path: 'test-results/duo-favorites-ko.png' });
  await changed.getByRole('button', { name: ko.Favorites.acknowledge }).click();
  await expect(changed.getByText(ko.Status.partial)).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: '즐겨찾기 1개' }).click();
  await expect(changed.getByText(ko.Status.partial)).toBeVisible();
  await expect(changed.getByRole('button', { name: ko.Favorites.acknowledge })).toHaveCount(0);
  await changed.getByRole('button', { name: '종이숲 즐겨찾기 해제' }).click();
  await expect(changed.getByText(ko.Favorites.empty)).toBeVisible();
  expect(await page.evaluate((key) => localStorage.getItem(key), favoritesKey(true))).toBeNull();
});

test('failed and missing status lookups never replace the saved state', async ({ page }) => {
  const saved = JSON.stringify([
    { id: 'sample-01', names: { en: 'Paper Grove', ko: '종이숲' }, status: 'unknown' },
  ]);
  await page.addInitScript(({ key, saved }) => localStorage.setItem(key, saved), {
    key: favoritesKey(true),
    saved,
  });
  await page.route('**/api/directory/statuses', (route) => route.fulfill({ status: 503 }));
  await page.goto('/en');
  await page.getByRole('button', { name: 'Favorites (1)' }).click();
  await expect(page.getByText(en.Favorites.error)).toBeVisible();
  await page.route('**/api/directory/statuses', (route) =>
    route.fulfill({ json: { fictional: true, apps: [] } }),
  );
  await page.getByRole('button', { name: en.Favorites.retry }).click();
  await expect(page.getByText(en.Favorites.offline)).toBeVisible();
  expect(await page.evaluate((key) => localStorage.getItem(key), favoritesKey(true))).toBe(saved);
});

for (const locale of ['ko', 'en'] as const) {
  test(`category coverage links to all confirmed results in ${locale}`, async ({ page }) => {
    const m = locale === 'ko' ? ko : en;
    await page.setViewportSize({ width: locale === 'ko' ? 360 : 768, height: 1000 });
    await page.emulateMedia({ colorScheme: locale === 'ko' ? 'light' : 'dark' });
    await page.goto(`/${locale}?q=no-match`);
    await page.getByRole('button', { name: m.DirectoryStats.title, exact: true }).click();
    const section = page.getByRole('region', { name: m.CategoryComparison.sampleTitle });
    const rows = section.locator('tbody tr');
    await expect(rows).toHaveCount(5);
    await selectOption(page, section.getByRole('combobox'), m.CategoryComparison.rate);
    await section.getByRole('button', { name: locale === 'ko' ? /모두 보기/ : /View all/ }).click();
    expect(await rows.count()).toBeGreaterThan(5);
    const rates = (await section.locator('tbody tr td:last-child').allTextContents()).map((value) =>
      parseFloat(value),
    );
    expect(rates).toEqual([...rates].sort((a, b) => b - a));
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    const scan = await new AxeBuilder({ page })
      .include('section[aria-labelledby="category-comparison"]')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(scan.violations).toEqual([]);
    await section.screenshot({ path: `test-results/duo-category-${locale}.png` });
    const count = parseInt((await rows.first().locator('td').first().textContent())!);
    await rows.first().getByRole('link').click();
    await expect(page).toHaveURL(
      new RegExp(`/${locale}\\?category=[a-z-]+&status=supported#directory-heading$`),
    );
    await expect(page.getByTestId('app-card')).toHaveCount(count);
  });
}
