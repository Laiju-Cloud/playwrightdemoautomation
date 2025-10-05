import { expect, test } from '@playwright/test';
test("torrid test", async ({ page }) => {
  await page.goto("https://dev.web.torrid.com/")
  await page.getByRole('button',{name:'CONTINUE TO SHOP'}).click();
  page.on('dialog',dialog=> dialog.dismiss());
  page.pause();
  const frame= page.frameLocator("sidebar-iframe-close");
  

})