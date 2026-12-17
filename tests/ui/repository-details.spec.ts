import { test, expect } from '@playwright/test';
import { testConfig } from '../../src/config/test-config';
import { DataUtil } from '../../src/utils/data-util';
import { ScreenshotUtil } from '../../src/utils/screenshot-util';
import { RepositoryPage } from '../../src/pages/repository-page';

interface GitHubTestData {
  repository: {
    owner: string;
    name: string;
  };
}

test.use({ screenshot: 'on' });

test('verify public repository details', {
  tag: ['@ui', '@smoke'],
}, async ({ page }, testInfo) => {
  test.setTimeout(testConfig.uiTestTimeoutMs);

  const testData = DataUtil.readJsonFile<GitHubTestData>(
    'github-test-data.json',
  );
  const repositoryPage = new RepositoryPage(page);

  await repositoryPage.openRepository(
    testData.repository.owner,
    testData.repository.name,
  );

  expect(await repositoryPage.isRepositoryPageVisible()).toBe(true);
  expect(await repositoryPage.getRepositoryName()).toContain(
    testData.repository.name,
  );
  expect(await repositoryPage.getOwnerName()).toContain(
    testData.repository.owner,
  );

  await new ScreenshotUtil().takeScreenshot(
    page,
    testInfo,
    'repository-details-ui-result',
  );
});
