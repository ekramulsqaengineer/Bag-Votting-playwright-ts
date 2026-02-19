import { test } from '@playwright/test';

test('Search Voter by ID', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });

  await page.goto('https://bag-votting.zhbsolutions.com/auth/login');
  await page.getByLabel('Email').fill('superAdmin@gmail.com');
  await page.getByLabel('Password').fill('password');
  await page.locator('button:has-text("Login now")').click();
  await page.waitForURL(url => !url.toString().includes('/auth/login'), { timeout: 30000 });

  await page.locator('text=VOTE MANAGEMENT').first().click();
  await page.waitForTimeout(500);
  await page.locator('text=Voter Search').click();
  await page.waitForSelector('text=Search Voters', { timeout: 15000 });
  await page.waitForTimeout(800);

  // ✅ Enter 98773
  await page.locator('input[data-path="query"]').click();
  await page.locator('input[data-path="query"]').fill('98773');
  await page.waitForTimeout(400);

  await page.locator('button:has-text("Search")').click();
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'result.png' });
  console.log('✅ Done!');
});