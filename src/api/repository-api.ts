import { APIRequestContext } from '@playwright/test';
import { GitHubApi } from './github-api';

export interface GitHubRepositoryResponse {
  status: number;
  body: {
    name: string;
    full_name: string;
    owner: {
      login: string;
    };
  };
}

export interface GitHubApiErrorResponse {
  status: number;
  body: {
    message: string;
    documentation_url: string;
  };
}

export interface GitHubDeleteResponse {
  status: number;
}

export class RepositoryApi {
  private readonly githubApi: GitHubApi;

  constructor(request: APIRequestContext) {
    this.githubApi = new GitHubApi(request);
  }

  async getRepository(
    ownerName: string,
    repositoryName: string,
  ): Promise<GitHubRepositoryResponse> {
    const response = await this.githubApi.get(
      `/repos/${ownerName}/${repositoryName}`,
    );

    return {
      status: response.status(),
      body: await response.json(),
    };
  }

  async getRepositoriesForUser(ownerName: string): Promise<{
    status: number;
    body: GitHubRepositoryResponse['body'][];
  }> {
    const response = await this.githubApi.get(`/users/${ownerName}/repos`);

    return {
      status: response.status(),
      body: await response.json(),
    };
  }

  async getMissingRepository(
    ownerName: string,
    repositoryName: string,
  ): Promise<GitHubApiErrorResponse> {
    const response = await this.githubApi.get(
      `/repos/${ownerName}/${repositoryName}`,
    );

    return {
      status: response.status(),
      body: await response.json(),
    };
  }

  async createRepository(
    repositoryName: string,
    description: string,
  ): Promise<GitHubRepositoryResponse> {
    const response = await this.githubApi.post('/user/repos', {
      name: repositoryName,
      description,
      private: false,
    });

    return {
      status: response.status(),
      body: await response.json(),
    };
  }

  async deleteRepository(
    ownerName: string,
    repositoryName: string,
  ): Promise<GitHubDeleteResponse> {
    const response = await this.githubApi.delete(
      `/repos/${ownerName}/${repositoryName}`,
    );

    return {
      status: response.status(),
    };
  }
}
