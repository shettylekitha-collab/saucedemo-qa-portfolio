import { test, expect } from '../fixtures';
import { users } from '../test-data/users';

test.describe('Login', () => {
  test(
    'TC-01: login with valid credentials',
    { tag: ['@smoke', '@regression'] },
    async ({ loginAs, page, inventoryPage }) => {
      await loginAs(users.standard);

      await expect(page).toHaveURL(/inventory\.html/);
      await expect(inventoryPage.title).toHaveText('Products');
      await expect(inventoryPage.items).toHaveCount(6);
    }
  );

  const negativeCases = [
    {
      id: 'TC-02',
      title: 'invalid password shows error',
      username: users.standard.username,
      password: 'wrong_password',
      error: 'Username and password do not match any user in this service',
      smoke: true,
    },
    {
      id: 'TC-03',
      title: 'locked-out user is refused',
      username: users.lockedOut.username,
      password: users.lockedOut.password,
      error: 'Sorry, this user has been locked out.',
      smoke: false,
    },
    {
      id: 'TC-04',
      title: 'empty credentials show username error',
      username: '',
      password: '',
      error: 'Username is required',
      smoke: false,
    },
    {
      id: 'TC-04',
      title: 'missing password shows password error',
      username: users.standard.username,
      password: '',
      error: 'Password is required',
      smoke: false,
    },
  ];

  for (const c of negativeCases) {
    test(
      `${c.id}: ${c.title}`,
      { tag: c.smoke ? ['@smoke', '@regression'] : ['@regression'] },
      async ({ loginPage, page }) => {
        await loginPage.goto();
        await loginPage.login(c.username, c.password);

        await expect(page).toHaveURL('/');
        await expect(loginPage.errorMessage).toContainText(c.error);
      }
    );
  }
});