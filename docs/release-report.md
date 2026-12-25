# QA Release Report and Go/No-Go Recommendation

> **Sample report.** This is a worked example using the public demo shop Sauce Demo. It shows how test results are assessed against the release criteria in [test-strategy.md](test-strategy.md). It is not a real release.

| | |
|---|---|
| **Application** | Sauce Demo (https://www.saucedemo.com) |
| **Scope** | Login, products, cart, checkout, logout (10 requirements) |
| **Test period** | _13-12-2026_ |
| **Tester** | Lekitha Shetty |
| **Environment** | Chromium (latest), Windows 11 and GitHub Actions (Ubuntu) |

## 1. Recommendation

# NO-GO

The release criteria are not met. Two open defects have severity **High**, and release criterion 3 requires that no Critical or High defects remain open. The defects affect the sorting function and the checkout form, which is on the main purchase path.

## 2. Release criteria check

| # | Criterion | Result | Status |
|---|---|---|---|
| 1 | 100% of Critical and High priority test cases executed | 15 of 15 executed |
| 2 | All Critical and High priority test cases pass |15 of 15 passed |
| 3 | No open Critical or High severity defects | 2 open High defects (BUG-02, BUG-03) | **Not met** |
| 4 | Automated smoke suite passes in CI | 4 of 4 smoke tests passed | Met |
| 5 | Open Medium and Low defects documented, risk accepted | BUG-01 documented, risk acceptance pending | Pending |

> Fill in the _italic_ cells from the Status fields in [test-cases.md](test-cases.md). All test cases are executed with `standard_user`; defects found with `problem_user` are in [bug-reports.md](bug-reports.md).

## 3. Test execution summary

| Measure | Result |
|---|---|
| Manual test cases planned | 15 |
| Executed | _15_ |
| Passed | _15_ |
| Failed | _0_ |
| Blocked / not run | _0_ |
| Automated tests (Playwright) | 19 run: 9 regression, 5 API and 2 accessibility tests passed; 3 known-bug tests failed as expected |
| Requirements covered by at least one test | 10 of 10 |

Details per requirement: [traceability-matrix.md](traceability-matrix.md).

## 4. Open defects

| ID | Title | Severity | Priority | Requirement | Impact on release |
|---|---|---|---|---|---|
| BUG-02 | Sorting has no effect on the product list | High | High | REQ-04 | Blocks release (criterion 3) |
| BUG-03 | Last Name field overwrites First Name on checkout | High | High | REQ-06, REQ-07 | Blocks release (criterion 3); users cannot complete an order |
| BUG-01 | All products show the same image | Medium | Medium | REQ-03 | Does not block; needs risk acceptance |

## 5. Risks and notes

- **Purchase flow (risk R1):** BUG-03 affects the highest-risk flow. Until it is fixed, affected users cannot complete an order.
- **Coverage limits:** only Chromium was tested. Other browsers, mobile devices, performance and security testing are out of scope (see the strategy).
- - **Automation:** the regression suite (9 tests) covers the highest-risk flows with `standard_user` and passes. Three known-bug tests, one per open defect, still fail as expected, which confirms that BUG-01, BUG-02 and BUG-03 are reproducible in the current build.

## 6. Conditions to change the decision to Go

1. BUG-02 and BUG-03 are fixed and verified.
2. The test cases that expose these defects are re-run with `problem_user` and pass:
   TC-06 and TC-07 (BUG-02), TC-11 and TC-12 (BUG-03).
3. The automated suite is green in CI after the fix.
4. The product owner accepts the risk for BUG-01 in writing.

## 7. Sign-off

| Role | Name | Decision | Date |
|---|---|---|---|
| QA | Lekitha Shetty | No-Go | _DD-MM-YYYY_ |
| Product owner | _(sample)_ | _pending_ | |
