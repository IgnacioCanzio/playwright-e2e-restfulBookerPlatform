const { chromium } = require('@playwright/test');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  console.log("Navigating to admin...");
  await page.goto('https://automationintesting.online/#/admin');
  
  console.log("Logging in...");
  await page.locator('[data-testid="username"]').fill('admin');
  await page.locator('[data-testid="password"]').fill('password');
  await page.locator('[data-testid="submit"]').click();
  
  console.log("Waiting for dashboard...");
  await page.waitForTimeout(2000); // Wait for login and routing
  
  // Let's dump the DOM of the dashboard just in case
  const dashboardHtml = await page.content();
  fs.writeFileSync('dom_dashboard.html', dashboardHtml);
  
  console.log("Navigating to report...");
  // Go to report. It could be /#/admin/report. We look for a link with text Report or we just go there.
  await page.goto('https://automationintesting.online/#/admin/report');
  await page.waitForTimeout(2000);
  
  const reportHtml = await page.content();
  fs.writeFileSync('dom_report.html', reportHtml);
  
  await browser.close();
  console.log("Done");
})();
