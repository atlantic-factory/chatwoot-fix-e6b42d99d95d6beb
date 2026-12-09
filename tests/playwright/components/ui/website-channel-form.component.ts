import { Page } from '@playwright/test';

export class WebsiteChannelForm {
  constructor(private page: Page) {}

  getWebsiteNameInput() {
    return this.page.getByRole('textbox', { name: 'Website Name' });
  }

  getWebsiteDomainInput() {
    return this.page.getByRole('textbox', { name: 'Website Domain' });
  }

  getSubmitButton() {
    return this.page.getByRole('button', { name: 'Create inbox' });
  }

  async fillWebsiteName(name: string) {
    await this.getWebsiteNameInput().fill(name);
  }

  async fillWebsiteDomain(domain: string) {
    await this.getWebsiteDomainInput().fill(domain);
  }

  async scrollWithMouseWheel(deltaY: number) {
    await this.getWebsiteNameInput().hover();
    await this.page.mouse.wheel(0, deltaY);
  }

  async submitForm() {
    await this.getSubmitButton().click();
  }
}
