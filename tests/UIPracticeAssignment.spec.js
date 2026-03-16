const { expect, test } = require("@playwright/test");

test ("Practice Assignment", async ({ page }) => {
  //   const context = await browser.newContext({viewport: null});
  //   const page = await context.newPage();

  const firstName = page.locator("#firstName");
  const lastName = page.locator("#lastName");
  const emailField = page.locator("#userEmail");
  const userMobileNo = page.locator("#userMobile");
  const userGender = page.locator("[value='Male']");
  const userPassword = page.locator("#userPassword");
  const userConfirmPassword = page.locator("#confirmPassword");
  const checkBox = page.locator("[type='checkbox']");
  const registerBtn = page.locator("#login");
  // await page.waitForLoadState('networkidle');

  await page.goto("https://rahulshettyacademy.com/client/#/auth/register");

  await firstName.fill("Mayur");
  await lastName.fill("Kamble");
  await emailField.fill("ttransformhub@gmail.com");
  await userMobileNo.fill("7709404450");
  await page
    .locator("select[formcontrolname='occupation']")
    .selectOption({ label: "Engineer" });
  await userGender.click();
  await userPassword.fill("Pass@1234");
  await userConfirmPassword.fill("Pass@1234");
  await checkBox.click();
  await registerBtn.click();

  // Wait for either success or already-registered message
  const alreadyRegisteredMsg = page.locator("text=already");
  const loginHereLink = page.locator("text=Login here");

  // Give page a moment to show message
  await page.waitForTimeout(2000);

  if (await alreadyRegisteredMsg.isVisible()) {
    console.log("User already registered. Redirecting to login...");

    await loginHereLink.click();

    // Now perform login
    await page.locator("#userEmail").fill("ttransformhub@gmail.com");
    await page.locator("#userPassword").fill("Pass@1234");
    await page.locator("#login").click();
  } else {
    console.log("User registered successfully!");
  }


  // Now fetch titles
 await page.waitForURL("**/dashboard/**");
await page.waitForSelector(".card-body");

// Now fetch titles
const firstTitle = await page.locator(".card-body b").first().textContent();
console.log(firstTitle.trim());


});
