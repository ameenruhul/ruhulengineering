import { test, expect } from '@playwright/test';
const routes = ['/', '/stories', '/about', '/capabilities', '/contact', '/stories/ruhul-bikes-v1', '/stories/muthosech', '/stories/truckmystry', '/stories/field-irrigation', '/stories/barn-automation', '/stories/a-blinking-led'];
for (const width of [1440, 390]) {
  test(`all pages render without overflow or broken images at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
    for (const route of routes) {
      const response = await page.goto(route); expect(response?.status()).toBe(200);
      await expect(page.locator('main h1')).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
      for (const img of await page.locator('main img').all()) {
        await img.scrollIntoViewIfNeeded();
        await expect(img).toHaveAttribute('alt', /.+/);
        await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      }
      if (route.startsWith('/stories/')) await expect(page.getByRole('link', { name: /READ THE ORIGINAL ARTICLE/ })).toHaveAttribute('href', /^https:\/\/ameenruhul.site\/blog\//);
    }
    expect(errors).toEqual([]);
  });
}
test('menu supports keyboard, focus return, and navigation on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto('/');
  const trigger = page.getByRole('button', { name: 'Open navigation menu' });
  await trigger.focus(); await page.keyboard.press('Enter'); await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape'); await expect(page.getByRole('dialog')).not.toBeVisible(); await expect(trigger).toBeFocused();
  await trigger.click(); await page.getByRole('navigation', { name: 'Expanded navigation' }).getByRole('link', { name: 'What we build' }).click();
  await expect(page).toHaveURL('/capabilities'); await expect(page.getByRole('dialog')).not.toBeVisible();
});
test('story categories show the relevant stories', async ({ page }) => {
  await page.goto('/stories'); await expect(page.locator('.story-index article')).toHaveCount(6);
  await page.getByRole('button', { name: 'Dream Projects', exact: true }).click(); await expect(page.locator('.story-index article')).toHaveCount(1);
  await expect(page.locator('.story-index')).toContainText('WE BUILT AN ELECTRIC BIKE.');
  await page.getByRole('button', { name: 'Field Engineering', exact: true }).click(); await expect(page.locator('.story-index article')).toHaveCount(4);
  await page.getByRole('button', { name: 'Origin Stories', exact: true }).click(); await expect(page.locator('.story-index article')).toHaveCount(1);
  await page.getByRole('button', { name: 'All stories', exact: true }).click(); await expect(page.locator('.story-index article')).toHaveCount(6);
});
test('contact offers a real email draft without claiming submission', async ({ page }) => {
  await page.goto('/contact'); await expect(page.getByRole('link', { name: 'ameen@marshall.edu' }).first()).toHaveAttribute('href', 'mailto:ameen@marshall.edu');
  await page.getByLabel('Your name').fill('Preview Tester'); await page.getByLabel('Email address').fill('preview@example.com');
  await page.getByLabel('Tell us about your idea').fill('Testing the local website enquiry workflow.');
  await page.getByRole('button', { name: 'OPEN EMAIL DRAFT' }).click();
  await expect(page.getByRole('status')).toContainText('No message has been sent by this website.');
});
test('not found, sitemap, robots and reduced motion', async ({ page, request }) => {
  expect((await page.goto('/stories/does-not-exist'))?.status()).toBe(404); await expect(page.getByRole('link', { name: 'EXPLORE THE STORIES' })).toBeVisible();
  const sitemap = await request.get('/sitemap.xml'); expect(sitemap.status()).toBe(200); expect(await sitemap.text()).toContain('/stories/ruhul-bikes-v1');
  expect((await request.get('/robots.txt')).status()).toBe(200);
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto('/');
  expect(await page.locator('.editorial-photo').first().evaluate(el => getComputedStyle(el).transitionDuration)).toBe('0s');
});
