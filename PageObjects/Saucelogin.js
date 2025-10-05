import { sign } from "crypto";

class Saucelogin {
    constructor(page) {
        this.page = page;
        this.username = page.locator("#user-name");
        this.password = page.locator("#password");
        this.signin = page.locator("#login-button");
    }

    async goto() {
        await this.page.goto("https://www.saucedemo.com/");
    }



    async validLogin(email, pass) {
        await this.username.fill(email);
        await this.password.fill(pass)
        await this.signin.click();
    }
}
module.exports={Saucelogin}
