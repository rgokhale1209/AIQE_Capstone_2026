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

test('get GitHub repository details', {
  tag: ['@api', '@smoke'],
}, async ({ request }, testInfo) => {
  test.setTimeout(testConfig.apiTestTimeoutMs);

  const testData = DataUtil.readJsonFile<GitHubTestData>(
    'github-test-data.json',
  );
  const repositoryApi = new RepositoryApi(request);
  const result = await repositoryApi.getRepository(
    testData.repository.owner,
    testData.repository.name,
  );

  ApiResponseUtil.expectStatus(result.status, 200);
  ApiResponseUtil.expectField(
    result.body.name,
    testData.repository.name,
  );
  ApiResponseUtil.expectField(
    result.body.owner.login,
    testData.repository.owner,
  );
  await ApiResponseUtil.attachResponse(
    testInfo,
    'repository-details-response',
    result.body,
  );
});
