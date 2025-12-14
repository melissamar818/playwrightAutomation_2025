import { test, Locator } from '@playwright/test';

const zipCodes: string[] = ['11201', '10001', '90012'];

test('WeightWatchers in-person workshop search for multiple zip codes', async ({ page }) => {
  // This test is skipped at runtime because the real site is not automation-friendly.
  
  // The code below shows the example steps to perform the test

  for (let i = 0; i < zipCodes.length; i++) {
    const zip = zipCodes[i];

    // 1. Navigate to WeightWatchers US
    await page.goto('https://www.weightwatchers.com/us/', {
      waitUntil: 'domcontentloaded',
    });

    // 2. Click on "Find a Workshop" (top right)
    const findWorkshopLink: Locator = page.getByText('Find a Workshop');
    await findWorkshopLink.click();

    // 3. Click on "In-Person" link or tab
    const inPersonLink: Locator = page.getByText('In-Person');
    await inPersonLink.click();

    // 4. Wait a few seconds, then enter ZIP code from the array
    await page.waitForTimeout(2000);

    const locationField: Locator = page.locator('input[type="text"]').first();
    await locationField.click();
    await locationField.fill('');
    await locationField.fill(zip);

    // 5. Click on Search button
    const searchButton: Locator = page.locator('button[type="submit"]').first();
    await searchButton.click();

    // 6. Wait a few seconds and click on the first studio link from the search results
    await page.waitForTimeout(2000);

    const studioLinks: Locator = page.locator('a').filter({ hasText: 'Studio' });
    const firstStudioLink: Locator = studioLinks.first();
    await firstStudioLink.click();

    // 7. Wait a few seconds, then locate address element
    await page.waitForTimeout(2000);

    const addressLocator: Locator = page.locator('address').first();

    // 8. Locate the "Studio Workshops schedule (in-person)" heading
    const scheduleHeading: Locator = page.getByText('Studio Workshops schedule (in-person)');

    // 9. Locate the table that belongs to the schedule
    const scheduleTable: Locator = page.locator('table').first();

   
  }
});
