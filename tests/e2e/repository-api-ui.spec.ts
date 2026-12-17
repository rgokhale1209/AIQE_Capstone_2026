import { test } from '@playwright/test';
import { env } from '../../src/config/env';
import { testConfig } from '../../src/config/test-config';
import { DataUtil } from '../../src/utils/data-util';
import { ApiResponseUtil } from '../../src/utils/api-response-util';
import { ScreenshotUtil } from '../../src/utils/screenshot-util';
import { RepositoryApi } from '../../src/api/repository-api';
import { RepositoryPage } from '../../src/pages/repository-page';

interface GitHubTestData {
  repository: {
    owner: string;
  };
}

test.use({ screenshot: 'on' });

test('create repository through API, verify it in UI, and delete it', {
  tag: ['@e2e', '@smoke'],
}, async ({
  request,
  page,
}, testInfo) => {
  test.setTimeout(testConfig.e2eTestTimeoutMs);
  test.skip(
    !env.githubToken,
    'Add GITHUB_TOKEN to .env to run this create/delete E2E test.',
  );

  const testData = DataUtil.readJsonFile<GitHubTestData>(
    'github-test-data.json',
  );
  const repositoryApi = new RepositoryApi(request);
  const repositoryPage = new RepositoryPage(page);
  const uniqueName = `AIQE_E2E_${Date.now()}`;
  let repositoryWasCreated = false;

  try {
    const createResult = await repositoryApi.createRepository(
      uniqueName,
      'Repository created by the Phase 5 Playwright E2E test',
    );

    ApiResponseUtil.expectStatus(createResult.status, 201);
    ApiResponseUtil.expectField(createResult.body.name, uniqueName);
    repositoryWasCreated = true;

    await repositoryPage.openRepository(
      testData.repository.owner,
      uniqueName,
    );

    ApiResponseUtil.expectField(
      await repositoryPage.isRepositoryPageVisible(),
      true,
    );
    ApiResponseUtil.expectField(
      await repositoryPage.getRepositoryName(),
      uniqueName,
    );
    ApiResponseUtil.expectField(
      await repositoryPage.getOwnerName(),
      testData.repository.owner,
    );

    await new ScreenshotUtil().takeScreenshot(
      page,
      testInfo,
      'repository-api-ui-e2e-result',
    );
  } finally {
    if (repositoryWasCreated) {
      const deleteResult = await repositoryApi.deleteRepository(
        testData.repository.owner,
        uniqueName,
      );
      ApiResponseUtil.expectStatus(deleteResult.status, 204);
    }
  }
});
