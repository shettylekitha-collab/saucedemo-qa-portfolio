# Manual Test Cases: Sauce Demo

**Application under test:** https://www.saucedemo.com
**Test type:** Functional, manual (UI)
**Browser:** Chrome (latest) on Windows 11
**Tester:** Lekitha Shetty
**Test date:** _13-12-2026_

## Test data

| User | Password | Purpose |
|---|---|---|
| `standard_user` | `secret_sauce` | Normal user, happy paths |
| `locked_out_user` | `secret_sauce` | Blocked account |
| `problem_user` | `secret_sauce` | Used for bug reports (see `bug-reports.md`) |

## Summary

| ID | Area | Title | Priority | Automated |
|---|---|---|---|---|
| TC-01 | Login | Login with valid credentials | High | Yes |
| TC-02 | Login | Login with invalid password | High | Yes |
| TC-03 | Login | Login with locked-out user | High | Yes |
| TC-04 | Login | Login with empty username and password | Medium | Yes |
| TC-05 | Products | Product list displays all items correctly | High | No |
| TC-06 | Products | Sort products by price (low to high) | Medium | Yes |
| TC-07 | Products | Sort products by name (Z to A) | Low | No |
| TC-08 | Cart | Add a single product to the cart | High | Yes |
| TC-09 | Cart | Remove a product from the cart | High | No |
| TC-10 | Security | Direct access to inventory page without login | High | No |
| TC-11 | Checkout | Complete checkout (happy path) | Critical | Yes |
| TC-12 | Checkout | Checkout with missing first name | Medium | No |
| TC-13 | Checkout | Order total (item total, tax, total) is calculated correctly | High | Yes |
| TC-14 | Checkout | Cancel checkout returns user to the cart | Low | No |
| TC-15 | Logout | Logout returns user to login page | Medium | No |

Status values: **Pass**, **Fail**, **Blocked**, **Not run**. Fill in the *Actual result* and *Status* fields after you execute each test yourself.

---

## Login

### TC-01: Login with valid credentials
- **Priority:** High
- **Preconditions:** User is on https://www.saucedemo.com
- **Steps:**
  1. Enter `standard_user` in the Username field.
  2. Enter `secret_sauce` in the Password field.
  3. Click **Login**.
- **Expected result:** User is redirected to `/inventory.html`. The "Products" heading and 6 products are visible.
- **Actual result:** User is redirected to `/inventory.html`. The "Products" heading and 6 products are visible.
- **Status:**Pass**

### TC-02: Login with invalid password
- **Priority:** High
- **Preconditions:** User is on the login page
- **Steps:**
  1. Enter `standard_user` in the Username field.
  2. Enter `wrong_password` in the Password field.
  3. Click **Login**.
- **Expected result:** User stays on the login page. Error message is shown: *"Epic sadface: Username and password do not match any user in this service"*.
- **Actual result:** User stays on the login page. Error message is shown: *"Epic sadface: Username and password do not match any user in this service"*.
- **Status:**Pass**

### TC-03: Login with locked-out user
- **Priority:** High
- **Preconditions:** User is on the login page
- **Steps:**
  1. Enter `locked_out_user` in the Username field.
  2. Enter `secret_sauce` in the Password field.
  3. Click **Login**.
- **Expected result:** Login is refused. Error message is shown: *"Epic sadface: Sorry, this user has been locked out."*
- **Actual result:** Login is refused. Error message is shown: *"Epic sadface: Sorry, this user has been locked out."*
- **Status:**Pass**

### TC-04: Login with empty username and password
- **Priority:** Medium
- **Preconditions:** User is on the login page
- **Steps:**
  1. Leave both fields empty.
  2. Click **Login**.
  3. Enter only a username (`standard_user`), leave the password empty, and click **Login**.
- **Expected result:** Step 2 shows *"Epic sadface: Username is required"*. Step 3 shows *"Epic sadface: Password is required"*.
- **Actual result:** Epic sadface: Password is required"*.
- **Status:**Pass**

---

## Products

### TC-05: Product list displays all items correctly
- **Priority:** High
- **Preconditions:** Logged in as `standard_user`
- **Steps:**
  1. Open the inventory page.
  2. Check each product card.
- **Expected result:** 6 products are shown. Each has an image, name, description, price, and an **Add to cart** button.
- **Actual result:** 6 products are shown. Each has an image, name, description, price, and an **Add to cart** button.
- **Status:**Pass**

### TC-06: Sort products by price (low to high)
- **Priority:** Medium
- **Preconditions:** Logged in as `standard_user`, on the inventory page
- **Steps:**
  1. Open the sort dropdown (top right).
  2. Select **Price (low to high)**.
- **Expected result:** Products are ordered by ascending price. The first item is Sauce Labs Onesie ($7.99) and the last is Sauce Labs Fleece Jacket ($49.99).
- **Actual result:** Products are ordered by ascending price. The first item is Sauce Labs Onesie ($7.99) and the last is Sauce Labs Fleece Jacket ($49.99).
- **Status:**Pass**

