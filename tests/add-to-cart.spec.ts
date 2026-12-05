import { test, expect } from '@playwright/test';

/**
 * Test 3: Add to cart.
 * A user adds an item and the cart shows 1.
 * When your steps are done, change test.fixme to test, then run: npm test
 */
test.fixme('add to cart: the cart shows 1 item', async ({ page }) => {
  // TODO 1: Log in as "standard_user" / "secret_sauce".
  // Copy your steps from login.spec.ts.

  // TODO 2: Find the card for "Sauce Labs Backpack".
  // Every product has its own "Add to cart" button, so pick the right card first:
  // const backpack = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });

  // TODO 3: Click "Add to cart" inside that card.
  // Hint: backpack.getByRole('button', { name: 'Add to cart' })

  // TODO 4: Check the button in that card now says "Remove".

  // TODO 5: Check the cart badge shows 1.
  // Hint: await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // TODO 6: Click the cart icon (page.locator('.shopping_cart_link')).
  // Check the address has "cart.html" and "Sauce Labs Backpack" is visible.
});

/*
 * After all 3 tests are green:
 *
 * Debug one test with the Trace Viewer
 *   1. Break one line on purpose, e.g. change 'Remove' to 'Removed'.
 *   2. Run: npm test             (it fails, and a trace is saved for it)
 *   3. Run: npm run report       then click the failed test, then click the trace.
 *   4. Step through the actions, find the problem, fix it, run again.
 *
 * Push to your own GitHub
 *   Follow section 5 of README.md.
 */
