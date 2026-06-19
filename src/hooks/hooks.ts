import { Before,After,setDefaultTimeout,Status} from '@cucumber/cucumber'; 
 
import {chromium,firefox,webkit,Browser,Page} from '@playwright/test'; 
 
setDefaultTimeout(80000); 
 
export let browser: Browser; 
export let page: Page; 
 
Before(async function ()  
 { 
 
      const browser = await chromium.launch
      (
        {
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: false
});
 
      const context = await browser.newContext(); 
 
       page = await context.newPage(); 
 }); 
 
After(async function ({ result }) 
 { 
 
    // Take screenshot only if scenario fails 
    if (result?.status === Status.FAILED) { 
 
        const screenshot = await page.screenshot({ 
 
            path: `screenshots/failed-${Date.now()}.png`, 
 
            type: 'png' 
 
        }); 
 
        // Attach screenshot to Allure Report 
         this.attach(screenshot, 'image/png'); 
    } 
 
    if (page) {
       const browserFromPage = page.context().browser();
       if (browserFromPage) {
           await browserFromPage.close();
       } else {
           await page.context().close();
       }
    }
 
}); 