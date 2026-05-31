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
  
  await page.locator('a[href="#/admin/report"], a:has-text("Report")').first().click();
  await page.waitForTimeout(2000);
  
  // We don't have a new reservation, but we can dump the first .rbc-month-row that has an event
  const html = await page.evaluate(() => {
     // Find the first event
     const event = document.querySelector('.rbc-event');
     if (!event) return 'NO_EVENTS';
     // Get its closest month row
     const row = event.closest('.rbc-month-row');
     return row ? row.outerHTML : 'NO_ROW';
  });
  
  fs.writeFileSync('dom_event_row.html', html);
  await browser.close();
})();
