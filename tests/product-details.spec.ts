import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('open Pliers product details from search results', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.open();
  await searchPage.searchForProduct('pliers');

  const pliersProduct = page.getByRole('link').filter({
    has: page.getByRole('heading', { name: 'Pliers', exact: true }),
  });

  await expect(pliersProduct).toBeVisible();
  await pliersProduct.click();

  await expect(
    page.getByRole('heading', { level: 1, name: 'Pliers', exact: true })
  ).toBeVisible();
  await expect(page.getByText('$12.01', { exact: true })).toBeVisible();

  await expect(
    page.getByText('Reliable general-purpose pliers crafted from drop-forged carbon steel for long-lasting durability in demanding working condition.')
  ).toBeVisible();
});