### TC-07: Sort products by name (Z to A)
- **Priority:** Low
- **Preconditions:** Logged in as `standard_user`, on the inventory page
- **Steps:**
  1. Open the sort dropdown.
  2. Select **Name (Z to A)**.
- **Expected result:** Products are in reverse alphabetical order. The first item is "Test.allTheThings() T-Shirt (Red)" and the last is "Sauce Labs Backpack".
- **Actual result:** Products are in reverse alphabetical order. The first item is "Test.allTheThings() T-Shirt (Red)" and the last is "Sauce Labs Backpack".
- **Status:**Pass**

---

## Cart

### TC-08: Add a single product to the cart
- **Priority:** High
- **Preconditions:** Logged in as `standard_user`, cart is empty
- **Steps:**
  1. Click **Add to cart** on "Sauce Labs Backpack".
  2. Observe the cart icon and the button.
  3. Click the cart icon.
- **Expected result:** The cart badge shows **1**. The button changes to **Remove**. The cart page lists "Sauce Labs Backpack" at $29.99 with quantity 1.
- **Actual result:** The cart badge shows **1**. The button changes to **Remove**. The cart page lists "Sauce Labs Backpack" at $29.99 with quantity 1.
- **Status:**Pass**

### TC-09: Remove a product from the cart
- **Priority:** High
- **Preconditions:** Logged in as `standard_user`, "Sauce Labs Backpack" is in the cart
- **Steps:**
  1. Open the cart page.
  2. Click **Remove** next to "Sauce Labs Backpack".
- **Expected result:** The item disappears from the cart. The cart badge is no longer displayed.
- **Actual result:** The item disappears from the cart. The cart badge is no longer displayed.
- **Status:**Pass**

---

## Security

### TC-10: Direct access to inventory page without login
- **Priority:** High
- **Preconditions:** User is not logged in (new browser session or after logout)
- **Steps:**
  1. Open https://www.saucedemo.com/inventory.html directly in the address bar.
- **Expected result:** User is redirected to the login page. Error message is shown: *"Epic sadface: You can only access '/inventory.html' when you are logged in."*
- **Actual result:** User is redirected to the login page. Error message is shown: *"Epic sadface: You can only access '/inventory.html' when you are logged in."*
- **Status:**Pass**

---

## Checkout

### TC-11: Complete checkout (happy path)
- **Priority:** Critical
- **Preconditions:** Logged in as `standard_user`, cart is empty
- **Steps:**
  1. Add "Sauce Labs Backpack" to the cart.
  2. Open the cart and click **Checkout**.
  3. Enter First Name `John`, Last Name `Doe`, Postal Code `85049`.
  4. Click **Continue**.
  5. Review the overview page and click **Finish**.
- **Expected result:** The confirmation page shows *"Thank you for your order!"*. The cart badge is cleared.
- **Actual result:** The confirmation page shows *"Thank you for your order!"*. The cart badge is cleared.
- **Status:**Pass**

### TC-12: Checkout with missing first name
- **Priority:** Medium
- **Preconditions:** Logged in as `standard_user`, one item in the cart, on checkout step one
- **Steps:**
  1. Leave First Name empty.
  2. Enter Last Name `Doe` and Postal Code `85049`.
  3. Click **Continue**.
- **Expected result:** User stays on step one. Error message is shown: *"Error: First Name is required"*.
- **Actual result:** "Error: First Name is required"*.
- **Status:**Pass**

### TC-13: Order total is calculated correctly
- **Priority:** High
- **Preconditions:** Logged in as `standard_user`, cart is empty
- **Steps:**
  1. Add "Sauce Labs Backpack" ($29.99) and "Sauce Labs Bike Light" ($9.99) to the cart.
  2. Go through checkout and enter valid personal details.
  3. On the overview page, check the price summary.
- **Expected result:** Item total = **$39.98**, Tax = **$3.20** (8%), Total = **$43.18**.
- **Actual result:** tem total = **$39.98**, Tax = **$3.20** (8%), Total = **$43.18**.
- **Status:**Pass**

### TC-14: Cancel checkout returns user to the cart
- **Priority:** Low
- **Preconditions:** Logged in as `standard_user`, one item in the cart, on checkout step one
- **Steps:**
  1. Click **Cancel**.
- **Expected result:** User is returned to the cart page and the item is still in the cart.
- **Actual result:** User is returned to the cart page and the item is still in the cart.
- **Status:**Pass**

---

## Logout

### TC-15: Logout returns user to login page
- **Priority:** Medium
- **Preconditions:** Logged in as `standard_user`
- **Steps:**
  1. Click the burger menu (top left).
  2. Click **Logout**.
  3. Click the browser Back button.
- **Expected result:** After step 2, the login page is shown with empty fields. After step 3, the user is not able to view the inventory page without logging in again.
- **Actual result:**The user is able to logout and return to the login page
- **Status:**Pass**
