import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

When('I select the {string} category', async function (category) {

    this.category = category;

    await this.page.getByRole('checkbox', { name: category }).check();

}
);

Then('unrelated products are not displayed', async function () {
    const combinationPliersProduct = this.page.locator('a.card').filter({ has: this.page.getByRole('heading', { name: /\s*Combination Pliers\s*/ }) });

    await expect(combinationPliersProduct).not.toBeVisible();

}
);