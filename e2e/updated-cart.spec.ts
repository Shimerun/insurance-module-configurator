import { expect, test } from '@playwright/test';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
};

test('add and remove cart item and copy config URL', async ({ page }) => {
  await page.goto('/');

  const jewelryCard = page.getByRole('heading', { name: 'Jewelry' }).locator('..').locator('..');
  const range = jewelryCard.locator('input[type="range"]');
  await range.evaluate((input: HTMLInputElement) => {
    input.value = '10000';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });

  const price = 10000 * 0.05;
  await jewelryCard.getByRole('button', { name: 'Add to Cart' }).click();

  await expect(page.getByRole('heading', { name: 'Cart' })).toBeVisible();
  await expect(page.getByText('Jewelry')).toBeVisible();
  await expect(page.getByText(formatCurrency(price))).toBeVisible();

  await page.getByRole('button', { name: 'Copy URL' }).click();
  await expect(page.getByText('Configuration link copied to clipboard')).toBeVisible();

  await page.getByRole('button', { name: 'Remove Jewelry from cart' }).click();
  await expect(page.getByText('Your cart is empty')).toBeVisible();
});

test('toggle cart drawer and close with escape', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /item/ }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
});

test('copy URL shortcut works', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.down('Control');
  await page.keyboard.press('k');
  await page.keyboard.up('Control');
  await expect(page.getByText('Configuration link copied to clipboard')).toBeVisible();
});

test('quantity controls update total', async ({ page }) => {
  await page.goto('/');
  const bikeCard = page.getByRole('heading', { name: 'Bike' }).locator('..').locator('..');
  await bikeCard.getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByRole('button', { name: 'Increase quantity' }).click();
  await expect(page.getByText('2')).toBeVisible();
});

test('coverage input is accessible and updates price', async ({ page }) => {
  await page.goto('/');
  const bikeCard = page.getByRole('heading', { name: 'Bike' }).locator('..').locator('..');
  await bikeCard.locator('input[type="number"]').fill('2000');
  await bikeCard.getByRole('button', { name: 'Add to Cart' }).click();
  await expect(page.getByText(formatCurrency(2000 * 0.1))).toBeVisible();
});

test('theme toggle is keyboard accessible', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Toggle theme' }).press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
