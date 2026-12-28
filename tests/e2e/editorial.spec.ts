import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import ko from '../../src/messages/ko.json' with { type: 'json' };
import en from '../../src/messages/en.json' with { type: 'json' };
import { readings, issueDate } from '../../src/messages/readings';

for (const [locale, width, theme] of [
  ['ko', 360, 'light'],
  ['en', 1440, 'dark'],
] as const) {
  test(`${locale} home leads to the chart analysis, a task exercise and the matching cited version`, async ({
    page,
  }) => {
    const m = locale === 'ko' ? ko : en;
    await page.setViewportSize({ width, height: 950 });
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
    await page.goto('/' + locale);
    const report = page.getByRole('link', { name: m.Reading.feature, exact: true });
    const headline = page.getByRole('heading', { name: m.Reading.feature, exact: true });
    await expect(headline).toBeInViewport();
    await expect(report).toBeInViewport();
    await expect(report).toHaveAttribute('href', '/' + locale + '/reports/' + issueDate);
    await expect(
      page.getByRole('navigation', { name: m.Reading.selection }).getByRole('link'),
    ).toHaveCount(3);
    if (locale === 'ko') {
      await report.click();
    } else {
      await report.focus();
      await report.press('Enter');
    }
    // On a cold dev server this is the first compilation of the full dated report.
    await expect(page).toHaveURL(new RegExp('/reports/' + issueDate + '$'), { timeout: 15000 });
    await expect(page.getByTestId('report-app')).toHaveCount(54);
    await expect(page.locator('script[src*="adsbygoogle"]')).toHaveCount(0);
    const article = readings[0];
    await page.getByRole('link', { name: article.title[locale] }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(article.title[locale]);
    await expect(page.locator('script[src*="adsbygoogle"]')).toHaveCount(0);
    const first = page.getByRole('checkbox').first();
    await first.focus();
    await first.press('Space');
    await expect(first).toBeChecked();
    await page.getByRole('button', { name: m.Reading.reset }).click();
    await expect(first).not.toBeChecked();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    const audit = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(audit.violations).toEqual([]);
    const id = article.cases[0].id;
    await page
      .locator('#case-' + id)
      .getByRole('link', { name: m.Reading.report })
      .click();
    await expect(page).toHaveURL(new RegExp('/reports/' + issueDate + '#app-' + id + '$'));
    await expect(page.locator('#app-' + id)).toContainText('4.6.2');
  });
}
test('unknown reading topics return a real not-found response', async ({ request }) => {
  const result = await request.get('/ko/guide/nonexistent');
  expect(result.status()).toBe(404);
});

test.describe('server-rendered report link', () => {
  test.use({ javaScriptEnabled: false });
  test('the visible headline itself links to the report before hydration', async ({ page }) => {
    await page.goto('/ko');
    const headline = page.getByRole('link', { name: ko.Reading.feature, exact: true });
    await expect(headline).toHaveText(ko.Reading.feature);
    await expect(
      page.getByRole('navigation', { name: ko.Reading.selection }).getByRole('link'),
    ).toHaveCount(3);
    await expect(headline).toHaveAttribute('href', '/ko/reports/' + issueDate);
    await headline.click();
    await expect(page).toHaveURL(new RegExp('/ko/reports/' + issueDate + '$'));
  });
});
