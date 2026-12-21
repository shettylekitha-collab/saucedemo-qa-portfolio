# Sauce Demo QA Portfolio

![Playwright Tests](https://github.com/YOUR-USERNAME/saucedemo-qa-portfolio/actions/workflows/playwright.yml/badge.svg)

A small QA project on the public demo shop [Sauce Demo](https://www.saucedemo.com): manual test cases, bug reports, and automated end-to-end tests with Playwright and TypeScript.

## What's inside

| Deliverable | Description | Link |
|---|---|---|
| Manual test cases | 15 documented cases (login, products, cart, checkout, logout, access control) | [docs/test-cases.md](docs/test-cases.md) |
| Bug reports | 3 defects found with `problem_user`, with steps, expected/actual results and screenshots | [docs/bug-reports.md](docs/bug-reports.md) |
| Test automation | 5 Playwright tests mapped to the manual cases, using the Page Object Model | [tests/](tests/) |
| CI | GitHub Actions runs the tests on every push | [.github/workflows](.github/workflows) |

## Automated tests

| Test | Manual case | Covers |
|---|---|---|
| Login with valid credentials | TC-01 | Successful login, redirect, 6 products shown |
| Login with invalid password | TC-02 | Error message, user stays on login page |
| Sort products by price (low to high) | TC-06 | Sort order and lowest/highest price |
| Add a single product to the cart | TC-08 | Cart badge, Remove button, cart content |
| Complete checkout (happy path) | TC-11 | Full purchase flow to confirmation page |

## Tech stack

- [Playwright](https://playwright.dev) with TypeScript
- Page Object Model (`pages/`)
- GitHub Actions for CI

## Project structure

```
.
├── docs/
│   ├── test-cases.md
│   ├── bug-reports.md
│   └── screenshots/
├── pages/            # Page Objects (Login, Inventory, Cart, Checkout)
├── tests/            # Playwright specs
├── playwright.config.ts
└── .github/workflows/playwright.yml 
```

## How to run

Requirements: Node.js 18 or newer.

```bash
git clone https://github.com/shettylekitha-collab/saucedemo-qa-portfolio.git
cd saucedemo-qa-portfolio
npm install
npx playwright install chromium
npx playwright test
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
