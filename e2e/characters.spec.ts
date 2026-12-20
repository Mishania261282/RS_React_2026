import { expect, test, type Page } from '@playwright/test';

const AVATAR_URL = 'https://rickandmortyapi.com/api/character/avatar/1.jpeg';

const mockCharactersPage1 = {
  info: { count: 40, pages: 2, next: 'page-2', prev: null },
  results: [
    {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      image: AVATAR_URL,
      origin: { name: 'Earth (C-137)' },
      location: { name: 'Citadel of Ricks' },
    },
  ],
};

const mockCharactersPage2 = {
  info: { count: 40, pages: 2, next: null, prev: 'page-1' },
  results: [
    {
      id: 2,
      name: 'Morty Smith',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      image: AVATAR_URL,
      origin: { name: 'unknown' },
      location: { name: 'Citadel of Ricks' },
    },
  ],
};

async function setupApiMocks(page: Page) {
  await page.route('**/api/character?*', async (route) => {
    const url = new URL(route.request().url());
    const body = url.searchParams.get('page') === '2' ? mockCharactersPage2 : mockCharactersPage1;
    await route.fulfill({ json: body });
  });

  await page.route('**/api/character/1', async (route) => {
    await route.fulfill({ json: mockCharactersPage1.results[0] });
  });
}

test('navigates, paginates, searches, and toggles details panel', async ({ page }) => {
  await setupApiMocks(page);
  await page.goto('/');
  await expect(page).toHaveURL(/\/characters\?page=1/u);
  await expect(page.getByText('Rick Sanchez')).toBeVisible();

  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page).toHaveURL(/\/characters\?page=2/u);
  await expect(page.getByText('Morty Smith')).toBeVisible();

  await page.getByLabel('Search character').fill('Rick');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page).toHaveURL(/\/characters\?page=1&search=Rick/u);

  await page.getByRole('link', { name: /Rick Sanchez/iu }).click();
  await expect(page).toHaveURL(/\/characters\/1\?page=1&search=Rick/u);
  await expect(page.getByText('Citadel of Ricks')).toBeVisible();

  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page).toHaveURL(/\/characters\?page=1&search=Rick/u);
  await expect(page.getByText('Citadel of Ricks')).toBeHidden();
});

test('displays 404 page on invalid route', async ({ page }) => {
  await page.goto('/unknown-page-xyz');
  await expect(page.getByRole('heading', { name: /404 — Page Not Found/iu })).toBeVisible();
});
