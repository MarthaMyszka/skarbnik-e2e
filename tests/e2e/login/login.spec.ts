import { test, expect } from '../../../fixtures/base.fixture';

// Pierwszy plik testowy — smoke testy strony logowania.
// Smoke test = szybki check "czy cokolwiek działa" (jak odpalenie silnika przed jazdą).
//
// Te testy NIE wymagają zalogowania — sprawdzają tylko co widzi niezalogowany użytkownik.

test.describe('Strona logowania', () => {
  test('powinna wyświetlić przycisk logowania Google @smoke', async ({ loginPage }) => {
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('powinna mieć poprawny tytuł strony @smoke', async ({ loginPage }) => {
    await expect(loginPage.page).toHaveTitle(/składki/i);
  });
});
