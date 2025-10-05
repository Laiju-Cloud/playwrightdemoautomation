import { test } from '@playwright/test';

test("assessment", async ({ page }) => {
  await page.goto("http://www.rahulshettyacademy.com/client/#/auth/login");

  await page.locator("#userEmail").fill("email8157@gmail.com");
  await page.locator("#userPassword").fill("Pass@123");
  await page.locator("#login").click();
  await page.waitForLoadState('networkidle'); //not recommended 
  await page.waitForSelector(".card-body");

 
// Wait for UNTIL ALL THE NETWORK CALLS ARE MADE
 

  // Get the text content of an element (change the selector as needed)
  const text = await page.locator("[style='text-transform: uppercase;']").allTextContents();
  console.log(text); // Use optional chaining and trim to clean the result
});
