import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';
import { testConfig } from './src/config/test-config';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: testConfig.testDirectory,
  /* Run tests in files in parallel */
  fullyParallel: testConfig.runTestsInParallel,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: testConfig.failOnFocusedTests,
  /* Retry on CI only */
  retries: testConfig.retries,
  /* Opt out of parallel tests on CI. */
  workers: testConfig.workers,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: testConfig.reporter,
  /* Allow extra time for slow machines and network connections. */
  timeout: testConfig.testTimeoutMs,
  expect: {
    timeout: testConfig.assertionTimeoutMs,
  },
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL shared by UI tests. */
    baseURL: env.githubUiUrl,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: testConfig.trace,
    screenshot: 'on',
    actionTimeout: testConfig.actionTimeoutMs,
    navigationTimeout: testConfig.navigationTimeoutMs,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
