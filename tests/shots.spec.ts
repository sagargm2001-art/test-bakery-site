// Purpose: full-page screenshots of every route at mobile/tablet/desktop for the critic and for
// before/after comparisons; also fails on horizontal overflow (a common mobile bug).
import { test, expect } from '@playwright/test';
import { pages, widths } from './pages';

for (const path of pages) {
  for (const width of widths) {
    test(`shot ${path} @${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path, { waitUntil: 'networkidle' });
      const name = path === '/' ? 'home' : path.replace(/\//g, '_').replace(/^_|_$/g, '');
      await page.screenshot({ path: `shots/${name}-${width}.png`, fullPage: true });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow, `horizontal overflow on ${path} at ${width}px`).toBe(false);
    });
  }
}
