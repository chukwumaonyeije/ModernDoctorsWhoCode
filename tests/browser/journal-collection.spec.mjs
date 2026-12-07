import { test, expect } from '@playwright/test';

test('Journal collection exposes only published essays and links both launch articles', async ({ page }) => {
  await page.goto('/blog/');
  await page.locator('.journal-collections').getByRole('link', { name: 'AI Through the Clinical Lens' }).click();
  await expect(page).toHaveURL(/\/blog\/collections\/ai-through-the-clinical-lens\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI Through the Clinical Lens');
  await expect(page.locator('.collection-grid .post-card')).toHaveCount(1);
  await page.screenshot({ path: `test-results/clinical-lens-collection-${test.info().project.name}.png` });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole('link', { name: 'Read the collection overview' }).click();
  await expect(page.locator('.journal-collection-context')).toContainText('AI Through the Clinical Lens');
  await expect(page.locator('.prose')).toContainText('one anchor article each week');
  await page.locator('.prose').getByRole('link', { name: 'Teaching the Machine to Make Rounds', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Teaching the Machine to Make Rounds');
  await expect(page.locator('.prose table tbody tr')).toHaveCount(9);
  await expect(page.locator('.journal-collection-context a')).toHaveAttribute('href', '/blog/collections/ai-through-the-clinical-lens/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: `test-results/clinical-lens-${test.info().project.name}.png`, fullPage: false });
});
