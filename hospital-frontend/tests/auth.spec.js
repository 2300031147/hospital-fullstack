const { test, expect } = require('@playwright/test');

test('signup and login flow', async ({ page }) => {
  const base = 'http://localhost:5173';
  const ts = Date.now();
  const username = `ci_e2e_${ts}`;
  const email = `${username}@example.com`;
  const password = 'Pass123!';

  // Go to signup page
  await page.goto(`${base}/signup`);
  await page.fill('input[placeholder="Username"]', username);
  await page.fill('input[placeholder="Email"]', email);
  await page.fill('input[placeholder="Password"]', password);
  await Promise.all([
    page.waitForNavigation({ url: `${base}/` }),
    page.click('button:has-text("Sign Up")'),
  ]);

  // After signup, should be redirected to login page
  await expect(page).toHaveURL(`${base}/`);

  // Perform login
  await page.fill('input[placeholder="Username"]', username);
  await page.fill('input[placeholder="Password"]', password);
  await Promise.all([
    page.waitForNavigation({ url: `${base}/dashboard` }),
    page.click('button:has-text("Login")'),
  ]);

  // Confirm we're on the dashboard and token exists in localStorage
  await expect(page).toHaveURL(`${base}/dashboard`);
  const token = await page.evaluate(() => localStorage.getItem('token'));
  expect(token).toBeTruthy();
});
