import { expect, test } from '@playwright/test';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
};

test('add and remove cart item', async ({ page }) => {
  await page.goto('/');

  const jewelryCard = page.getByRole('heading', { name: 'Jewelry' }).locator('..').locator('..');
  const range = jewelryCard.locator('input[type="range"]');
  await range.evaluate((input: HTMLInputElement) => { input.value = '10000'; input.dispatchEvent(new Event('input', { bubbles: true })); });

  const price = 10000 * 0.05;
  await jewelryCard.getByRole('button', { name: 'Add to Cart' }).click();

  await expect(page.getByRole('heading', { name: 'Cart' })).toBeVisible();
  await expect(page.getByText('Jewelry')).toBeVisible();
  await expect(page.getByText(formatCurrency(price))).toBeVisible();

  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(page.getByText('Your cart is empty')).toBeVisible();
});
