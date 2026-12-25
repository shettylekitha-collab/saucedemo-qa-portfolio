# Test Strategy: Sauce Demo

| | |
|---|---|
| **Application under test** | Sauce Demo web shop (https://www.saucedemo.com) |
| **Document owner** | Lekitha Shetty, QA |
| **Version** | 1.0 |
| **Status** | Approved for this sample project |

> Sauce Demo is a public practice site and has no official requirements. The requirements in this project (REQ-01 to REQ-10) were derived from the observed behavior of the application and are listed in the [traceability matrix](traceability-matrix.md).

## 1. Purpose

This document describes how the quality of the application is assessed: what is tested, how deeply, with which tools, and which criteria must be met before a release is approved. It was written before test execution began, so that the release criteria are agreed in advance and are not adjusted after the results are known.

## 2. Scope

**In scope**
- Authentication: login, error handling, locked-out accounts, logout
- Product catalog: listing and sorting
- Shopping cart: add, remove, badge count
- Checkout: personal information form, order overview, price calculation, completion
- Access control: direct access to protected pages without a session

**Out of scope**
- Performance and load testing
- Security testing beyond basic access control
- Real payment processing (the shop has none)
- Mobile native apps
- Browsers other than Chromium for the current release (see section 7)

## 3. Test levels and types

| Level / type | Approach | Where |
|---|---|---|
| System testing (UI) | Manual, scripted test cases | [test-cases.md](test-cases.md) |
| End-to-end regression | Automated with Playwright (TypeScript) | `tests/` |
| Exploratory testing | Time-boxed sessions with `problem_user` to find defects outside scripted cases | [bug-reports.md](bug-reports.md) |
| Smoke testing | Automated critical-path checks after every change (login, cart, checkout) | CI |
| API testing | Automated Playwright tests on a public practice API (JSONPlaceholder): status codes, response structure, filtering, create and error cases | `tests/api/` |
| Accessibility testing | Automated axe-core scans (WCAG 2.0 A and AA) of the login and products pages; the build fails on critical violations | `tests/a11y/` |

## 4. Risk assessment

Testing effort follows risk: the likelihood that a feature fails, multiplied by the business impact if it does. Likelihood and impact are rated 1 (low) to 3 (high); risk score = likelihood x impact.

| ID | Risk | Likelihood | Impact | Score | Mitigation | Test cases |
|---|---|---|---|---|---|---|
| R1 | Users cannot complete a purchase | 2 | 3 | 6 | Manual and automated checks of the full flow | TC-11, TC-12, TC-14 |
| R2 | Wrong order total (item total, tax) | 2 | 3 | 6 | Manual calculation check | TC-13 |
| R3 | Users cannot log in, or invalid logins are accepted | 2 | 3 | 6 | Manual and automated; positive and negative cases | TC-01, TC-02, TC-03, TC-04 |
| R4 | Protected pages reachable without login | 1 | 3 | 3 | Direct-URL check | TC-10 |
| R5 | Cart shows wrong items or count | 2 | 2 | 4 | Manual and automated | TC-08, TC-09 |
| R6 | Product sorting returns wrong order | 2 | 2 | 4 | Manual and automated | TC-06, TC-07 |
| R7 | Product display errors (wrong image, missing data) | 2 | 1 | 2 | Manual check | TC-05 |
| R8 | Session remains usable after logout | 1 | 2 | 2 | Manual check including Back button | TC-15 |

Priorities in the test cases follow these scores: score 6 is **Critical/High**, 3 to 4 is **High/Medium**, 2 is **Medium/Low**.

## 5. Automation strategy

Not every test is automated. A test is automated when it covers a high-risk flow, runs often, and has stable, deterministic results.

| Automated | Reason | Tags |
|---|---|---|
| TC-01 Login (valid) | Gate for every other flow, highest run frequency | smoke, regression |
| TC-02 Login (invalid password) | Core negative case for authentication | smoke, regression |
| TC-03 Locked-out user | Account blocking is a business rule | regression |
| TC-04 Empty credentials (2 checks) | Cheap data-driven validation checks | regression |
| TC-06 Sort by price | Data logic that is easy to check programmatically | regression |
| TC-08 Add to cart | Prerequisite for the purchase flow | smoke, regression |
| TC-11 Checkout (happy path) | Highest business risk (R1), run on every build | smoke, regression |
| TC-13 Order total | Calculation logic (R2) that is error-prone by hand | regression |

Kept manual for now: TC-05, TC-07, TC-09, TC-10, TC-12, TC-14 and TC-15. They have low risk, low run frequency, or need visual judgment.

**Known-bug tests:** each defect found with `problem_user` has an automated test that describes the expected behavior and is marked as an expected failure (`test.fail()`). While the bug exists, the test fails as expected and the run stays green. When the bug is fixed, the test starts passing and Playwright reports it, which tells the team to remove the marker and retest.

**Test suites**

**Test suites**

| Suite | Command | Tests |
|---|---|---|
| Smoke | `npm run test:smoke` | 4 |
| Regression | `npm run test:regression` | 9 (includes smoke) |
| Known bugs | `npm run test:known-bugs` | 3 |
| API | `npm run test:api` | 5 |
| Accessibility | `npm run test:a11y` | 2 |
| All | `npm test` | 19 |

**API tests:** Sauce Demo has no public API, so the API tests run against JSONPlaceholder, a public practice API. They show the approach (status codes, structure, filters, creation, error handling) and are not part of the Sauce Demo requirements.

**CI stages:** every push and pull request runs the smoke suite for fast feedback. On pushes to `main`, a nightly schedule (05:00 UTC) and manual runs, the full suite (19 tests) runs after smoke passes. HTML reports are stored as downloadable artifacts for 14 days.

**Principles:** independent tests that can run in any order, Page Object Model, custom fixtures for page objects and login, test data kept apart from test logic, locators based on `data-test` attributes, no fixed waits (Playwright auto-waiting), and one clear assertion goal per test.

## 6. Test environment and data

| Item | Value |
|---|---|
| URL | https://www.saucedemo.com |
| Browser | Chromium (latest, via Playwright) |
| OS | Windows 11 (local), Ubuntu (CI) |
| Users | `standard_user`, `locked_out_user`, `problem_user` (password `secret_sauce`) |
| Data reset | The application keeps state in the browser session only; each test starts from a fresh session |

## 7. Entry and exit criteria

**Entry criteria (testing can start)**
- The application is reachable and the login page loads
- Test users and test data are available
- Test cases have been written and reviewed

**Release (exit) criteria**
1. 100% of Critical and High priority test cases are executed
2. All Critical and High priority test cases pass
3. No open defects with severity Critical or High
4. The automated smoke suite passes in CI
5. All open Medium and Low defects are documented, with the risk accepted by the product owner

If any criterion is not met, the QA recommendation is **No-Go** until the product owner decides otherwise and records the risk acceptance.

## 8. Defect management

| Severity | Definition | Example |
|---|---|---|
| Critical | Core function unusable, no workaround, or data loss | Checkout cannot be completed for any user |
| High | Major function broken or badly wrong, workaround difficult | Sorting does not work, wrong totals |
| Medium | Function works with limits, or clear usability issue | Wrong images shown |
| Low | Cosmetic issue | Text alignment |

| Priority | Meaning |
|---|---|
| High | Fix before release |
| Medium | Fix in the next release |
| Low | Fix when capacity allows |

Each defect report contains: ID, title, severity, priority, preconditions, steps to reproduce, expected and actual result, evidence (screenshot), and the related test case. See [bug-reports.md](bug-reports.md).

## 9. Reporting and sign-off

- Test progress and results are tracked in [test-cases.md](test-cases.md).
- Requirements, tests and defects are linked in the [traceability matrix](traceability-matrix.md).
- At the end of each test cycle, a [release report](release-report.md) states the Go/No-Go recommendation against the criteria in section 7.

## 10. Tools

| Purpose | Tool |
|---|---|
| Test automation | Playwright with TypeScript |
| CI | GitHub Actions |
| Test cases and defects | Markdown files in this repository |
| Version control | Git and GitHub |

> In a project team, test cases and defects would normally live in a tool such as Azure DevOps or JIRA. Markdown is used here so that everything is visible in one public repository.
