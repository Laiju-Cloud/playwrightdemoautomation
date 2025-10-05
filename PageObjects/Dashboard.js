
class Dashboard {
    constructor(page) {
        this.products = page.locator(".inventory_item");
        this.cart = page.locator(".shopping_cart_link")
    }
    async addCart(targetProduct) {

        const count = await this.products.count();

        for (let i = 0; i < count; i++) {
            const name = await this.products.nth(i).locator(".inventory_item_name").textContent();

            console.log(`Found product: ${name?.trim()}`);

            if (name?.trim() === targetProduct) {
                console.log("Product matched! Adding to cart...");
                await products.nth(i).locator("button:has-text('Add to cart')").click();
                break;
            }
        }
        await this.cart.click();
    }
}
module.exports = { Dashboard }