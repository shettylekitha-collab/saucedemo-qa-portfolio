# Sauce Demo QA Portfolio

![Playwright Tests](https://github.com/YOUR-USERNAME/saucedemo-qa-portfolio/actions/workflows/playwright.yml/badge.svg)

A small QA project on the public demo shop [Sauce Demo](https://www.saucedemo.com): manual test cases, bug reports, and automated end-to-end tests with Playwright and TypeScript.

## What's inside

| Deliverable | Description | Link |
|---|---|---|
| Manual test cases | 15 documented cases (login, products, cart, checkout, logout, access control) | [docs/test-cases.md](docs/test-cases.md) |
| Bug reports | 3 defects found with `problem_user`, with steps, expected/actual results and screenshots | [docs/bug-reports.md](docs/bug-reports.md) |
| Test automation | 12 Playwright tests (smoke, regression, known-bug) using the Page Object Model and custom fixtures| [tests/](tests/) |
| CI | GitHub Actions runs the tests on every push | [.github/workflows](.github/workflows) |

## Documentation

| Document | Content |
|---|---|
| [Test strategy](docs/test-strategy.md) | Scope, risk assessment, automation approach, release criteria |
| [Acceptance criteria](docs/acceptance-criteria.md) | User stories with Gherkin scenarios |
| [Test cases](docs/test-cases.md) | 15 manual test cases |
| [Traceability matrix](docs/traceability-matrix.md) | Requirement, test case, automated test, defect |
| [Bug reports](docs/bug-reports.md) | 3 defects with evidence |
| [Release report](docs/release-report.md) | Sample Go/No-Go recommendation |

## Automated tests

19 Playwright tests, run in CI.

| Suite | Tests | Purpose |
|---|---|---|
| Smoke (`@smoke`) | 4 | Login, invalid login, add to cart, checkout |
| Regression (`@regression`) | 9 | Smoke plus locked-out user, empty credentials, sorting, order total |
| Known bugs (`@known-bug`) | 3 | One test per open defect, marked as expected failure until fixed |
| API (`@api`) | 5 | Status codes, response structure, filtering, create, 404 |
| Accessibility (`@a11y`) | 2 | axe-core scan of login and products pages (WCAG 2.0 A/AA) |

The API tests run against [JSONPlaceholder](https://jsonplaceholder.typicode.com), a public practice API, because Sauce Demo has none.

### CI

- **Every push and pull request:** smoke suite (4 tests)
- **Pushes to `main`, nightly at 05:00 UTC, manual runs:** full suite (19 tests) after smoke passes
- HTML reports are stored as downloadable artifacts
Manual test cases automated: TC-01, 02, 03, 04, 06, 08, 11, 13 (8 of 15).

## Tech stack

## Tech stack

- [Playwright](https://playwright.dev) with TypeScript
- Page Object Model and custom fixtures
- Test data kept separate from test logic
- Tags for smoke, regression and known-bug suites
- GitHub Actions for CI
- API testing with Playwright's request context
- Accessibility testing with axe-core

## Project structure

```
.
├── docs/                 # strategy, test cases, acceptance criteria, traceability, bug and release reports
├── fixtures/             # custom Playwright fixtures (page objects, login)
├── pages/                # Page Objects
├── test-data/            # users, products, checkout data
├── tests/                # Playwright specs (ui, api/, a11y/)
├── playwright.config.ts
└── .github/workflows/playwright.yml 
```

## How to run

Requirements: Node.js 18 or newer.

```bash
npm test                    # all 12 tests
npm run test:smoke          # 4 smoke tests
npm run test:regression     # 9 regression tests
npm run test:known-bugs     # 3 known-bug tests
npx playwright test --headed
npx playwright show-report
npm run test:api            # 5 API tests
npm run test:a11y           # 2 accessibility tests
```

Useful commands:

```bash
npx playwright test --headed     # watch the browser
npx playwright show-report       # open the HTML report
```

## Bugs found

| ID | Title | Severity |
|---|---|---|
| BUG-01 | All products show the same image | Medium |
| BUG-02 | Sorting has no effect on the product list | High |
| BUG-03 | Last Name field overwrites First Name on checkout | High |

Details and screenshots: [docs/bug-reports.md](docs/bug-reports.md)

## About me

I'm Lekitha Shetty, a QA engineer focused on manual testing and Playwright automation. I'm available for freelance QA work: test case design, bug reporting, and test automation.

- LinkedIn: https://www.linkedin.com/in/lekitha-shetty-697967103/
- Email: shettylekitha@gmail.com
