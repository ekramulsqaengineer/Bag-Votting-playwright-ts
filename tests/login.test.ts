import { test, expect } from '@playwright/test';

test('BAG Member System - Login', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://bag-votting.zhbsolutions.com/auth/login');

  // Wait for the page to load
  await expect(page).toHaveURL(/auth\/login/);

  // Fill in Email
  await page.getByLabel('Email').fill('superAdmin@gmail.com');

  // Fill in Password
  await page.getByLabel('Password').fill('password');

  // Click Login button
  await page.getByRole('button', { name: 'Login now' }).click();

  // Wait for navigation after login
  await page.waitForURL(url => !url.toString().includes('/auth/login'), {
    timeout: 10000,
  });

  // Assert successful login (adjust URL or selector as needed)
  await expect(page).not.toHaveURL(/auth\/login/);

  console.log('Login successful! Current URL:', page.url());
});