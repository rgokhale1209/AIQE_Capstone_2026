import { expect, Locator, Page, TestInfo } from '@playwright/test';
import { testConfig } from '../config/test-config';
import { ScreenshotUtil } from '../utils/screenshot-util';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async open(path: string): Promise<void> {
    await this.page.goto(path, {
      timeout: testConfig.navigationTimeoutMs,
    });
  }

  async click(locator: Locator): Promise<void> {
    await locator.click({ timeout: testConfig.actionTimeoutMs });
  }

  async fill(locator: Locator, text: string): Promise<void> {
    await locator.fill(text, { timeout: testConfig.actionTimeoutMs });
  }

  async pressEnter(locator: Locator): Promise<void> {
    await locator.press('Enter', { timeout: testConfig.actionTimeoutMs });
  }

  async getText(locator: Locator): Promise<string> {
    const text = await locator.textContent({
      timeout: testConfig.actionTimeoutMs,
    });
    return text?.trim() ?? '';
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible({ timeout: testConfig.actionTimeoutMs });
  }

  async waitForVisible(locator: Locator): Promise<void> {
    await locator.waitFor({
      state: 'visible',
      timeout: testConfig.actionTimeoutMs,
    });
  }

  async expectVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible({
      timeout: testConfig.assertionTimeoutMs,
    });
  }

  async expectText(locator: Locator, expectedText: string): Promise<void> {
    await expect(locator).toContainText(expectedText, {
      timeout: testConfig.assertionTimeoutMs,
    });
  }

  async takeScreenshot(
    testInfo: TestInfo,
    screenshotName: string,
  ): Promise<void> {
    const screenshotUtil = new ScreenshotUtil();
    await screenshotUtil.takeScreenshot(
      this.page,
      testInfo,
      screenshotName,
    );
  }
}
