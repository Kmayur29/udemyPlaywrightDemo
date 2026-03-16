const { test, expect } = require("@playwright/test");
const { text } = require("node:stream/consumers");

test("Browser Playwright test", async ({ browser }) => {
  //chrome - plugins/ cookies
  const context = await browser.newContext();
  const page = await context.newPage();

  const userName = page.locator("#username");
  const password = page.locator("[type='password']");
  const signIn = page.locator("#signInBtn");

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  await userName.fill("rahulshettyacadem");
  await password.fill("Learning@830$3mK2");
  await signIn.click();
  console.log(await page.locator("[style*='block']").textContent());
  await expect(page.locator("[style*='block']")).toContainText("Incorrect");

  await userName.fill("");
  await userName.fill("rahulshettyacademy");
  await signIn.click();
  // when there are mulitple elements present
  console.log(await page.locator(".card-body a").first().textContent());
  console.log(await page.locator(".card-body a").nth(1).textContent());
});

test("Page Playwright test", async ({ page }) => {
  await page.goto("https://google.com");
  console.log(await page.title());
  await expect(page).toHaveTitle("Google");
});

test("Child windows handling", async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();
  const userName = page.locator("#username");
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const documentLink = page.locator("[href*='documents-request']");

  const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  documentLink.click(),
  ])
  
  const text = await newPage.locator(".red").textContent();
  const arrayText = text.split("@")
  const domain = arrayText[1].split(" ")[0]
  console.log(domain);
  
  await page.locator("#username").fill(domain);
  await page.pause();
  console.log(await page.locator("#username").textContent());




});
