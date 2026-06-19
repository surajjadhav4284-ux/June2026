import {Page,expect} from '@playwright/test';

export class BasePage 
{
    page: Page;

    constructor(page: Page)
     {
        this.page = page;
    }

    async navigate(url: string)
     {
        await this.page.goto(url);
     }

     async enterText(locator: string, value: string)
     {
        await this.page.locator(locator).fill(value);
     }

     async click(locator: string)
     {
        await this.page.locator(locator).click();
     }

     async selectDropdown(locator: string, option: string)
     {
        await this.page.locator(locator).click();
        await this.page.locator(`//div[@role='option']//span[text()='${option}']`).click();
     }

     async selectAutoSuggestion(locator: string, value: string, suggestionLocator: string)
     {
        const input = this.page.locator(locator);
        await input.click();
        await input.fill(value);
        const option = this.page.locator(suggestionLocator);
        await option.waitFor({ state: 'visible' });
        await option.first().click();
     }

     async verifyElement(locator:string)
     {
      await this.page.waitForTimeout(4000); // Wait for potential UI updates  
      await expect(this.page.locator(locator)).toBeVisible();
    
    }

}
