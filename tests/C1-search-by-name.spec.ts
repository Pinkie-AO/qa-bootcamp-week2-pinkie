import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('C1 Search by name', async ({ page }) => {
    const searchPage = new SearchPage(page);
    await searchPage.open();
    await searchPage.searchForProduct('pliers');

    await expect(searchPage.productNames.first()).toBeVisible();

    await expect(
        searchPage.productNames.filter({ hasNotText: /pliers/i })
    ).toHaveCount(0);
});
