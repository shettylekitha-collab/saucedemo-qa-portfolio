# Traceability Matrix

Links each requirement to its user story, manual test case, automated test, and any defect found. It shows which requirements are covered, and how.

> Sauce Demo has no official requirements. REQ-01 to REQ-10 were derived from the observed behavior of the application. User stories and their acceptance criteria are in [acceptance-criteria.md](acceptance-criteria.md).

| Requirement | Description | User story | Manual test cases | Automated test | Defects |
|---|---|---|---|---|---|
| REQ-01 | A user with valid credentials can log in | US-01 | TC-01 | `tests/login.spec.ts` (TC-01) | |
| REQ-02 | Invalid, locked-out or empty credentials are rejected with a clear message | US-02 | TC-02, TC-03, TC-04 | `tests/login.spec.ts` (TC-02) | |
| REQ-03 | The product list shows all products with image, name, description and price | US-03 | TC-05 | | BUG-01 |
| REQ-04 | Products can be sorted by name and price | US-04 | TC-06, TC-07 | `tests/products.spec.ts` (TC-06) | BUG-02 |
| REQ-05 | A user can add products to and remove them from the cart | US-05 | TC-08, TC-09 | `tests/cart.spec.ts` (TC-08) | |
| REQ-06 | A user can complete a purchase | US-06 | TC-11, TC-14 | `tests/checkout.spec.ts` (TC-11) | BUG-03 |
| REQ-07 | Checkout validates required personal information | US-07 | TC-12 | | BUG-03 |
| REQ-08 | The order overview shows correct item total, tax and total | US-08 | TC-13 | | |
| REQ-09 | Protected pages cannot be opened without logging in | US-09 | TC-10 | | |
| REQ-10 | A user can log out, and the session ends | US-10 | TC-15 | | |

## Coverage summary

| Measure | Value |
|---|---|
| Requirements | 10 |
| Requirements with at least one manual test case | 10 of 10 |
| Requirements with at least one automated test | 5 of 10 |
| Manual test cases | 15 |
| Automated test cases | 5 |
| Requirements with defects found | 4 (REQ-03, REQ-04, REQ-06, REQ-07) |

## Test case to requirement (reverse view)

| Test case | Requirement | Priority |
|---|---|---|
| TC-01 | REQ-01 | High |
| TC-02 | REQ-02 | High |
| TC-03 | REQ-02 | High |
| TC-04 | REQ-02 | Medium |
| TC-05 | REQ-03 | High |
| TC-06 | REQ-04 | Medium |
| TC-07 | REQ-04 | Low |
| TC-08 | REQ-05 | High |
| TC-09 | REQ-05 | High |
| TC-10 | REQ-09 | High |
| TC-11 | REQ-06 | Critical |
| TC-12 | REQ-07 | Medium |
| TC-13 | REQ-08 | High |
| TC-14 | REQ-06 | Low |
| TC-15 | REQ-10 | Medium |

Every test case maps to a requirement, and every requirement has at least one test case.

## Defect to test case

| Defect | Found with | Violated requirement | Failing test case |
|---|---|---|---|
| BUG-01 | `problem_user` | REQ-03 | TC-05 |
| BUG-02 | `problem_user` | REQ-04 | TC-06, TC-07 |
| BUG-03 | `problem_user` | REQ-06, REQ-07 | TC-11, TC-12 |
