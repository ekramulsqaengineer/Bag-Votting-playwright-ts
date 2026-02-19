import { test } from '@playwright/test';

test('BAG - Polling View, Filter & Export', async ({ page }) => {

  // ─── Full Screen ──────────────────────────────────────────────────
  await page.setViewportSize({ width: 1920, height: 1080 });

  // ─── STEP 1: Login ───────────────────────────────────────────────
  await page.goto('https://bag-votting.zhbsolutions.com/auth/login');

  await page.getByLabel('Email').fill('superAdmin@gmail.com');
  await page.getByLabel('Password').fill('password'); // ← আসল password দিন

  await page.locator('button:has-text("Login now")').click();
  await page.waitForURL(url => !url.toString().includes('/auth/login'), { timeout: 30000 });
  console.log('✅ Login successful!');

  // ─── STEP 2: Member Management → Polling View ────────────────────
  await page.locator('text=MEMBER MANAGEMENT').or(
    page.locator('text=Member Management')
  ).first().click();
  await page.waitForTimeout(500);

  console.log('🗳️ Clicking Polling View...');
  await page.locator('text=Polling View').click();
  await page.waitForSelector('text=Polling List', { timeout: 15000 });
  await page.waitForTimeout(1000);
  console.log('✅ Polling View loaded!');

  await page.screenshot({ path: 'polling-view.png', fullPage: false });

  // ─── STEP 3: Right Scroll ─────────────────────────────────────────
  console.log('➡️ Scrolling right...');

  await page.evaluate(() => {
    const scrollables = document.querySelectorAll(
      '.mantine-ScrollArea-viewport, [class*="ScrollArea"], [style*="overflow-x"]'
    );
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
  await page.screenshot({ path: 'after-scroll-right.png', fullPage: false });

  // ─── STEP 4: Filter — "Life Member" ──────────────────────────────
  console.log('🔽 Applying filter...');

  // Filter input খুঁজো — ছবিতে "Life Member" দেখা যাচ্ছে
  const filterInput = page.locator('input[placeholder="Filter By"]').or(
    page.locator('input[placeholder*="filter" i]').or(
      page.locator('input[placeholder*="Member" i]')
    )
  ).first();

  await filterInput.scrollIntoViewIfNeeded();
  await filterInput.click();
  await page.waitForTimeout(500);

  // Option select করো
  const lifeOption = page.getByRole('option', { name: 'Life Member', exact: true });
  const lifeVisible = await lifeOption.isVisible().catch(() => false);

  if (lifeVisible) {
    await lifeOption.click();
    console.log('✅ Filter: Life Member selected!');
  } else {
    // First available option
    await page.getByRole('option').first().click();
    console.log('✅ Filter: First option selected!');
  }

  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'after-filter.png', fullPage: false });

  // ─── STEP 5: Export Button Click ─────────────────────────────────
  console.log('📥 Clicking Export button...');

  const exportBtn = page.locator('button:has-text("Export")');
  await exportBtn.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);

  // Download handle করো
  const downloadPromise = page.waitForEvent('download', { timeout: 15000 }).catch(() => null);

  await exportBtn.click();
  console.log('✅ Export clicked!');

  const download = await downloadPromise;
  if (download) {
    const fileName = download.suggestedFilename();
    await download.saveAs(fileName);
    console.log(`✅ File downloaded: ${fileName}`);
  } else {
    console.log('⚠️ No download detected');
  }

  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'after-export.png', fullPage: false });
  console.log('📸 All done!');
  console.log('📍 URL:', page.url());
});
