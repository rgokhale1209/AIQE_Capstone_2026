import { test } from '@playwright/test';
import { RepositoryApi } from '../../src/api/repository-api';
import { testConfig } from '../../src/config/test-config';
import { ApiResponseUtil } from '../../src/utils/api-response-util';
import { DataUtil } from '../../src/utils/data-util';

interface GitHubTestData {
  repository: {
    owner: string;
  };
  api: {
    missingRepositoryName: string;
  };
}

test.use({ screenshot: 'off' });

test('verify a failed repository request', {
  tag: '@api',
}, async ({ request }, testInfo) => {
  test.setTimeout(testConfig.apiTestTimeoutMs);

  const testData = DataUtil.readJsonFile<GitHubTestData>(
    'github-test-data.json',
  );
  const repositoryApi = new RepositoryApi(request);
  const result = await repositoryApi.getMissingRepository(
    testData.repository.owner,
    testData.api.missingRepositoryName,
  );

  ApiResponseUtil.expectStatus(result.status, 404);
  ApiResponseUtil.expectField(result.body.message, 'Not Found');
  ApiResponseUtil.expectField(
    typeof result.body.documentation_url,
    'string',
  );
  await ApiResponseUtil.attachResponse(
    testInfo,
    'failed-repository-response',
    result.body,
  );
});
