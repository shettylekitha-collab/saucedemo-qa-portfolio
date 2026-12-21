import { test, expect } from '../fixtures';
import { users } from '../test-data/users';
import { products } from '../test-data/products';

test.describe('Cart', () => {
  test.beforeEach(async ({ loginAs }) => {
    await loginAs(users.standard);
  });

  test(
    'TC-08: add a single product to the cart',
    { tag: ['@smoke', '@regression'] },
    async ({ page, inventoryPage, cartPage }) => {
      await inventoryPage.addToCart(products.backpack.slug);

      await expect(inventoryPage.cartBadge).toHaveText('1');
      await expect(inventoryPage.removeButton(products.backpack.slug)).toBeVisible();

      await inventoryPage.openCart();
      await expect(page).toHaveURL(/cart\.html/);
      await expect(cartPage.itemNames).toHaveText([products.backpack.name]);
    }
  );
});