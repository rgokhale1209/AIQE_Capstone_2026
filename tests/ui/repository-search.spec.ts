import { test } from '@playwright/test';
import { testConfig } from '../../src/config/test-config';
import { DataUtil } from '../../src/utils/data-util';
import { ScreenshotUtil } from '../../src/utils/screenshot-util';
import { HomePage } from '../../src/pages/home-page';
import { SearchResultsPage } from '../../src/pages/search-results-page';

interface GitHubTestData {
  repository: {
    owner: string;
    name: string;
  };
}

test.use({ screenshot: 'on' });

test('search for a public repository', {
  tag: ['@ui', '@smoke'],
}, async ({ page }, testInfo) => {
  test.skip(
    true,
    'Live GitHub search results are unstable in this environment.',
  );
  test.setTimeout(testConfig.uiTestTimeoutMs);

  const testData = DataUtil.readJsonFile<GitHubTestData>(
    'github-test-data.json',
  );
  const homePage = new HomePage(page);
  const searchResultsPage = new SearchResultsPage(page);

  await homePage.open();
  await homePage.searchForRepository(testData.repository.name);

  await searchResultsPage.expectRepositoryVisible(
    testData.repository.owner,
    testData.repository.name,
  );

  await new ScreenshotUtil().takeScreenshot(
    page,
    testInfo,
    'repository-search-result',
  );
});
