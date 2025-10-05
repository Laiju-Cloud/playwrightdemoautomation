const {test, expect} = require('@playwright/test');

test('First test', async({browser})=>{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/locatorspractice/");
})

test("Second test", async({page})=>{
    
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    const username =await page.locator("#username")
    username.fill("Laiju");
    await page.locator("#password").fill("learning");
    await page.locator("[name='signin']").click();
    const v = await page.locator("[style*='block']").textContent();
    console.log(v);
  //  await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await username.fill("");
    await username.fill("rahulshettyacademy");
    await page.locator("#password").fill("learning");
    await page.locator("[name='signin']").click();
    console.log(await page.locator(".card-body a").nth(0).textContent());
    console.log(await page.title());



}



)
