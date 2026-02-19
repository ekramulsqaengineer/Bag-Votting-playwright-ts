import { test } from '@playwright/test';

test('BAG - Payment Transaction List & View Icon Click', async ({ page }) => {

  await page.setViewportSize({ width: 1920, height: 1080 });

  // Login
  await page.goto('https://bag-votting.zhbsolutions.com/auth/login');
  await page.getByLabel('Email').fill('superAdmin@gmail.com');
  await page.getByLabel('Password').fill('password');
  await page.locator('button:has-text("Login now")').click();
  await page.waitForURL(url => !url.toString().includes('/auth/login'), { timeout: 30000 });
  console.log('✅ Login successful!');

  // Member Management > Payment Transaction List
  await page.locator('text=MEMBER MANAGEMENT').first().click();
  await page.waitForTimeout(500);
  await page.locator('text=Payment Transaction List').click();
  await page.waitForSelector('text=Payment Transaction List', { timeout: 15000 });
  await page.waitForTimeout(1000);
  console.log('✅ Payment Transaction List loaded!');

  await page.screenshot({ path: 'transaction-list.png', fullPage: false });

  // Right Scroll
  await page.evaluate(() => {
    const scrollables = document.querySelectorAll('.mantine-ScrollArea-viewport, [class*="ScrollArea"]');
    scrollables.forEach(el => { (el as HTMLElement).scrollLeft = 9999; });
    const table = document.querySelector('table');
    if (table) {
      let parent = table.parentElement;
      while (parent && parent !== document.body) {
        parent.scrollLeft = 9999;
        parent = parent.parentElement;
      }
    }
  });
  await page.waitForTimeout(800);

  // First Row View Icon Click via JS
  await page.evaluate(() => {
    const firstRow = document.querySelectorAll('table tbody tr')[0];
    if (!firstRow) return;
    const buttons = firstRow.querySelectorAll('button');
    if (buttons.length > 0) {
      const lastBtn = buttons[buttons.length - 1] as HTMLElement;
      lastBtn.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'center' });
      lastBtn.click();
    }
  });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'popup-opened.png', fullPage: false });

  // Close Popup
  const closeBtn = page.locator('button[aria-label="Close"], .mantine-Modal-close, button[aria-label="close"]').first();
  const closeVisible = await closeBtn.isVisible().catch(() => false);
  if (closeVisible) {
    await closeBtn.click();
    console.log('✅ Popup closed via button!');
  } else {
    await page.keyboard.press('Escape');
    console.log('✅ Popup closed via Escape!');
  }

  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'popup-closed.png', fullPage: false });
  console.log('✅ Done! URL:', page.url());
});