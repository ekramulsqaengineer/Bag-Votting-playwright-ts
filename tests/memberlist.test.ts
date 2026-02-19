import { test, expect } from '@playwright/test';
import path from 'path';

test('BAG - Member List Full Screen & Export', async ({ page, context }) => {

  // ─── Full Screen (1920x1080) ──────────────────────────────────────
  await page.setViewportSize({ width: 1920, height: 1080 });

  // ─── STEP 1: Login ───────────────────────────────────────────────
  await page.goto('https://bag-votting.zhbsolutions.com/auth/login');

  await page.getByLabel('Email').fill('superAdmin@gmail.com');
  await page.getByLabel('Password').fill('password'); // ← আসল password দিন

  await page.locator('button:has-text("Login now")').click();

  await page.waitForURL(url => !url.toString().includes('/auth/login'), { timeout: 30000 });
  console.log('✅ Login successful!');

  // ─── STEP 2: Member Management → Member List ──────────────────────
  console.log('📂 Clicking Member Management...');

  await page.locator('text=MEMBER MANAGEMENT').or(
    page.locator('text=Member Management')
  ).first().click();

  await page.waitForTimeout(500);

  await page.locator('text=Member List').click();

  await page.waitForSelector('text=Member List', { timeout: 15000 });
  console.log('✅ Member List page loaded!');

  await page.waitForTimeout(800);

  // ─── STEP 3: Search ───────────────────────────────────────────────
  console.log('🔍 Searching...');

  const searchInput = page.locator('input[placeholder="Search by keywords"]');
  await searchInput.scrollIntoViewIfNeeded();
  await searchInput.click();
  await searchInput.fill('Abid');
  await page.waitForTimeout(1500);

  console.log('✅ Search done!');

  // ─── STEP 4: Filter By ───────────────────────────────────────────
  console.log('🔽 Filter By...');

  const filterBy = page.locator('input[placeholder="Filter By"]').or(
    page.locator('text=Filter By')
  ).first();

  await filterBy.scrollIntoViewIfNeeded();
  await filterBy.click();
  await page.waitForTimeout(500);

  await page.getByRole('option').first().click();
  await page.waitForTimeout(800);
  console.log('✅ Filter selected!');

  // ─── STEP 5: Select Panel ─────────────────────────────────────────
  console.log('🔽 Select Panel...');

  const selectPanel = page.locator('input[placeholder="Select panel"]').or(
    page.locator('text=Select panel')
  ).first();

  await selectPanel.scrollIntoViewIfNeeded();
  await selectPanel.click();
  await page.waitForTimeout(500);

  await page.getByRole('option', { name: 'Panel A', exact: true }).click();
  await page.waitForTimeout(800);
  console.log('✅ Panel A selected!');

  // ─── Screenshot before export ─────────────────────────────────────
  await page.screenshot({ path: 'before-export.png', fullPage: false });
  console.log('📸 Screenshot saved: before-export.png');

  // ─── STEP 6: Export Button Click ─────────────────────────────────
  console.log('📥 Clicking Export button...');

  const exportBtn = page.locator('button:has-text("Export")');
  await exportBtn.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);

  // Download event handle করো
  const downloadPromise = page.waitForEvent('download', { timeout: 15000 }).catch(() => null);

  await exportBtn.click();
  console.log('✅ Export button clicked!');

  // Download complete হওয়া পর্যন্ত অপেক্ষা
  const download = await downloadPromise;

  if (download) {
    const fileName = download.suggestedFilename();
    const savePath = path.join(process.cwd(), fileName);
    await download.saveAs(savePath);
    console.log(`✅ File downloaded: ${fileName}`);
    console.log(`📁 Saved to: ${savePath}`);
  } else {
    console.log('⚠️ No download detected - export may have opened in new tab or another format');
  }

  await page.waitForTimeout(2000);

  await page.screenshot({ path: 'after-export.png', fullPage: false });
  console.log('📸 Screenshot saved: after-export.png');
  console.log('✅ All done!');
});