import { expect, test } from '@playwright/test';
import { Saucelogin } from '../PageObjects/Saucelogin.js';
import { Dashboard } from '../PageObjects/Dashboard.js';
import { POManager } from '../PageObjects/POManager.js';

test.only("full test", async ({ page }) => {
    /*const loginpage = new Saucelogin(page);
    const dashboard = new Dashboard(page);*/
    const pomanager = new POManager(page);
    const loginpage = pomanager.getLoginPage();
    const dashboard = pomanager.getdashboard();


  await loginpage.goto();
  await loginpage.validLogin('standard_user', 'secret_sauce');
  await page.pause();
  await dashboard.addCart();


})

