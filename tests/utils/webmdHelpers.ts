import { expect, Page } from '@playwright/test';

export async function goHomeAndVerifyTitle(page: Page) {
  await page.goto('https://www.webmd.com/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle(/WebMD/i);
}

export async function goToFindADoctorViewAll(page: Page) {
  await page.getByRole('link', { name: 'Find a Doctor' }).click();
  await page.getByRole('link', { name: 'View All' }).click();
}

export async function searchDoctor(page: Page, doctor: string) {
  const keywordInput = page.locator("input[id*='searchkeywords']");
  await keywordInput.fill(doctor);
  await page.getByLabel('Search').click();
}

export async function getFirstResultsNumber(page: Page): Promise<string> {
  const resultsSummary = page.locator("[class*='results-summary']");
  await expect(resultsSummary).toBeVisible();

  const resultsText = (await resultsSummary.innerText()).trim();
  const match = resultsText.match(/\d[\d,]*/);
  return match ? match[0] : 'N/A';
}

 
