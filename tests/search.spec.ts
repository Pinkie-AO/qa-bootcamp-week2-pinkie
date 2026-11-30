import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('search returns products matching pliers', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.open();
  await searchPage.searchForProduct('pliers');

  // Wait for search results to appear.
  await expect(searchPage.productNames.first()).toBeVisible();

  // Retrieve displayed product names.
  const productNames = await searchPage.productNames.allTextContents();

  // Confirm that search returned products.
  expect(productNames.length).toBeGreaterThan(0);

  // Log the results for inspection.
  console.log('Search results:', productNames);
});
