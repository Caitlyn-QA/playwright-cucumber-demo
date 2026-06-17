import {  When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

When('I search for {string}', async function (searchTerm) {
    this.searchTerm = searchTerm;
    await this.page.getByLabel('Search').fill(searchTerm);
    await this.page.getByRole('button', { name: 'Search' }).click();
}
);

Then('matching products are displayed', async function () {
    const productTitles = this.page.locator('h5[data-test="product-name"]');
    await expect(productTitles).not.toHaveText(this.initialTitles);

    const filteredTitles = await productTitles.allTextContents();

    for (const title of filteredTitles) {

        expect(title.toLowerCase()).toContain(this.searchTerm.toLowerCase());


    }
});