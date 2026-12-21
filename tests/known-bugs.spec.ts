import { test, expect } from '../fixtures';
import { users } from '../test-data/users';
import { customer } from '../test-data/checkout';

// These tests describe EXPECTED behavior and run with problem_user.
// They are marked test.fail(): while the bug exists, the test fails as expected and the run stays green.
// When a bug is fixed, the test starts passing and Playwright reports it, so the marker can be removed.
test.describe('Known bugs (problem_user)', () => {
  test.beforeEach(async ({ loginAs }) => {
    await loginAs(users.problem);
  });

  test(
    'BUG-01: each product shows its own image',
    {
      tag: '@known-bug',
      annotation: { type: 'bug', description: 'BUG-01, see docs/bug-reports.md' },
    },
    async ({ inventoryPage }) => {
      test.fail(true, 'BUG-01: all products show the same image');

      await expect(inventoryPage.items).toHaveCount(6);
      const sources = await inventoryPage.getImageSources();
      expect(new Set(sources).size).toBe(sources.length);
    }
  );

  test(
    'BUG-02: sorting by price (low to high) orders the products',
    {
      tag: '@known-bug',
      annotation: { type: 'bug', description: 'BUG-02, see docs/bug-reports.md' },
    },
    async ({ inventoryPage }) => {
      test.fail(true, 'BUG-02: sorting has no effect');

      await inventoryPage.sortBy('lohi');
      const prices = await inventoryPage.getPrices();
      expect(prices).toEqual([...prices].sort((a, b) => a - b));
    }
  );

  test(
    'BUG-03: last name does not overwrite first name on checkout',
    {
      tag: '@known-bug',
      annotation: { type: 'bug', description: 'BUG-03, see docs/bug-reports.md' },
    },
    async ({ checkoutPage }) => {
      test.fail(true, 'BUG-03: last name overwrites first name');

      await checkoutPage.goto();
      await checkoutPage.firstName.fill(customer.firstName);
      await checkoutPage.lastName.fill(customer.lastName);

      await expect(checkoutPage.firstName).toHaveValue(customer.firstName);
      await expect(checkoutPage.lastName).toHaveValue(customer.lastName);
    }
  );
});