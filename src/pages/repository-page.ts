import { Page } from '@playwright/test';
import { BasePage } from './base-page';

export class RepositoryPage extends BasePage {
  private readonly repositoryHeading;
  private readonly ownerLink;

  constructor(page: Page) {
    super(page);
    const breadcrumbs = page.getByRole('navigation', {
      name: 'Breadcrumbs',
    });
    this.ownerLink = breadcrumbs.getByRole('link').first();
    this.repositoryHeading = breadcrumbs.getByRole('link').nth(1);
  }

  async openRepository(
    ownerName: string,
    repositoryName: string,
  ): Promise<void> {
    await super.open(`/${ownerName}/${repositoryName}`);
  }

  async getRepositoryName(): Promise<string> {
    return this.getText(this.repositoryHeading);
  }

  async getOwnerName(): Promise<string> {
    return this.getText(this.ownerLink);
  }

  async isRepositoryPageVisible(): Promise<boolean> {
    return this.isVisible(this.repositoryHeading);
  }
}
