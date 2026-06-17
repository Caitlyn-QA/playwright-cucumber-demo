import { Given } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given(
    'I am on the Product Overview page', async function () {
        await this.page.goto('https://practicesoftwaretesting.com/');
        const productTitles = this.page.locator('h5[data-test="product-name"]');

        await expect(productTitles.first()).toBeVisible();

        this.initialTitles = await productTitles.allTextContents();

    }
);