import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

// AdminPage — panel skarbnika (admin.html).
// Zawiera macierz płatności, zarządzanie uczniami, składkami i klasami.
export class AdminPage extends BasePage {
  readonly contributionChips: Locator;
  readonly paymentMatrix: Locator;
  readonly settingsButton: Locator;
  readonly editModeButton: Locator;
  readonly addContributionButton: Locator;
  readonly yearTabs: Locator;

  constructor(page: Page) {
    super(page);
    this.contributionChips    = page.locator('[data-testid="contrib-chip"]');
    this.paymentMatrix        = page.getByTestId('payment-matrix');
    this.settingsButton       = page.getByRole('button', { name: /ustawienia/i });
    this.editModeButton       = page.getByRole('button', { name: /edytuj/i });
    this.addContributionButton = page.getByRole('button', { name: /nowa składka/i });
    this.yearTabs             = page.locator('[data-testid="year-tab"]');
  }

  async goto(): Promise<void> {
    await this.navigate('admin.html');
  }

  async openSettings(): Promise<void> {
    await this.settingsButton.click();
  }

  async selectContribution(name: string): Promise<void> {
    await this.contributionChips.filter({ hasText: name }).click();
  }

  async expectMatrixVisible(): Promise<void> {
    await expect(this.paymentMatrix).toBeVisible();
  }
}
