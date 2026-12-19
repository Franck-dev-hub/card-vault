import { expect, test } from '@playwright/test';

test('the home page answers through Caddy', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.ok()).toBe(true);
  await expect(page).toHaveTitle('Frontend');
});
