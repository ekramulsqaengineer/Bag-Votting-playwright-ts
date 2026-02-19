import { test, expect } from '@playwright/test';

test('BAG Member System - Login & Fill Registration Form', async ({ page }) => {

  // ─── Full Screen ──────────────────────────────────────────────────
  await page.setViewportSize({ width: 1920, height: 1080 });

  // ─── STEP 1: Login ───────────────────────────────────────────────
  await page.goto('https://bag-votting.zhbsolutions.com/auth/login');

  await page.getByLabel('Email').fill('superAdmin@gmail.com');
  await page.getByLabel('Password').fill('password');
  await page.locator('button:has-text("Login now")').click();

  await page.waitForURL(url => !url.toString().includes('/auth/login'), { timeout: 30000 });
  console.log('✅ Login successful!');

  // ─── STEP 2: Navigate to Registration Form ────────────────────────
  await page.goto('https://bag-votting.zhbsolutions.com/dashboard/registration-form');
  await page.waitForSelector('text=BAG Member Registration', { timeout: 15000 });
  console.log('✅ Registration Form loaded!');

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  await page.waitForTimeout(500);

  // ─── STEP 3: Fill Personal Information ───────────────────────────

  // First Name
  await page.locator('input[placeholder="First name"]').scrollIntoViewIfNeeded();
  await page.locator('input[placeholder="First name"]').fill('John');

  // Middle Name
  await page.locator('input[placeholder="Middle name (optional)"]').fill('Michael');

  // Last Name
  await page.locator('input[placeholder="Last name"]').fill('Doe');

  // ─── Gender (Mantine Select) ──────────────────────────────────────
  console.log('🔽 Selecting Gender...');
  await page.locator('input[data-path="gender"]').scrollIntoViewIfNeeded();
  await page.locator('input[data-path="gender"]').click();
  await page.waitForTimeout(500);
  await page.getByRole('option', { name: 'Male', exact: true }).click();
  console.log('✅ Gender selected: Male');
  await page.waitForTimeout(300);

  // ─── Date of Birth ────────────────────────────────────────────────
  await page.locator('input[placeholder="mm/dd/yyyy"]').first().fill('01/15/1990');

  // ─── Email ────────────────────────────────────────────────────────
  await page.locator('input[placeholder="email@example.com"]').fill('john.doe@example.com');

  // ─── Phone ────────────────────────────────────────────────────────
  await page.locator('input[placeholder="10 digit number only"]').fill('4045551234');

  // ─── Address ──────────────────────────────────────────────────────
  await page.locator('input[placeholder="Street address, City, State, ZIP"]').fill('123 Peachtree St NE, Atlanta, GA 30303');

  // ─── ID Last 5 digits ─────────────────────────────────────────────
  await page.locator('input[placeholder="Last 5 digits"]').fill('12345');

  // ─── License Expiration ───────────────────────────────────────────
  await page.locator('input[placeholder="mm/dd/yyyy"]').last().fill('12/31/2027');

  // ─── Scroll Down ──────────────────────────────────────────────────
  await page.evaluate(() => window.scrollBy({ top: 300, behavior: 'smooth' }));
  await page.waitForTimeout(600);

  // ─── STEP 4: Membership Plan Dropdown ────────────────────────────
  console.log('🔽 Clicking Membership Plan dropdown...');
  await page.locator('input[placeholder="Choose plan"]').scrollIntoViewIfNeeded();
  await page.locator('input[placeholder="Choose plan"]').click();
  await page.waitForTimeout(500);
  await page.getByRole('option', { name: 'Standard Member ($20.00)', exact: true }).click();
  console.log('✅ Membership Plan selected: Standard Member');
  await page.waitForTimeout(400);

  // ─── Scroll Down more ─────────────────────────────────────────────
  await page.evaluate(() => window.scrollBy({ top: 300, behavior: 'smooth' }));
  await page.waitForTimeout(600);

  // ─── STEP 5: Confirmation Checkbox ───────────────────────────────
  // ❌ "18 or up?" switch নয় — ✅ confirmation checkbox টা আলাদা
  // mantine-Switch-input (disabled) বাদ দিয়ে শুধু enabled checkbox
  console.log('☑️ Clicking confirmation checkbox...');

  const checkbox = page.locator('input[type="checkbox"]:not([role="switch"]):not(:disabled)').first();
  await checkbox.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);

  // force: true দিয়ে click করা — Mantine custom checkbox এর জন্য
  await checkbox.click({ force: true });

  await page.waitForTimeout(300);
  console.log('✅ Checkbox clicked!');

  // ─── STEP 6: Scroll to Register Now ──────────────────────────────
  const registerBtn = page.locator('button:has-text("Register Now")');
  await registerBtn.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);

  await page.screenshot({ path: 'before-register.png', fullPage: true });
  console.log('📸 Screenshot saved: before-register.png');

  // ─── STEP 7: Register Now Click ──────────────────────────────────
  console.log('🚀 Clicking Register Now...');
  await registerBtn.click();

  await page.waitForTimeout(3000);

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  await page.waitForTimeout(500);

  await page.screenshot({ path: 'after-register.png', fullPage: true });
  console.log('✅ Done!');
  console.log('📍 Current URL:', page.url());
});