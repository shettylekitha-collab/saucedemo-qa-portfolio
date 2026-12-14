# Bug Reports: Sauce Demo (`problem_user`)

**Application:** https://www.saucedemo.com
**Environment:** Chrome (latest), Windows 11
**Tester:** Lekitha Shetty
**Test data:** user `problem_user`, password `secret_sauce`

| ID | Title | Severity | Priority | Status |
|---|---|---|---|---|
| BUG-01 | All products show the same image | Medium | Medium | Open |
| BUG-02 | Sorting has no effect on the product list | High | High | Open |
| BUG-03 | Last Name field overwrites First Name on checkout | High | High | Open |

---

## BUG-01: All products show the same image

- **Severity:** Medium
- **Priority:** Medium
- **Related test case:** TC-05
- **Preconditions:** User is logged in as `problem_user`
- **Steps to reproduce:**
  1. Go to https://www.saucedemo.com.
  2. Log in with `problem_user` / `secret_sauce`.
  3. Look at the product images on the inventory page.
- **Expected result:** Each product shows its own image (backpack, bike light, T-shirt, and so on).
- **Actual result:** All products show the same image.
- **Evidence:** `screenshots/bug-01.png`
- **Notes:** With `standard_user` the images are correct, so this is specific to this account.

---

## BUG-02: Sorting has no effect on the product list

- **Severity:** High
- **Priority:** High
- **Related test case:** TC-06, TC-07
- **Preconditions:** User is logged in as `problem_user`, on the inventory page
- **Steps to reproduce:**
  1. Open the sort dropdown (top right).
  2. Select **Price (low to high)**.
  3. Compare the order of the products with the order before sorting.
- **Expected result:** Products are sorted by ascending price, starting with Sauce Labs Onesie ($7.99).
- **Actual result:** Products are not displayed in ascending order of price; the prices are sorted incorrectly._
- **Evidence:** `screenshots/bug-02.png`
- **Notes:** Same selection with `standard_user` works correctly (this is what automated test TC-06 checks).

---

## BUG-03: Last Name field overwrites First Name on checkout

- **Severity:** High
- **Priority:** High
- **Related test case:** TC-11, TC-12
- **Preconditions:** User is logged in as `problem_user`, one item in the cart, on checkout step one
- **Steps to reproduce:**
  1. Enter `John` in First Name.
  2. Enter `Doe` in Last Name.
  3. Enter `85049` in Postal Code.
  4. Observe the fields, then click **Continue**.
- **Expected result:** Each field keeps its own value and the user continues to the overview page.
- **Actual result:** The input fields are not retaining their individual values. When the user enters a First Name and then attempts to enter a Last Name, the focus is redirected to the First Name field, and the previously entered First Name value disappears.
- **Evidence:** `screenshots/bug-03.png`
- **Impact:** The user cannot complete an order, which blocks the main purchase flow.
