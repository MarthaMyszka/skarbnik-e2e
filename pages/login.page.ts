import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

// LoginPage — odpowiada za stronę logowania (index.html).
// Logowanie odbywa się przez Google OAuth popup — obsługujemy to przez zapisany stan sesji.
export class LoginPage extends BasePage {
  readonly loginButton: Locator;
  readonly pendingView: Locator;
  readonly rejectedView: Locator;
  readonly registerView: Locator;

  constructor(page: Page) {
    super(page);
    this.loginButton    = page.getByRole('button', { name: 'Zaloguj się przez Google' });
    this.pendingView    = page.getByTestId('pending-view');
    this.rejectedView   = page.getByTestId('rejected-view');
    this.registerView   = page.getByTestId('register-view');
  }

  async goto(): Promise<void> {
    await this.navigate('index.html');
  }

  async expectRedirectToParentPanel(): Promise<void> {
    await expect(this.page).toHaveURL(/parent\.html/);
  }

  async expectRedirectToAdminPanel(): Promise<void> {
    await expect(this.page).toHaveURL(/admin\.html/);
  }

  async expectPendingView(): Promise<void> {
    await expect(this.pendingView).toBeVisible();
  }
}
