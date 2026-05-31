const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://automationintesting.online');
  
  // Click Book Now
  await page.locator('a[href="#booking"].btn-primary.btn-lg').click();
  
  // Wait for the booking section to be visible
  await page.waitForTimeout(2000); // give it time to render the calendar/form
  
  // Get the HTML of the booking area or the whole body
  const html = await page.content();
  const fs = require('fs');
  fs.writeFileSync('dom_dump.html', html);
  
  await browser.close();
})();
