import { expect, test } from '@playwright/test';

// beforeEach opens the desk for every test in this describe.
// afterEach clears the note so one test cannot leave text for the next.
test.describe('orders desk @foundation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/desk');
  });

  test.afterEach(async ({ page }) => {
    await page.getByLabel('Note').fill('');
  });

  test('shows the desk heading', async ({ page }) => {
    // The page is already open because beforeEach ran.
    await expect(page.getByRole('heading', { name: 'Orders desk' })).toBeVisible();
  });

  test('keeps its note inside this test', async ({ page }) => {
    await page.getByLabel('Note').fill('Call the customer');
    await expect(page.getByLabel('Note')).toHaveValue('Call the customer');
    // afterEach will empty the field when this test ends.
  });
});
