const { defineConfig } = require('cypress');

const BASE_URL = process.env.BASE_URL || 'https://the-internet.herokuapp.com';
const NETWORK_PROFILE = (process.env.NETWORK_PROFILE || 'normal').toLowerCase();

module.exports = defineConfig({
  e2e: {
    baseUrl: BASE_URL,
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    defaultCommandTimeout: NETWORK_PROFILE === 'slow3g' ? 20_000 : 10_000,
    pageLoadTimeout: NETWORK_PROFILE === 'slow3g' ? 60_000 : 30_000,
    requestTimeout: NETWORK_PROFILE === 'slow3g' ? 20_000 : 10_000,
    responseTimeout: NETWORK_PROFILE === 'slow3g' ? 45_000 : 30_000,
    video: false,
    screenshotOnRunFailure: true,
    retries: {
      runMode: process.env.CI ? 1 : 0,
      openMode: 0,
    },
    env: {
      NETWORK_PROFILE,
    },
    setupNodeEvents(on, config) {
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.family === 'chromium' && browser.name !== 'electron') {
          launchOptions.args.push('--disable-gpu');
        }
        return launchOptions;
      });
      return config;
    },
  },
});
