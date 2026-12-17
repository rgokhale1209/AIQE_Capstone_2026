import { Page, TestInfo } from '@playwright/test';

export class ScreenshotUtil {
  async takeScreenshot(
    page: Page,
    testInfo: TestInfo,
    screenshotName: string,
  ): Promise<void> {
    const screenshotPath = testInfo.outputPath(`${screenshotName}.png`);
    await page.screenshot({
      path: screenshotPath,
      fullPage: true,
      timeout: 120_000,
    });
  }
}
