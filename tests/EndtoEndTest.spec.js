import { test } from '@playwright/test';

test.only("full test", async ({ page }) => {
  await page.goto("http://www.rahulshettyacademy.com/client/#/auth/login");

  await page.locator("#userEmail").fill("email8157@gmail.com");
  await page.locator("#userPassword").fill("Pass@123");
  await page.locator("#login").click();

  /*await page.waitForSelector(".card-body"); // Wait for product cards

  const products = page.locator(".card-body");
  const count = await products.count();
  console.log(count);
  const req = "ZARA COAT 3";
  console.log(await products.nth(1).locator("b").textContent());

  for (let i = 0; i < count; i++) {
    const productName = await products.nth(i).locator("b").textContent();
    if (productName?.trim() === req) {
     await products.nth(i).locator("button:has-text('Add To Cart')").click();
      break;
    }
  }*/
  ///
  await page.getByRole('button', { name: ' Add To Cart' }).first().click();
   await page.locator("[routerlink*='cart']").click();
   //await page.pause();
 
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy();
   await page.locator("text=Checkout").click();
 
  await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 }) 
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }
    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);


  await page.pause(); // Optional: pauses execution for debugging
});
