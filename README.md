# Sauce Demo QA Portfolio

![Playwright Tests](https://github.com/shettylekitha-collab/saucedemo-qa-portfolio/actions/workflows/playwright.yml/badge.svg)

A compact but complete QA project on the public demo shop [Sauce Demo](https://www.saucedemo.com). It shows how I approach quality from strategy to release decision: risk-based planning, acceptance criteria, manual and automated tests, defect reporting, traceability and a Go/No-Go recommendation.

My day-to-day work is under client confidentiality, so this public project is a sample of how I work.

## What this project demonstrates

| Skill | Where to see it |
|---|---|
| QA strategy with release and exit criteria agreed up front | [Test strategy](docs/test-strategy.md) |
| Risk-based test selection and automation choices | [Risk assessment and automation strategy](docs/test-strategy.md) |
| Acceptance-criteria-driven testing (Gherkin) | [Acceptance criteria](docs/acceptance-criteria.md) |
| Test design and execution | [15 manual test cases](docs/test-cases.md) |
| Defect reporting with severity, priority and evidence | [Bug reports](docs/bug-reports.md) |
| End-to-end traceability | [Traceability matrix](docs/traceability-matrix.md) |
| Release sign-off against agreed criteria | [Release report (sample)](docs/release-report.md) |
| Maintainable Playwright framework in TypeScript | [`tests/`](tests/), [`pages/`](pages/), [`fixtures/`](fixtures/) |
| CI/CD with staged test runs | [GitHub Actions workflow](.github/workflows/playwright.yml) |

## Results at a glance

| | |
|---|---|
| Requirements (derived from observed behavior) | 10, all covered by manual test cases |
| Manual test cases | 15 (8 automated) |
| Automated tests | 19 (9 regression, 3 known-bug, 5 API, 2 accessibility) |
| Defects found | 3 (2 High, 1 Medium), each with an automated reproduction |
| Sample release decision | No-Go, because two High defects are open |

## Framework design

```
Test spec  ->  Fixtures  ->  Page Objects  ->  Application
                  |
              Test data (users, products, customer)
```

| Decision | Reason |
|---|---|
| Page Object Model | UI changes are fixed in one place, tests read like the scenario |
| Custom fixtures (`loginAs`, page objects) | No repeated setup code, tests stay short |
| Test data separate from tests | Prices, users and names change without touching test logic |
| `data-test` locators | Stable against layout and text changes |
| Tags `@smoke`, `@regression`, `@known-bug`, `@api`, `@a11y` | Fast feedback on every push, full coverage nightly |
| Data-driven negative login tests | One test body, several cases, easy to extend |
| Known bugs as `test.fail()` tests | Defects stay documented in code and the suite stays green; when a bug is fixed, Playwright reports the unexpected pass and the marker is removed |
| No fixed waits | Playwright auto-waiting avoids flaky tests |

## Test suites

| Suite | Tests | Command | Purpose |
|---|---|---|---|
| Smoke (`@smoke`) | 4 | `npm run test:smoke` | Login, invalid login, add to cart, checkout |
| Regression (`@regression`) | 9 | `npm run test:regression` | Smoke plus locked-out user, empty credentials, sorting, order total |
| Known bugs (`@known-bug`) | 3 | `npm run test:known-bugs` | One test per open defect, expected to fail until fixed |
| API (`@api`) | 5 | `npm run test:api` | Status codes, structure, filtering, create, 404 |
| Accessibility (`@a11y`) | 2 | `npm run test:a11y` | axe-core scan of login and products pages (WCAG 2.0 A/AA) |
| All | 19 | `npm test` | |

The API tests run against [JSONPlaceholder](https://jsonplaceholder.typicode.com), a public practice API, because Sauce Demo has no API.

## CI

- **Every push and pull request:** smoke suite (4 tests)
- **Pushes to `main`, nightly at 05:00 UTC, manual runs:** full suite (19 tests) after smoke passes
- HTML reports are stored as downloadable artifacts

## How to run

Requirements: Node.js 18 or newer.

```bash
git clone https://github.com/shettylekitha-collab/saucedemo-qa-portfolio.git
cd saucedemo-qa-portfolio
npm install
npx playwright install chromium
npm test
```

```bash
npm run test:smoke          # 4 smoke tests
npm run test:regression     # 9 regression tests
npm run test:known-bugs     # 3 known-bug tests
npm run test:api            # 5 API tests
npm run test:a11y           # 2 accessibility tests
npx playwright test --headed
npx playwright show-report
```

## Project structure

```
.
├── docs/                 # strategy, acceptance criteria, test cases, traceability, bug and release reports
├── fixtures/             # custom Playwright fixtures (page objects, login)
├── pages/                # Page Objects
├── test-data/            # users, products, checkout data
├── tests/                # Playwright specs (ui, api/, a11y/)
├── playwright.config.ts
└── .github/workflows/playwright.yml
```

## Defects found

| ID | Title | Severity |
|---|---|---|
| BUG-01 | All products show the same image | Medium |
| BUG-02 | Sorting has no effect on the product list | High |
| BUG-03 | Last Name field overwrites First Name on checkout | High |

All three were found with `problem_user`. Details and screenshots: [docs/bug-reports.md](docs/bug-reports.md)

## Notes on scope

- Sauce Demo has no official requirements. The requirements in this project were derived from observed behavior and are documented as such.
- The release report is a worked example using a demo app, not a real release.
- Only Chromium is covered in the current setup.

## About me

I'm Lekitha Shetty, a Senior QA Engineer and Test Manager with 10 years of experience in complex, multi-team programs. I build Playwright (TypeScript) automation frameworks, define test strategy with product owners, and provide release sign-off against agreed quality criteria. ISTQB Certified (CTFL).

I'm available for remote freelance QA projects: test automation, test strategy and release quality support. Working language: English.

- LinkedIn:https://www.linkedin.com/in/lekitha-shetty-697967103/
- Email: shettylekitha@gmail.com
