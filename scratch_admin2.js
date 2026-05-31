const { chromium } = require('@playwright/test');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('https://automationintesting.online/#/admin');
  await page.waitForTimeout(2000);
  
  const html = await page.content();
  fs.writeFileSync('dom_admin.html', html);
  
  await browser.close();
})();
