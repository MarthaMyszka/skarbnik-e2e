import { test as setup, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

// auth.setup.ts — uruchamia się RAZ przed wszystkimi testami (projekt 'setup' w playwright.config.ts).
// Zapisuje stan sesji przeglądarki do pliku JSON — tak jak cookies/session storage.
//
// WAŻNE: Google OAuth popup nie może być zautomatyzowany bezpośrednio (blokuje boty).
// Dlatego używamy jednej z dwóch strategii:
//   A) Ręczne logowanie + zapis sesji (dla środowiska lokalnego)
//   B) Firebase Auth REST API — logowanie emailem/hasłem na testowym koncie Firebase
//
// Na ten moment setup tworzy foldery i placeholder — uzupełnimy po konfiguracji Firebase Emulator.

const authDir = path.join(process.cwd(), 'playwright/.auth');

setup('przygotuj foldery auth', async () => {
  if (!fs.existsSync(authDir)) {
    fs.mkdirSync(authDir, { recursive: true });
  }
});

// TODO: Po konfiguracji Firebase Emulator dodamy tu:
// setup('zaloguj jako admin', async ({ page }) => { ... });
// setup('zaloguj jako rodzic', async ({ page }) => { ... });
