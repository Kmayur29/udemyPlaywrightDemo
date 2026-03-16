const { expect, test } = require("@playwright/test");
const { constants } = require("node:buffer");

test ("Playwright Automating E2E UI Scenario",async ({page}) =>{

    
    const productName = 'ZARA COAT 3';
    const products = page.locator(".card-body");
    const email = "ttransformhub@gmail.com";
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("Pass@1234");
    await page.locator("#login").click();
    await page.waitForLoadState("networkidle");
    await page.locator(".card-body b").first().waitFor();
    const title= await page.locator(".card-body b").allTextContents();
    console.log(title);
    const count= await products.count();

    for(let i=0; i < count ; ++i)
    {
        
        if(await products.nth(i).locator("b").textContent() === productName)
        {
         
            //add product to card
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    page.locator("div li").first().waitFor();
    const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=checkout").click();

    await page.locator("[placeholder*='Select Country']").pressSequentially("India",{delay:100});
    const dropdown=page.locator(".ta-results");
    await dropdown.waitFor();
    const optionCount= await dropdown.locator("button").count();
    for(let i=0; i<optionCount; i++)
    {
       const text = await dropdown.locator("button").nth(i).textContent();
        if(text.trim() === "India")
        {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await page.locator("button[routerlink*='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    for(let i=0; i< await rows.count(); i++)
    {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }

    }
    const orderIdDetails =await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();

});