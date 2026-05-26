const { test, expect } = require('@playwright/test');

test('adds two numbers', async ({ page }) => {
  await page.goto('/calculator.html');

  await page.getByRole('button', { name: '1' }).click();
  await page.getByRole('button', { name: '+' }).click();
  await page.getByRole('button', { name: '2' }).click();
  await page.getByRole('button', { name: '=' }).click();

  await expect(page.locator('#display')).toHaveValue('3');
});

test('clear button resets display', async ({ page }) => {
  await page.goto('/calculator.html');

  await page.getByRole('button', { name: '9' }).click();
  await page.getByRole('button', { name: 'C' }).click();

  await expect(page.locator('#display')).toHaveValue('');
});
