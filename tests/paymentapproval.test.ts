import { test } from '@playwright/test';

test('Payment Toggle Fix', async ({ page }) => {

  await page.setViewportSize({ width: 1920, height: 1080 });

  // Login
  await page.goto('https://bag-votting.zhbsolutions.com/auth/login');
  await page.getByLabel('Email').fill('superAdmin@gmail.com');
  await page.getByLabel('Password').fill('password');
  await page.locator('button:has-text("Login now")').click();
  await page.waitForURL(url => !url.toString().includes('/auth/login'), { timeout: 30000 });
  console.log('✅ Login!');

  // Payment Approval List
  await page.locator('text=MEMBER MANAGEMENT').first().click();
  await page.waitForTimeout(500);
  await page.locator('text=Payment Approval List').click();
  await page.waitForSelector('text=Payment Approval List', { timeout: 15000 });
  await page.waitForTimeout(1000);

  // Filter Unpaid
  await page.locator('input[placeholder="Filter By"]').click();
  await page.waitForTimeout(500);
  await page.getByRole('option', { name: 'Unpaid', exact: true }).click();
  await page.waitForTimeout(1500);
  console.log('✅ Filtered Unpaid');

  // ─── Toggle কে viewport এ আনো এবং mouse click করো ────────────────
  const clicked = await page.evaluate(() => {
    const firstRow = document.querySelectorAll('table tbody tr')[0];
    if (!firstRow) return false;

    const switches = firstRow.querySelectorAll('input[role="switch"]');
    const lastSwitch = switches[switches.length - 1] as HTMLInputElement;
    if (!lastSwitch) return false;

    // Label বা track খুঁজো
    const label = lastSwitch.closest('label') as HTMLElement;
    const clickEl = label || lastSwitch;

    // Scroll করো — horizontal + vertical দুটোই
    clickEl.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'nearest' });

    // Scroll area গুলোও scroll করো
    let el: HTMLElement | null = clickEl;
    while (el) {
      const style = window.getComputedStyle(el);
      if (style.overflowX === 'auto' || style.overflowX === 'scroll' ||
          style.overflow === 'auto' || style.overflow === 'scroll') {
        el.scrollLeft = el.scrollWidth;
      }
      el = el.parentElement;
      if (el === document.body) break;
    }

    return true;
  });

  await page.waitForTimeout(800);

  // Toggle এর current position নাও
  const pos = await page.evaluate(() => {
    const firstRow = document.querySelectorAll('table tbody tr')[0];
    const switches = firstRow?.querySelectorAll('input[role="switch"]');
    const lastSwitch = switches?.[switches.length - 1];
    const label = lastSwitch?.closest('label') || lastSwitch;
    const rect = label?.getBoundingClientRect();
    if (!rect) return null;
    return { x: Math.round(rect.x + rect.width / 2), y: Math.round(rect.y + rect.height / 2) };
  });

  console.log('📍 Toggle position:', pos);

  if (pos) {
    // Mouse দিয়ে click
    await page.mouse.move(pos.x, pos.y);
    await page.waitForTimeout(200);
    await page.mouse.click(pos.x, pos.y);
    console.log(`✅ Mouse clicked at (${pos.x}, ${pos.y})`);
  }

  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'toggle.png', fullPage: false });

  // Approve button
  const approveBtn = page.locator('button:has-text("Approve Payment")');
  const disabled = await approveBtn.getAttribute('data-disabled');
  console.log('Approve disabled:', disabled);

  if (!disabled || disabled === 'false') {
    await approveBtn.click();
    console.log('✅ Approved!');
  } else {
    console.log('⚠️ Toggle did not work — button still disabled');
  }

  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'done.png', fullPage: false });
  console.log('📍 URL:', page.url());
});