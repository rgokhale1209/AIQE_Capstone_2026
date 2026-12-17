import { test } from '@playwright/test';
import { env } from '../../src/config/env';
import { testConfig } from '../../src/config/test-config';
import { DataUtil } from '../../src/utils/data-util';
import { ApiResponseUtil } from '../../src/utils/api-response-util';
import { UserApi } from '../../src/api/user-api';

interface GitHubTestData {
  user: {
    username: string;
  };
}

test.use({ screenshot: 'off' });

test('get the authenticated GitHub user', {
  tag: '@api',
}, async ({ request }, testInfo) => {
  test.setTimeout(testConfig.apiTestTimeoutMs);
  test.skip(
    !env.githubToken,
    'Add GITHUB_TOKEN to .env to run this authenticated API test.',
  );

  const testData = DataUtil.readJsonFile<GitHubTestData>(
    'github-test-data.json',
  );
  const userApi = new UserApi(request);
  const result = await userApi.getAuthenticatedUser();

  ApiResponseUtil.expectStatus(result.status, 200);
  ApiResponseUtil.expectField(
    result.body.login,
    testData.user.username,
  );
  await ApiResponseUtil.attachResponse(
    testInfo,
    'authenticated-user-response',
    result.body,
  );
});
