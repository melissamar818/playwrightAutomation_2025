import { Page } from '@playwright/test';

export class ReusableMethods {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Hover over an element
   * @param selector - The element selector
   */
  async mouseHover(selector: string, timeout = 45000): Promise<void> {
    const target = this.page.locator(selector);
    await target.waitFor({ state: 'visible', timeout });
    await target.hover();
  }

  /**
   * Scroll by pixels
   * @param pixels - Number of pixels to scroll
   */
  async scrollByPixels(pixels: number): Promise<void> {
    await this.page.evaluate((px) => {
      window.scrollBy(0, px);
    }, pixels);
  }

  /**
   * Click an element by text
   * @param text - The text to find and click
   */
  async clickByText(text: string): Promise<void> {
    await this.page.getByText(text).click();
  }

  /**
   * Fill input field
   * @param selector - The input selector
   * @param value - The value to enter
   */
  async fillInput(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).fill(value);
  }

  /**
   * Take a screenshot
   * @param filename - Name for the screenshot
   */
  async takeScreenshot(filename: string): Promise<void> {
    await this.page.screenshot({ path: `./screenshots/${filename}.png` });
  }
}
