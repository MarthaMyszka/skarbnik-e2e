# Skarbnik E2E — kontekst projektu dla Claude Code

## Czym jest ten projekt

Framework testów E2E dla aplikacji **Składki Klasowe** (repo: MarthaMyszka/skladki-klasowe).
Testowana aplikacja: panel rodzica (`parent.html`) i panel skarbnika (`admin.html`).

Projekt jest jednocześnie projektem nauki dla Marthy:
- TypeScript
- Playwright (bez Cucumber — świadoma decyzja, porównanie z Cucumber używanym w pracy)
- Page Object Model
- CI/CD z GitHub Actions
- AI-wspomagane tworzenie testów

---

## Stack

- **Playwright** + TypeScript
- **dotenv** — zmienne środowiskowe per środowisko (.env.local, .env.ci)
- **GitHub Actions** — CI/CD

---

## Struktura projektu

```
SkarbnikE2E/
├── pages/                    # Page Object Model
│   ├── base.page.ts          # klasa bazowa — dziedziczą wszystkie strony
│   ├── login.page.ts         # index.html — strona logowania
│   ├── parent.page.ts        # parent.html — panel rodzica
│   └── admin.page.ts         # admin.html — panel skarbnika
├── fixtures/
│   └── base.fixture.ts       # odpowiednik [TestInitialize] z Selenium/C#
├── data/
│   ├── test-users.ts         # dane testowe użytkowników (odpowiednik XML z Selenium)
│   └── test-contributions.ts # dane testowe składek
├── tests/
│   ├── setup/
│   │   └── auth.setup.ts     # uruchamia się RAZ przed testami — zapisuje sesje
│   └── e2e/
│       └── login/
│           └── login.spec.ts # pierwszy plik testowy (smoke testy)
├── playwright/.auth/         # zapisane stany sesji (w .gitignore)
├── .env.local                # środowisko lokalne (w .gitignore)
├── .env.ci                   # środowisko CI (w .gitignore)
├── playwright.config.ts
└── tsconfig.json
```

---

## Konwencje

- Każda strona = jeden plik `*.page.ts` w `pages/`
- Dane testowe = TypeScript objects w `data/` (NIE JSON, NIE XML)
- Fixtures w `fixtures/` — nigdy setup w samym teście
- Tagi testów: `@smoke` (szybkie), `@regression` (pełne), `@admin`, `@parent`
- Selektory — priorytet: `getByRole` > `getByLabel` > `getByTestId` > CSS (ostateczność)
- NIGDY `waitForTimeout()` — używaj auto-waiting Playwright

---

## Uruchamianie testów

```bash
npm test                 # wszystkie testy (headless)
npm run test:headed      # z widoczną przeglądarką
npm run test:ui          # tryb UI (wizualny debugger)
npm run test:smoke       # tylko testy @smoke
npm run test:debug       # krok po kroku z debuggerem
npm run report           # otwórz ostatni raport HTML
```

---

## Środowiska

| Plik | Kiedy używany | URL |
|---|---|---|
| `.env.local` | lokalnie | GitHub Pages lub localhost |
| `.env.ci` | GitHub Actions | GitHub Pages |

---

## TODO — następne kroki

- [ ] Konfiguracja Firebase Emulator dla testowych danych
- [ ] auth.setup.ts — logowanie przez Firebase Auth REST API
- [ ] Testy rejestracji nowego rodzica (pełne E2E)
- [ ] Testy panelu admina (dodanie składki, ucznia, klasy)
- [ ] GitHub Actions pipeline (.github/workflows/e2e.yml)
- [ ] data-testid atrybuty w aplikacji głównej (potrzebne do selektorów)

---

## Uwagi dla Claude

- Martha zna POM, ale potrzebuje wyjaśnień przy decyzjach o enumerach/modelach/helperach
- Tłumacz analogie do Selenium/C# przy nowych konceptach Playwright
- Krótkie akapity, listy — nie długie bloki tekstu
- Aplikacja używa Google OAuth — nie można zautomatyzować popup bezpośrednio
- `data-testid` atrybuty w aplikacji głównej są PLACEHOLDER — trzeba je dodać do HTML
