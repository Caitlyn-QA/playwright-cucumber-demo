import { Before, After } from '@cucumber/cucumber';
import { chromium, Browser } from '@playwright/test';
import { setDefaultTimeout } from '@cucumber/cucumber';

setDefaultTimeout(30000);
let browser: Browser;

Before(async function () {

    browser = await chromium.launch({ headless: false });
    this.page = await browser.newPage();
});

After(async function () {
    await this.page.close();
});