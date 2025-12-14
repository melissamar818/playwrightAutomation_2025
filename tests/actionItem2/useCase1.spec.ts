import { test, expect } from '@playwright/test';
import { ReusableMethods } from '../utils/reusableMethods';

test.describe('USPS Shopping Use Case @ai', () => {
  let reusable: ReusableMethods;

  test.beforeEach(async ({ page }) => {
    reusable = new ReusableMethods(page);
    await page.goto('https://www.usps.com');
  });

  test('should complete stamp purchase workflow', async ({ page }) => {
    // Step 1: Navigate to Shop module
    await reusable.mouseHover('a[role="menuitem"][aria-haspopup="true"]:has-text("Shop")');
    await page.waitForTimeout(1000); // Wait for dropdown to appear
    await reusable.takeScreenshot('01-hover-shop');

    // Step 2: Click on Stamps
    const stampsLink = page.locator('a[role="menuitem"][href*="stamps"]:has-text("Stamps")').first();
    await stampsLink.evaluate((el: HTMLElement) => (el as HTMLAnchorElement).click());
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(2000); // Wait for dropdown to appear
    await reusable.takeScreenshot('02-stamps-page');

    // Step 3: Select stamp category
    await page.waitForTimeout(2000); // Wait for filters to load
    await page.locator('//*[@id="g-navigation"]/div/nav/ul/li[4]/div/ul[1]/li[1]/a').click();
    await reusable.takeScreenshot('03-category-selected');

    // Step 4: Scroll down
    await reusable.scrollByPixels(800);
    await reusable.takeScreenshot('04-scrolled');

    // Step 5: Click first stamp
    await page.getByAltText('Love 2026 Stamps').click();
    await page.waitForTimeout(2000);
    await reusable.takeScreenshot('05-stamp-clicked');

    // Step 6: Add to cart
    await page.locator('.add-to-cart').first().click();
    await page.waitForTimeout(2000);
    await reusable.takeScreenshot('06_1-added-to-cart');

    // Step 7: View cart and update quantity
    await page.getByText('View Cart').waitFor({ state: 'visible' });
    await page.getByText('View Cart').click();
    await page.waitForTimeout(2000);
    await reusable.takeScreenshot('06_2-viewing-cart');

    await page.locator('//*[@id="cartform"]/div[3]/div/div/div[1]/div[1]/div[2]/div/div[2]/div[2]/div[2]/input[1]').fill('2');
    await reusable.takeScreenshot('07_1-quantity-set');
    await page.locator('input[type="submit"]:has-text("Update")').click();
    await reusable.takeScreenshot('07_2-quantity-updated');

    // Step 8: Capture stamp info
    const stampInfo = await page.locator('[data-testid="item-details"]').textContent();
    console.log('Stamp Information:', stampInfo);
    await reusable.takeScreenshot('08-final-cart');
    
  });
});
