import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../../fixtures';
import { users } from '../../test-data/users';

// Scans pages against WCAG 2.0 A and AA rules. The full list of violations is attached to the
// HTML report. The test fails only for violations with impact "critical".
test.describe('Accessibility (axe-core)', () => {
  test('A11Y-01: login page has no critical violations', { tag: '@a11y' }, async ({ page, loginPage }, testInfo) => {
    await loginPage.goto();

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    await testInfo.attach('axe-violations', {
      body: JSON.stringify(results.violations, null, 2),
      contentType: 'application/json',
    });

    const critical = results.violations.filter((v) => v.impact === 'critical');
    expect(critical, 'critical accessibility violations').toEqual([]);
  });

  test('A11Y-02: products page has no critical violations', { tag: '@a11y' }, async ({ page, loginAs, inventoryPage }, testInfo) => {
    await loginAs(users.standard);
    await expect(inventoryPage.items).toHaveCount(6);

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    await testInfo.attach('axe-violations', {
      body: JSON.stringify(results.violations, null, 2),
      contentType: 'application/json',
    });

    const critical = results.violations.filter((v) => v.impact === 'critical');
    expect(critical, 'critical accessibility violations').toEqual([]);
  });
});