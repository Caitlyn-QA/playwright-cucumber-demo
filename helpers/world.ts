import { Page } from '@playwright/test';
import { setWorldConstructor } from '@cucumber/cucumber';

export class CustomWorld {
    page!: Page;
    searchTerm!: string;
    initialTitles!: string[];
    category!: string;
    selectedProductName!: string;
    selectedProductHref!: string;
}

setWorldConstructor(CustomWorld);