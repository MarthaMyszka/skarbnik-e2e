import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

// ParentPage — panel rodzica (parent.html).
// Rodzic widzi karty składek swojego dziecka: zielona = opłacona, czerwona = zalega.
export class ParentPage extends BasePage {
  readonly contributionCards: Locator;
  readonly paidCards: Locator;
  readonly unpaidCards: Locator;
  readonly yearTabs: Locator;
  readonly childName: Locator;

  constructor(page: Page) {
    super(page);
    this.contributionCards = page.locator('[data-testid="contribution-card"]');
    this.paidCards         = page.locator('[data-testid="contribution-card"].paid');
    this.unpaidCards       = page.locator('[data-testid="contribution-card"].unpaid');
    this.yearTabs          = page.locator('[data-testid="year-tab"]');
    this.childName         = page.getByTestId('child-name');
  }

  async goto(): Promise<void> {
    await this.navigate('parent.html');
  }

  async expectContributionCount(count: number): Promise<void> {
    await expect(this.contributionCards).toHaveCount(count);
  }

  async selectYear(year: string): Promise<void> {
    await this.yearTabs.filter({ hasText: year }).click();
  }
}
