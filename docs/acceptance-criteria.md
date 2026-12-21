# User Stories and Acceptance Criteria (Gherkin)

Acceptance criteria were written before the test cases and are the basis for them. Each scenario is tagged with the requirement and the test case it supports (see [traceability-matrix.md](traceability-matrix.md)).

> Derived from observed behavior of https://www.saucedemo.com. Sauce Demo has no official requirements.

## Authentication

### US-01: Log in
*As a registered shopper, I want to log in with my credentials so that I can shop.*

```gherkin
@REQ-01 @TC-01 @smoke
Scenario: Successful login
  Given I am on the login page
  When I log in as "standard_user" with password "secret_sauce"
  Then I am taken to the products page
  And I see 6 products
```

### US-02: Understand why a login failed
*As a shopper, I want a clear error when I cannot log in so that I know what to correct.*

```gherkin
@REQ-02 @TC-02 @smoke
Scenario: Wrong password
  Given I am on the login page
  When I log in as "standard_user" with password "wrong_password"
  Then I stay on the login page
  And I see the error "Username and password do not match any user in this service"

@REQ-02 @TC-03
Scenario: Locked-out user
  Given I am on the login page
  When I log in as "locked_out_user" with password "secret_sauce"
  Then I see the error "Sorry, this user has been locked out."

@REQ-02 @TC-04
Scenario Outline: Missing credentials
  Given I am on the login page
  When I log in with username "<username>" and password "<password>"
  Then I see the error "<message>"

  Examples:
    | username      | password | message                |
    |               |          | Username is required   |
    | standard_user |          | Password is required   |
```

### US-09: Protected pages require a login
*As the shop owner, I want protected pages to be closed to anonymous visitors so that only logged-in users can shop.*

```gherkin
@REQ-09 @TC-10
Scenario: Open the products page without logging in
  Given I am not logged in
  When I open "/inventory.html" directly
  Then I am taken to the login page
  And I see the error "You can only access '/inventory.html' when you are logged in."
```

### US-10: Log out
*As a shopper, I want to log out so that nobody else can use my session.*

```gherkin
@REQ-10 @TC-15
Scenario: Logout ends the session
  Given I am logged in as "standard_user"
  When I log out
  Then I am on the login page with empty fields
  And going back in the browser does not show the products page
```

## Products

### US-03: Browse products
*As a shopper, I want to see all products with their details so that I can choose.*

```gherkin
@REQ-03 @TC-05
Scenario: Product list content
  Given I am logged in as "standard_user"
  When I open the products page
  Then I see 6 products
  And each product shows an image, a name, a description, a price and an "Add to cart" button
```

### US-04: Sort products
*As a shopper, I want to sort products so that I can find the cheapest or a specific item faster.*

```gherkin
@REQ-04 @TC-06 @regression
Scenario: Sort by price, low to high
  Given I am logged in as "standard_user"
  When I sort the products by "Price (low to high)"
  Then the products are in ascending price order
  And the first product costs 7.99 and the last product costs 49.99

@REQ-04 @TC-07
Scenario: Sort by name, Z to A
  Given I am logged in as "standard_user"
  When I sort the products by "Name (Z to A)"
  Then the products are in reverse alphabetical order
```

## Cart

### US-05: Manage the cart
*As a shopper, I want to add and remove products so that my cart contains what I want to buy.*

```gherkin
@REQ-05 @TC-08 @smoke
Scenario: Add a product to the cart
  Given I am logged in as "standard_user" and my cart is empty
  When I add "Sauce Labs Backpack" to the cart
  Then the cart badge shows 1
  And the button for that product changes to "Remove"
  And the cart page lists "Sauce Labs Backpack" at 29.99

@REQ-05 @TC-09
Scenario: Remove a product from the cart
  Given "Sauce Labs Backpack" is in my cart
  When I remove it on the cart page
  Then the cart is empty
  And the cart badge is no longer shown
```

## Checkout

### US-06: Complete a purchase
*As a shopper, I want to check out so that I can order my items.*

```gherkin
@REQ-06 @TC-11 @smoke
Scenario: Successful checkout
  Given I am logged in as "standard_user" with "Sauce Labs Backpack" in my cart
  When I check out with first name "John", last name "Doe" and postal code "85049"
  And I confirm the order
  Then I see "Thank you for your order!"
  And my cart is empty

@REQ-06 @TC-14
Scenario: Cancel checkout
  Given I am on the checkout information page with one item in my cart
  When I cancel
  Then I am back on the cart page
  And the item is still in my cart
```

### US-07: Required checkout information
*As the shop owner, I want to collect complete delivery details so that orders can be processed.*

```gherkin
@REQ-07 @TC-12
Scenario: Missing first name
  Given I am on the checkout information page
  When I enter last name "Doe" and postal code "85049" but no first name
  And I continue
  Then I stay on the same page
  And I see the error "First Name is required"
```

### US-08: Correct order total
*As a shopper, I want an accurate price summary so that I know what I will pay.*

```gherkin
@REQ-08 @TC-13
Scenario: Item total, tax and total
  Given my cart contains "Sauce Labs Backpack" (29.99) and "Sauce Labs Bike Light" (9.99)
  When I reach the order overview
  Then the item total is 39.98
  And the tax is 3.20
  And the total is 43.18
```
