import { When, Then } from '@cucumber/cucumber';
import { page } from "../hooks/hooks";
import { BasePage } from "../pages/BasePage";
import locator from "../locators/locators.json";

let base: BasePage;

When('user opens admin module', async function () {
    base = new BasePage(page);
    await base.click(locator.search.adminTab);
});

When('user clicks on add user button', async function () {
    await base.click(locator.addUser.addBtn);
});

When('user selects user role as {string}', async function (userRole: string) {
    await base.selectDropdown(locator.addUser.userRoleDropdown, userRole);
});

When('user enters employee name as {string}', async function (employeeName: string) {
    await base.selectAutoSuggestion(
        locator.addUser.employeeName,
        employeeName,
        locator.addUser.employeeSuggestion.replace('{employeeName}', employeeName)
    );
});

When('user enters new username as {string}', async function (newUsername: string) {
    await base.enterText(locator.addUser.username, newUsername);
});

When('user selects status as {string}', async function (status: string) {
    await base.selectDropdown(locator.addUser.statusDropdown, status);
});

When('user enters password as {string}', async function (password: string) {
    await base.enterText(locator.addUser.password, password);
});

When('user enters confirm password as {string}', async function (confirmPassword: string) {
    await base.enterText(locator.addUser.confirmPassword, confirmPassword);
});

When('user clicks save button', async function () {
    await base.click(locator.addUser.saveBtn);
});

Then('user should see user creation success message', async function () {
    await page.waitForTimeout(4000); // Wait for 2 seconds to allow the success message to appear
    await base.verifyElement(locator.addUser.successMessage);
});
