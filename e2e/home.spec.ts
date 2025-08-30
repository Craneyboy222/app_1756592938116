import { test, expect } from '@playwright/test';

test('home responds', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/AppFlipz|Next|Home/i);
});
