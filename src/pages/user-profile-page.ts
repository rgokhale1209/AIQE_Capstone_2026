import { Page } from '@playwright/test';
import { BasePage } from './base-page';

export class UserProfilePage extends BasePage {
  private readonly profileName;
  private readonly username;

  constructor(page: Page) {
    super(page);
    this.profileName = page.locator('h1.vcard-names').first();
    this.username = page.locator('span.p-nickname').first();
  }

  async openProfile(username: string): Promise<void> {
    await super.open(`/${username}`);
  }

  async getProfileName(): Promise<string> {
    return this.getText(this.profileName);
  }

  async getUsername(): Promise<string> {
    return this.getText(this.username);
  }

  async isProfileVisible(): Promise<boolean> {
    return this.isVisible(this.username);
  }
}
