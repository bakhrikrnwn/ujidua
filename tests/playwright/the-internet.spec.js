const { test, expect } = require('@playwright/test');
const { getNetworkProfile } = require('../shared/network-profiles');

test.describe('The Internet - Comparative E2E Suite (Playwright)', () => {
  test.beforeEach(async ({ page, browserName }) => {
    const profile = getNetworkProfile(process.env.NETWORK_PROFILE);
    if (profile && browserName === 'chromium') {
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', profile);
    }
  });

  test('Scenario 1: Form Authentication (/login)', async ({ page }) => {
    await page.goto('/login');

    // Negative login check
    await page.locator('#username').fill('invalid_user');
    await page.locator('#password').fill('wrong_password');
    await page.locator('button[type="submit"]').click();

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#flash')).toBeVisible();
    await expect(page.locator('#flash')).toContainText('Your username is invalid!');

    // Valid login check
    await page.locator('#username').fill('tomsmith');
    await page.locator('#password').fill('SuperSecretPassword!');
    await page.locator('button[type="submit"]').click();

    await expect(page).toHaveURL(/\/secure$/);
    await expect(page.locator('h2')).toContainText('Secure Area');
    await expect(page.locator('#flash')).toBeVisible();
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
    await expect(page.locator('a[href="/logout"]')).toBeVisible();

    // Logout check
    await page.locator('a[href="/logout"]').click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#flash')).toBeVisible();
    await expect(page.locator('#flash')).toContainText('You logged out of the secure area!');
  });

  test('Scenario 2: Dynamic Loading (/dynamic_loading/2)', async ({ page }) => {
    await page.goto('/dynamic_loading/2');

    // Example 2 renders #finish only after the async loading completes
    await expect(page.locator('#finish')).toHaveCount(0);

    await page.locator('#start button').click();
    await expect(page.locator('#loading')).toBeVisible();

    const finishHeading = page.locator('#finish h4');
    await expect(finishHeading).toBeVisible({ timeout: 20_000 });
    await expect(finishHeading).toHaveText('Hello World!');
    await expect(page.locator('#loading')).toBeHidden();
  });

  test('Scenario 3: Add/Remove Elements (/add_remove_elements/)', async ({ page }) => {
    await page.goto('/add_remove_elements/');

    const addButton = page.locator('button[onclick="addElement()"]');
    const deleteButtons = page.locator('#elements button.added-manually');

    await expect(deleteButtons).toHaveCount(0);

    // Add 3 elements
    for (let i = 0; i < 3; i += 1) {
      await addButton.click();
    }
    await expect(deleteButtons).toHaveCount(3);
    await expect(deleteButtons.first()).toHaveText('Delete');

    // Remove 2 elements
    await deleteButtons.first().click();
    await deleteButtons.first().click();
    await expect(deleteButtons).toHaveCount(1);

    // Remove remaining element
    await deleteButtons.first().click();
    await expect(deleteButtons).toHaveCount(0);
  });

  test('Scenario 4: Checkboxes (/checkboxes)', async ({ page }) => {
    await page.goto('/checkboxes');

    const checkboxes = page.locator('#checkboxes input[type="checkbox"]');
    await expect(checkboxes).toHaveCount(2);

    const firstCheckbox = checkboxes.nth(0);
    const secondCheckbox = checkboxes.nth(1);

    // Verify initial state
    await expect(firstCheckbox).not.toBeChecked();
    await expect(secondCheckbox).toBeChecked();

    // Toggle both checkboxes
    await firstCheckbox.check();
    await secondCheckbox.uncheck();

    await expect(firstCheckbox).toBeChecked();
    await expect(secondCheckbox).not.toBeChecked();

    // Restore original state
    await firstCheckbox.uncheck();
    await secondCheckbox.check();

    await expect(firstCheckbox).not.toBeChecked();
    await expect(secondCheckbox).toBeChecked();
  });
});
