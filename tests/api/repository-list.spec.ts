import { test } from '@playwright/test';
import { RepositoryApi } from '../../src/api/repository-api';
import { testConfig } from '../../src/config/test-config';
import { ApiResponseUtil } from '../../src/utils/api-response-util';
import { DataUtil } from '../../src/utils/data-util';

interface GitHubTestData {
  repository: {
    owner: string;
    name: string;
  };
}

test.use({ screenshot: 'off' });

test('get repository list for a user', {
  tag: '@api',
}, async ({ request }, testInfo) => {
  test.setTimeout(testConfig.apiTestTimeoutMs);

  const testData = DataUtil.readJsonFile<GitHubTestData>(
    'github-test-data.json',
  );
  const repositoryApi = new RepositoryApi(request);
  const result = await repositoryApi.getRepositoriesForUser(
    testData.repository.owner,
  );

  ApiResponseUtil.expectStatus(result.status, 200);
  ApiResponseUtil.expectArray(result.body);

  const expectedRepository = result.body.find(
    (repository) => repository.name === testData.repository.name,
  );
  ApiResponseUtil.expectField(
    expectedRepository?.name,
    testData.repository.name,
  );
  await ApiResponseUtil.attachResponse(
    testInfo,
    'repository-list-response',
    result.body,
  );
});
