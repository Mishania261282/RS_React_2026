import { expect, test, type Page } from '@playwright/test';

const mockProducts = [
  {
    id: 1,
    title: 'Canvas Backpack',
    price: 25,
    description: 'Simple backpack',
    category: 'bags',
    image: 'https://example.com',
  },
];

async function stubProductsApi(page: Page) {
  await page.route('https://fakestoreapi.com/products', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockProducts),
    }),
  );
}

test('adds item, changes quantity and persists across reload', async ({ page }) => {
  await stubProductsApi(page);
  await page.goto('/');

  await expect(page.getByText('Canvas Backpack')).toBeVisible();
  await page.getByRole('button', { name: /add to cart/iu }).click();
  await expect(page.getByRole('link', { name: /cart \(1\)/iu })).toBeVisible();

  await page.getByRole('link', { name: /cart \(1\)/iu }).click();
  await expect(page.getByText('Total: $25.00')).toBeVisible();

  await page.getByRole('button', { name: /increase quantity/iu }).click();
  await expect(page.getByText('Total: $50.00')).toBeVisible();

  await page.reload();
  await expect(page.getByText('Total: $50.00')).toBeVisible();
});

test('switches theme and updates data-theme attribute', async ({ page }) => {
  await stubProductsApi(page);
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: /switch to dark/iu }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
