import {test, expect} from '@playwright/test'

test.only('Playwright special Locators', async ({page}) => {


    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click(); // select checkbox using getByLabel
    await page.getByLabel("Employed").check(); // select Radio btn using getByLabel
    await page.getByLabel("Gender").selectOption("Female"); // selecting from dropdown
    await page.getByPlaceholder("Password").fill("Pass@1234"); // locate using Placeholder element
    await page.getByRole("button", {name:'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!").isVisible();
    await page.getByRole("link",{name: "Shop"}).click();
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click(); //chaining of methods


});
