import { test as base, Page, BrowserContext } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ParentPage } from '../pages/parent.page';
import { AdminPage } from '../pages/admin.page';

// Fixtures — odpowiednik [TestInitialize] + [TestCleanup] z Selenium/C# w jednym miejscu.
//
// Jak to działa:
//   1. Fixture tworzy obiekt (np. adminPage)
//   2. Wykonuje setup (np. ładuje zapisaną sesję admina)
//   3. Przekazuje obiekt do testu przez `use()`
//   4. Po teście robi cleanup (jeśli potrzeba)
//
// W teście używasz fixture jak parametr funkcji:
//   test('przykład', async ({ adminPage }) => { ... })

type AppFixtures = {
  loginPage: LoginPage;
  parentPage: ParentPage;
  adminPage: AdminPage;
  adminContext: BrowserContext;
  parentContext: BrowserContext;
};

export const test = base.extend<AppFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },

  // adminPage — strona z załadowaną sesją admina (Martha).
  // Sesja pochodzi z pliku playwright/.auth/admin.json — tworzony przez auth.setup.ts
  adminPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: 'playwright/.auth/admin.json',
    });
    const page = await context.newPage();
    const adminPage = new AdminPage(page);
    await adminPage.goto();
    await use(adminPage);
    await context.close();
  },

  // parentPage — strona z załadowaną sesją zatwierdzonego rodzica
  parentPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: 'playwright/.auth/parent.json',
    });
    const page = await context.newPage();
    const parentPage = new ParentPage(page);
    await parentPage.goto();
    await use(parentPage);
    await context.close();
  },

  adminContext: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: 'playwright/.auth/admin.json',
    });
    await use(context);
    await context.close();
  },

  parentContext: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: 'playwright/.auth/parent.json',
    });
    await use(context);
    await context.close();
  },
});

export { expect } from '@playwright/test';
