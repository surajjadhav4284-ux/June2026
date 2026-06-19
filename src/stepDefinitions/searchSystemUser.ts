import { Given, When, Then } from '@cucumber/cucumber';
import {page} from "../hooks/hooks";
import {BasePage} from "../pages/BasePage";
import locator from "../locators/locators.json";
import {URLS,CREDENTIALS} from "../config/env";
import { basename } from 'node:path';


let base: BasePage;

      
    When('user clicks on admin module', function ()
     {
           base = new BasePage(page);
           base.click(locator.search.adminTab);
         });
       
          
    When('user enters username as username', async function ()
     {
           await base.enterText(locator.search.userName,CREDENTIALS.username);
         });
       
  
    When('user clicks on search button', async function () 
    {
          await base.click(locator.search.searchBtn);
         });
       
          
    Then('application shows result as {int} record found',async function (int) 
    {
         base.verifyElement(locator.search.recordFound);
         });