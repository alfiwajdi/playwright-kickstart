import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright settings for P0 Playwright Kickstart.
 * Full list of options: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // Where your test files live.
  testDir: './tests',

  // Max time for one test (30 seconds).
  timeout: 30_000,

  // Max time for one expect() check (5 seconds).
  expect: { timeout: 5_000 },

  // Run test files at the same time to save time.
  fullyParallel: true,

  // Stop if someone leaves test.only in the code on CI.
  forbidOnly: !!process.env.CI,

  // No retries on your laptop, so you see real failures. 2 retries on CI.
  retries: process.env.CI ? 2 : 0,

  // HTML report you can open with: npm run report
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    // Lets you write page.goto('/') instead of the full address.
    baseURL: 'https://www.saucedemo.com',

    // Record a trace for every test, so you can replay it in the Trace Viewer.
    trace: 'on',

    // Keep a screenshot only when a test fails.
    screenshot: 'only-on-failure',
  },

  // One browser keeps the first class simple and fast.
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
