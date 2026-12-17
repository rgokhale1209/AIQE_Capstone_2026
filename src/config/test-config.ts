import type { ReporterDescription } from '@playwright/test';

/**
 * Test settings used by playwright.config.ts.
 *
 * Keeping these values in one place makes the project easier to read and
 * change. Beginners can adjust a timeout or reporter here without opening
 * the Playwright configuration file.
 */
export const testConfig = {
  testDirectory: './tests',
  runTestsInParallel: true,
  failOnFocusedTests: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { open: 'never' }],
    ['line'],
  ] as ReporterDescription[],
  testTimeoutMs: 120_000,
  assertionTimeoutMs: 120_000,
  actionTimeoutMs: 120_000,
  navigationTimeoutMs: 120_000,
  apiTestTimeoutMs: 180_000,
  apiRequestTimeoutMs: 180_000,
  uiTestTimeoutMs: 180_000,
  e2eTestTimeoutMs: 240_000,
  trace: 'on-first-retry' as const,
}
