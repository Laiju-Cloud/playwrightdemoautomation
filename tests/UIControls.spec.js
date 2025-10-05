const {test, expect} = require('@playwright/test');
test('First test', async({page})=>{ 
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const dropdown =await page.locator("[data-style='btn-info']"); //finding dropdown element
await dropdown.selectOption("Teacher");  //selecting from the options
await page.locator(".checkmark").nth(1).click(); //clicking on the radiobuton
await page.locator("#okayBtn").click();
//await page.pause();
await expect(page.locator(".checkmark").nth(1)).toBeChecked(); //checked or not
await page.locator("#terms").click();
await page.locator("#terms").uncheck();
expect(await page.locator("#terms").isChecked()).toBeFalsy();
const doculink = page.locator("[href*='documents-request']");
await expect(doculink).toHaveAttribute("class","blinkingText");
})

test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
 
 })


test('test', async ({ page }) => { //by codegen
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.getByRole('textbox', { name: 'Username:' }).click();
  await page.getByRole('textbox', { name: 'Username:' }).fill('name');
  await page.getByRole('textbox', { name: 'Username:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password:' }).fill('namee');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByText('Incorrect username/password.').click();
});