import { test, expect } from '../fixtures';
import { users } from '../test-data/users';
import { products, TAX_RATE } from '../test-data/products';
import { customer } from '../test-data/checkout';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginAs }) => {
    await loginAs(users.standard);
  });

  test(
    'TC-11: complete checkout (happy path)',
    { tag: ['@smoke', '@regression'] },
    async ({ page, inventoryPage, cartPage, checkoutPage }) => {
      await inventoryPage.addToCart(products.backpack.slug);
      await inventoryPage.openCart();
      await cartPage.checkout();

      await checkoutPage.fillInformation(customer);
      await expect(page).toHaveURL(/checkout-step-two\.html/);

      await checkoutPage.finish();

      await expect(page).toHaveURL(/checkout-complete\.html/);
      await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
      await expect(inventoryPage.cartBadge).toHaveCount(0);
    }
  );

  test(
    'TC-13: order total is calculated correctly',
    { tag: '@regression' },
    async ({ inventoryPage, cartPage, checkoutPage }) => {
      await inventoryPage.addToCart(products.backpack.slug);
      await inventoryPage.addToCart(products.bikeLight.slug);
      await inventoryPage.openCart();
      await cartPage.checkout();
      await checkoutPage.fillInformation(customer);

      const itemTotal = products.backpack.price + products.bikeLight.price;
      const tax = Math.round(itemTotal * TAX_RATE * 100) / 100;
      const total = itemTotal + tax;

      await expect(checkoutPage.itemTotal).toHaveText(`Item total: $${itemTotal.toFixed(2)}`);
      await expect(checkoutPage.tax).toHaveText(`Tax: $${tax.toFixed(2)}`);
      await expect(checkoutPage.total).toHaveText(`Total: $${total.toFixed(2)}`);
    }
  );
});