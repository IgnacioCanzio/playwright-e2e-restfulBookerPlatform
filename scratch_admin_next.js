const { chromium } = require('@playwright/test');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('https://automationintesting.online/#/admin');
  await page.waitForTimeout(2000);
  
  await page.locator('input[name="username"], input#username, [data-testid="username"]').fill('admin');
  await page.locator('input[name="password"], input#password, [data-testid="password"]').fill('password');
  await page.locator('button:has-text("Login"), button#doLogin, [data-testid="submit"]').click();
  
  await page.waitForTimeout(3000);
  
  // Dump only the toolbar of the calendar to see what the buttons are called
  const toolbarHtml = await page.evaluate(() => {
     const toolbar = document.querySelector('.rbc-toolbar');
     return toolbar ? toolbar.outerHTML : 'NO_TOOLBAR';
  });
  
  fs.writeFileSync('dom_toolbar.html', toolbarHtml);
  await browser.close();
})();
