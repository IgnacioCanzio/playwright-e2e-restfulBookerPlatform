const { chromium } = require('@playwright/test');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('https://automationintesting.online/#/admin');
  await page.waitForTimeout(2000);
  
  // Login
  await page.locator('input[name="username"], input#username, [data-testid="username"]').fill('admin');
  await page.locator('input[name="password"], input#password, [data-testid="password"]').fill('password');
  await page.locator('button:has-text("Login"), button#doLogin, [data-testid="submit"]').click();
  
  await page.waitForTimeout(3000);
  
  // Try to click 'Report' if it exists
  const reportLink = page.locator('a[href="#/admin/report"], a:has-text("Report")').first();
  if (await reportLink.isVisible()) {
      await reportLink.click();
      await page.waitForTimeout(3000);
  } else {
      await page.goto('https://automationintesting.online/#/admin/report');
      await page.waitForTimeout(3000);
  }
  
  const html = await page.content();
  fs.writeFileSync('dom_report_final.html', html);
  
  await browser.close();
})();
