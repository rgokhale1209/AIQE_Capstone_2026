import { APIRequestContext, APIResponse } from '@playwright/test';
import { env, requireGithubToken } from '../config/env';
import { testConfig } from '../config/test-config';

export class GitHubApi {
  constructor(private readonly request: APIRequestContext) {}

  async get(path: string, needsToken = false): Promise<APIResponse> {
    return this.request.get(this.createUrl(path), {
      headers: this.createHeaders(needsToken),
      timeout: testConfig.apiRequestTimeoutMs,
    });
  }

  async post(
    path: string,
    requestBody: object,
    needsToken = true,
  ): Promise<APIResponse> {
    return this.request.post(this.createUrl(path), {
      data: requestBody,
      headers: this.createHeaders(needsToken),
      timeout: testConfig.apiRequestTimeoutMs,
    });
  }

  async delete(path: string, needsToken = true): Promise<APIResponse> {
    return this.request.delete(this.createUrl(path), {
      headers: this.createHeaders(needsToken),
      timeout: testConfig.apiRequestTimeoutMs,
    });
  }

  private createUrl(path: string): string {
    return `${env.githubApiUrl}${path}`;
  }

  private createHeaders(needsToken: boolean): Record<string, string> {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    };

    if (needsToken) {
      headers.Authorization = `Bearer ${requireGithubToken()}`;
    }

    return headers;
  }
}
