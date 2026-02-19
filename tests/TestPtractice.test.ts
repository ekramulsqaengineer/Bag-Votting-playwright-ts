import { test, expect } from '@playwright/test';

test('BAG Member System - Login & Fill Registration Form', async ({ page }) => {

Key Components:
test() → defines test


page → browser tab


expect() → assertion



4️⃣ Locators (Very Important 🔥)
Best Practice Order:
getByRole (Best)


getByLabel


getByPlaceholder


CSS selector


XPath (Last option)


Examples:
page.getByRole('button', { name: 'Login' })
page.getByPlaceholder('Enter username')
page.locator('#id')
page.locator('.class')


5️⃣ Actions
await page.click()
await page.fill()
await page.type()
await page.check()
await page.selectOption()
await page.hover()
await page.keyboard.press('Enter')


6️⃣ Assertions
await expect(locator).toBeVisible()
await expect(locator).toHaveText('Hello')
await expect(page).toHaveURL(/dashboard/)
await expect(locator).toBeEnabled()
await expect(locator).toHaveCount(3)


7️⃣ Auto Waiting (Powerful Feature)
Playwright automatically waits for:
Element visible


Element stable


Navigation complete


Network idle


❌ Avoid:
waitForTimeout()

✅ Use:
await expect(page).toHaveURL(/dashboard/)


8️⃣ Test Hooks
test.beforeEach(async ({ page }) => {})
test.afterEach(async ({ page }) => {})
test.beforeAll(async () => {})
test.afterAll(async () => {})

Useful for:
Login setup


Cleanup


Session handling



9️⃣ Running Tests
Run all:
npx playwright test

Run specific file:
npx playwright test login.spec.ts

Run in UI mode:
npx playwright test --ui

Run headed:
npx playwright test --headed
});