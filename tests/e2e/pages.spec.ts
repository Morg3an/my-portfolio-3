import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { projects } from '../../src/content/projects';

// Written out in full, not imported, so a change to the policy has to be made twice on purpose.
const CSP =
  "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.web3forms.com; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";

const PAGES = ['/', '/work', '/story', '/summary', '/writing', ...projects.map(({ slug }) => `/work/${slug}`)];
const MISSING = ['/no-such-page', '/work/no-such-project'];

const sideways = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

for (const path of [...PAGES, ...MISSING]) {
  const missing = MISSING.includes(path);

  test(`${path} answers with the exact headers`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(missing ? 404 : 200);
    const headers = response.headers();
    expect(headers['content-security-policy']).toBe(CSP);
    expect(headers).not.toHaveProperty('x-powered-by');
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(headers['permissions-policy']).toBe('camera=(), microphone=(), geolocation=()');
  });

  for (const theme of ['day', 'night']) {
    test(`${path} by ${theme}: no axe errors, no console errors, nothing from another site`, async ({ page, baseURL }) => {
      const problems: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') problems.push(message.text());
      });
      page.on('pageerror', (error) => problems.push(error.message));
      page.on('request', (request) => {
        const url = request.url();
        if (!url.startsWith(`${baseURL}/`) && !url.startsWith('data:')) problems.push(url);
      });
      await page.addInitScript((saved) => localStorage.setItem('theme', saved), theme);
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      // Shows how each animation ends, or axe may measure words that are still fading in.
      await page.evaluate(() => {
        for (const animation of document.getAnimations()) {
          if (Number.isFinite(Number(animation.effect?.getComputedTiming().endTime))) animation.finish();
        }
      });
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      // The browser reports the 404 of the page itself.
      expect(problems.filter((problem) => !(missing && problem.includes('404')))).toEqual([]);
    });
  }

  test(`${path} never scrolls sideways at 320 px, or on a desktop at 200%`, async ({ page }) => {
    // 200% zoom on a 1280 px window leaves the page 640 px.
    for (const width of [320, 640]) {
      await page.setViewportSize({ width, height: 640 });
      await page.goto(path);
      expect(await sideways(page), `${width} px`).toBe(0);
    }
  });
}

test('every link inside the site opens a real page', async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    for (const href of await page.locator('a[href^="/"]').evaluateAll((all) => all.map((a) => a.getAttribute('href') ?? ''))) links.add(href);
  }
  expect([...links]).toEqual(expect.arrayContaining(PAGES));
  for (const link of links) expect((await request.get(link)).status(), link).toBe(200);
});

test('every page has its own title, description, address and share picture', async ({ page, request, baseURL }) => {
  const seen = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    const content = (name: string) => page.locator(`meta[property="${name}"], meta[name="${name}"]`).getAttribute('content');
    for (const text of [await page.title(), (await content('description')) ?? '']) {
      expect(text, path).not.toBe('');
      expect(seen, path).not.toContain(text);
      seen.add(text);
    }
    expect(await content('og:title')).toBe(await page.title());
    const address = `${baseURL}${path === '/' ? '' : path}`;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', address);
    expect(await content('og:url')).toBe(address);
    expect(await content('og:image:width')).toBe('1200');
    expect(await content('og:image:height')).toBe('630');
    const picture = await request.get((await content('og:image')) ?? '');
    expect((await picture.body()).length).toBeLessThan(300_000);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(PAGES.length);
  for (const path of PAGES) expect(sitemap).toContain(`<loc>${baseURL}${path === '/' ? '' : path}</loc>`);
  expect(await (await request.get('/robots.txt')).text()).toContain(`${baseURL}/sitemap.xml`);
});
