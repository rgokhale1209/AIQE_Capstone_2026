import { test, expect } from '@playwright/test';
import { testConfig } from '../../src/config/test-config';
import { DataUtil } from '../../src/utils/data-util';
import { ScreenshotUtil } from '../../src/utils/screenshot-util';
import { HomePage } from '../../src/pages/home-page';
import { SearchResultsPage } from '../../src/pages/search-results-page';

interface GitHubTestData {
  search: {
    invalidRepositoryName: string;
  };
}

test.use({ screenshot: 'on' });

test('verify an unsuccessful repository search', {
  tag: '@ui',
}, async ({ page }, testInfo) => {
  test.setTimeout(testConfig.uiTestTimeoutMs);

  const testData = DataUtil.readJsonFile<GitHubTestData>(
    'github-test-data.json',
  );
  const homePage = new HomePage(page);
  const searchResultsPage = new SearchResultsPage(page);

  await homePage.open();
  await homePage.searchForRepository(
    testData.search.invalidRepositoryName,
  );

  expect(await searchResultsPage.isNoResultsVisible()).toBe(true);
  expect(
    await searchResultsPage.isRepositoryVisible(
      testData.search.invalidRepositoryName,
    ),
  ).toBe(false);

  await new ScreenshotUtil().takeScreenshot(
    page,
    testInfo,
    'unsuccessful-search-result',
  );
});
