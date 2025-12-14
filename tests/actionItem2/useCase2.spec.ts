import { test } from '@playwright/test';
import {
  goHomeAndVerifyTitle,
  goToFindADoctorViewAll,
  searchDoctor,
  getFirstResultsNumber,
} from '../utils/webmdHelpers';

const doctors = ['Chiropractor', 'Dentistry', 'Neurology'];

test.describe('WebMD - Find a Doctor', () => {
  for (const doctor of doctors) {
    test(`Search results count: ${doctor}`, async ({ page }) => {
      await goHomeAndVerifyTitle(page);
      await goToFindADoctorViewAll(page);
      await searchDoctor(page, doctor);

      const numberFound = await getFirstResultsNumber(page);
      console.log(`My search number for ${doctor} is ${numberFound}`);
      console.log('------------------------------------------');
    });
  }
});

