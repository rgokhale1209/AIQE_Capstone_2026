import { test, expect } from '@playwright/test';
import { testConfig } from '../../src/config/test-config';
import { DataUtil } from '../../src/utils/data-util';
import { ScreenshotUtil } from '../../src/utils/screenshot-util';
import { UserProfilePage } from '../../src/pages/user-profile-page';

interface GitHubTestData {
  user: {
    username: string;
  };
}

test.use({ screenshot: 'on' });

test('validate a public user profile', {
  tag: '@ui',
}, async ({ page }, testInfo) => {
  test.setTimeout(testConfig.uiTestTimeoutMs);

  const testData = DataUtil.readJsonFile<GitHubTestData>(
    'github-test-data.json',
  );
  const userProfilePage = new UserProfilePage(page);

  await userProfilePage.openProfile(testData.user.username);

  expect(await userProfilePage.isProfileVisible()).toBe(true);
  expect(await userProfilePage.getUsername()).toBe(testData.user.username);

  await new ScreenshotUtil().takeScreenshot(
    page,
    testInfo,
    'user-profile-result',
  );
});
