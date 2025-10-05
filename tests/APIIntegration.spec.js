import { expect, test, request } from '@playwright/test';
const loginPayload={userEmail: "email8157@gmail.com", userPassword: "Pass@123"};

test.beforeAll(async()=>{

    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {data:loginPayload })
         expect(loginResponse.ok()).toBeTruthy();
         const loginResponseJson = await loginResponse.json();
         const token = loginResponseJson.token;
         console.log(token);

})
test.only("full test", async ({ page }) => {

   await  page.addInitScript(value=>{
      window.localStorage.setItem('token', value);
    }, token);
  await page.goto("http://www.rahulshettyacademy.com/client/#/auth/login");
  await page.waitForSelector(".card-body"); // Wait for product cards

  const products = page.locator(".card-body");
  const count = await products.count();
  console.log(count);
  const req = "ADIDAS ORIGINAL";
  console.log(await products.nth(1).locator("b").textContent());
  for (let i = 0; i < count; i++) {
    const productName = await products.nth(i).locator("b").textContent();
    if (productName?.trim() === req) {
     await products.nth(i).locator("button:has-text('Add To Cart')").click();
      break;
    }
  }
})