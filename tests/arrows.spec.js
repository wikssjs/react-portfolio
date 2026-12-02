const { test, expect } = require('@playwright/test');

for (const width of [320, 390]) test(`arrows stay crisp and inside mobile links at ${width}px`, async ({ page }, testInfo) => {
  await page.setViewportSize({ width, height: 844 });
  for (const route of ['/', '/en', '/projets/maiselio', '/en/projets/maiselio', '/404']) {
    await page.goto(route);
    // Arrow characters can become fallback-font glyphs or emoji on phones.
    await expect(page.locator('body')).not.toContainText(/[↗↓←]/);
    const icons = page.locator('a svg');
    expect(await icons.count()).toBeGreaterThan(0);
    for (const icon of await icons.all()) {
      await expect(icon).toHaveAttribute('aria-hidden', 'true');
      await expect(icon).toHaveAttribute('focusable', 'false');
      if (!await icon.isVisible()) continue;
      const geometry = await icon.evaluate(el => {
        const box = el.getBoundingClientRect();
        const link = el.closest('a').getBoundingClientRect();
        return { width: box.width, height: box.height, contained: box.left >= link.left - 1 && box.right <= link.right + 1 };
      });
      expect(geometry.width).toBeGreaterThan(0);
      expect(geometry.height).toBeGreaterThan(0);
      expect(geometry.contained).toBe(true);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (width === 390 && route === '/') {
      await page.screenshot({ path: testInfo.outputPath('mobile-home.png') });
      await page.locator('#contact').screenshot({ path: testInfo.outputPath('mobile-contact.png') });
    }
  }
});
