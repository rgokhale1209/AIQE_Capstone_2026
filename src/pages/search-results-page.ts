import { Page } from '@playwright/test';
import { BasePage } from './base-page';

export class SearchResultsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private repositoryLinkByName(repositoryName: string) {
    return this.page
      .getByRole('link', { name: repositoryName })
      .first();
  }

  private repositoryLink(
    ownerName: string,
    repositoryName: string,
  ) {
    return this.page
      .locator(`a[href="/${ownerName}/${repositoryName}"]`)
      .first();
  }

  async isRepositoryVisible(repositoryName: string): Promise<boolean> {
    return this.isVisible(this.repositoryLinkByName(repositoryName));
  }

  async expectRepositoryVisible(
    ownerName: string,
    repositoryName: string,
  ): Promise<void> {
    await this.expectVisible(
      this.repositoryLink(ownerName, repositoryName),
    );
  }

  async openRepository(repositoryName: string): Promise<void> {
    await this.click(this.repositoryLinkByName(repositoryName));
  }

  async isNoResultsVisible(): Promise<boolean> {
    const noResultsMessage = this.page
      .getByText(/No results matched|0 results|We couldn’t find/i)
      .first();
    return this.isVisible(noResultsMessage);
  }
}
