import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

When('I select the {string} product', async function (productName) {
    this.selectedProductName = productName;
    const productCard = this.page.locator('a.card').filter({ has: this.page.getByRole('heading', { name: new RegExp(`^${productName}$`) }) });
    const href = await productCard.getAttribute('href');
    expect(href).not.toBeNull();
    this.selectedProductHref = href!;
    await productCard.click();
}
);

Then('I am taken to the correct product detail page', async function () {
    await expect(this.page).toHaveURL(new RegExp(this.selectedProductHref));
    const productDetailTitle = this.page.locator('h1[data-test="product-name"]');
    await expect(productDetailTitle).toHaveText(new RegExp(this.selectedProductName, 'i'));
}
);