import { test, expect } from '../fixtures';
import { users } from '../test-data/users';

test.describe('Products', () => {
  test.beforeEach(async ({ loginAs }) => {
    await loginAs(users.standard);
  });

  test(
    'TC-06: sort products by price (low to high)',
    { tag: '@regression' },
    async ({ inventoryPage }) => {
      await inventoryPage.sortBy('lohi');

      const prices = await inventoryPage.getPrices();
      expect(prices).toEqual([...prices].sort((a, b) => a - b));
      expect(prices[0]).toBe(7.99);
      expect(prices[prices.length - 1]).toBe(49.99);
    }
  );
});