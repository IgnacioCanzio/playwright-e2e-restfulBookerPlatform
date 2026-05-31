const { chromium } = require('@playwright/test');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  
  await page.goto('https://automationintesting.online/admin');
  await page.waitForTimeout(2000);
  
  await page.locator('input[name="username"], input#username, [data-testid="username"]').fill('admin');
  await page.locator('input[name="password"], input#password, [data-testid="password"]').fill('password');
  await page.locator('button:has-text("Login"), button#doLogin, [data-testid="submit"]').click();
  
  await page.waitForTimeout(3000);
  
  // Click en el link de Report
  const reportLink = page.locator('a[href="#/admin/report"], a:has-text("Report")').first();
  await reportLink.waitFor({ state: 'visible' });
  await reportLink.click();
  
  await page.waitForTimeout(3000);
  
  // Guardar el DOM completo de la página de Report
  const html = await page.content();
  fs.writeFileSync('dom_report_fixed.html', html);
  
  await browser.close();
})();
