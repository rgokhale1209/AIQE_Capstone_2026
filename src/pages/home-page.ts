import { Page } from '@playwright/test';
import { BasePage } from './base-page';

export class HomePage extends BasePage {
  private readonly searchButton;
  private readonly searchInput;

  constructor(page: Page) {
    super(page);
    this.searchButton = page.getByRole('button', {
      name: /Search or jump to/,
    });
    this.searchInput = page.getByRole('combobox', {
      name: 'Search or jump to',
    });
  }

  async open(): Promise<void> {
    await super.open('/');
  }

  async searchForRepository(repositoryName: string): Promise<void> {
    await this.click(this.searchButton);
    await this.fill(this.searchInput, repositoryName);
    await this.pressEnter(this.searchInput);
  }
}
