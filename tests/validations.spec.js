const {test, expect} = require ('@playwright/test');
const path = require('node:path');

test("Playwright Validations", async ({page})=> {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://google.com");
    // await page.goBack();
    // await page.goForward();

    // Handling alerts
   await expect(page.locator("#displayed-text")).toBeVisible();
   await page.locator("#hide-textbox").click();
   await expect(page.locator("#displayed-text")).toBeHidden();
//    await page.pause();
   page.on('dialog',dialog => dialog.accept());
   await page.locator("#confirmbtn").click();
   await page.locator("#mousehover").hover();
   await page.screenshot({path:'screenshot.png'});
   const framesPage=page.frameLocator("#courses-iframe");
   await framesPage.locator("li a[href*='lifetime-access']:visible").click();
   const textCheck = await framesPage.locator(".text h2").textContent();
   console.log(textCheck.split(" ")[1]);

});

test.only ('visual', async({page}) =>{
    await page.goto("https://www.google.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
})