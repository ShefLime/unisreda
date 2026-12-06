import { expect, test } from '@playwright/test';

test('application starts and the home page is accessible', async ({ page }) => {
  const runtimeErrors: string[] = [];
  page.on('pageerror', (error) => runtimeErrors.push(error.message));

  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole('heading', {
      name: 'УниСреда',
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.getByRole('button', { name: 'Переключить на английский' })).toBeVisible();
  expect(runtimeErrors).toEqual([]);
});
