import { expect, test } from '@playwright/test';
import path from 'path';
let webContext;
test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    await context.storageState({ path: 'stage.json' });
    webContext = await browser.newContext({ storageState: 'stage.json' });

})

test("after login tests", async () => {
    const page = await webContext.newPage();
    await page.goto("https://www.saucedemo.com/");
    const products = page.locator(".inventory_item");
    const count = await products.count();
    console.log("Product count:", count);

    const targetProduct = "Sauce Labs Bike Light";

    for (let i = 0; i < count; i++) {
        const name = await products.nth(i).locator(".inventory_item_name").textContent();

        console.log(`Found product: ${name?.trim()}`);

        if (name?.trim() === targetProduct) {
            console.log("Product matched! Adding to cart...");
            await products.nth(i).locator("button:has-text('Add to cart')").click();
            break;
        }
    }
    await page.locator(".shopping_cart_link").click();
    await page.locator(".cart_list").waitFor();
    const item = page.locator('.cart_item .inventory_item_name');
    await expect(item).toContainText('Sauce Labs Bike Light');
    console.log("Item is present in the cart page");
    await page.locator("text='Checkout'").click();
    await page.locator('[data-test="firstName"]').fill('name');
    await page.locator('[data-test="lastName"]').fill('lastname');
    await page.locator('[data-test="postalCode"]').fill('75145');
    await page.locator('[data-test="continue"]').click();
    /* const ocp =await page.locator(".inventory_item_name").textContent();
     expect(ocp).toStrictEqual("Sauce Labs Bike Light"); */
    await page.locator(".inventory_item_name").waitFor();
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Bike Light');
    console.log("item is displayed in the order confirmation page");
    await page.locator("#finish").click();
    await page.locator(".complete-text").waitFor();
    await expect(page.locator(".complete-text")).toHaveText(
        "Your order has been dispatched, and will arrive just as fast as the pony can get there!")


})
