const { defineConfig, devices } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'https://the-internet.herokuapp.com';
const NETWORK_PROFILE = (process.env.NETWORK_PROFILE || 'normal').toLowerCase();

module.exports = defineConfig({
  testDir: './tests/playwright',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  timeout: NETWORK_PROFILE === 'slow3g' ? 60_000 : 30_000,
  expect: {
    timeout: NETWORK_PROFILE === 'slow3g' ? 20_000 : 10_000,
  },
  reporter: [
    ['list'],
    ['json', { outputFile: 'test-results/playwright-results.json' }],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ],
  use: {
    baseURL: BASE_URL,
    browserName: 'chromium',
    headless: true,
    navigationTimeout: NETWORK_PROFILE === 'slow3g' ? 45_000 : 20_000,
    actionTimeout: NETWORK_PROFILE === 'slow3g' ? 20_000 : 10_000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
