import { APIRequestContext } from '@playwright/test';
import { GitHubApi } from './github-api';

export interface GitHubUserResponse {
  status: number;
  body: {
    login: string;
    name: string | null;
  };
}

export class UserApi {
  private readonly githubApi: GitHubApi;

  constructor(request: APIRequestContext) {
    this.githubApi = new GitHubApi(request);
  }

  async getAuthenticatedUser(): Promise<GitHubUserResponse> {
    const response = await this.githubApi.get('/user', true);

    return {
      status: response.status(),
      body: await response.json(),
    };
  }
}
