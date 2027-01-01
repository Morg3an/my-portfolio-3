import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { home, motionButton, site } from '../../src/content/site';

// A first visit, unlike in the other tests.
test.use({ storageState: { cookies: [], origins: [] } });

const { headlight, skip, soundOff, replay } = home.opening;
const opening = (page: Page) => page.getByRole('dialog');

async function onTheStreet(page: Page) {
  await expect(opening(page)).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1, name: home.headline })).toBeFocused();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'day');
}

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test.describe(`with motion: ${reducedMotion}`, () => {
    test.use({ contextOptions: { reducedMotion } });

    test('the headlight, Skip and Escape all lead to the street', async ({ browser, baseURL }) => {
      for (const leave of ['headlight', 'skip', 'escape']) {
        const page = await browser.newPage({ baseURL, reducedMotion });
        await page.goto('/');
        await expect(page.getByRole('button', { name: headlight })).toBeFocused();
        if (leave === 'headlight') await page.keyboard.press('Enter');
        if (leave === 'skip') await page.getByRole('button', { name: skip }).click();
        if (leave === 'escape') await page.keyboard.press('Escape');
        await onTheStreet(page);
        await page.close();
      }
    });
  });
}

test('has no axe errors, and nothing in it goes to another site', async ({ page, baseURL }) => {
  const outside: string[] = [];
  page.on('request', (request) => { if (!request.url().startsWith(`${baseURL}/`)) outside.push(request.url()); });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('button', { name: headlight })).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  expect(outside).toEqual([]);
});

test('stands still with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('button', { name: headlight })).toBeVisible();
  expect(await opening(page).evaluate((dialog) => dialog.getAnimations({ subtree: true }).length)).toBe(0);
});

test('plays from the start when motion is turned on', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, reducedMotion: 'reduce', viewport: { width: 320, height: 640 } });
  await page.goto('/');
  const buttons = opening(page).getByRole('button', { name: motionButton.on }).or(page.getByRole('switch')).or(page.getByRole('button', { name: skip }));
  await expect(buttons).toHaveCount(3);
  for (const button of await buttons.all()) await expect(button).toBeInViewport({ ratio: 1 });

  await opening(page).getByRole('button', { name: motionButton.on }).press('Enter');
  await expect(page.getByRole('button', { name: headlight })).toBeFocused();
  await expect(buttons).toHaveCount(2);
  const oldest = () => opening(page).evaluate((element) => Math.max(...element.getAnimations({ subtree: true }).map(({ currentTime }) => Number(currentTime))));
  expect(await oldest()).toBeLessThan(3000);
  await page.close();
});

test('plays once, and again when asked', async ({ page }) => {
  await page.goto('/');
  await expect(opening(page)).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(opening(page)).toHaveCount(0);
  await page.getByRole('button', { name: replay }).click();
  await expect(opening(page)).toBeVisible();
  await page.keyboard.press('Escape');
  await onTheStreet(page);
});

test('a visit too slow for it gets it the next time, and then never again', async ({ page }) => {
  const seen = () => page.evaluate(() => localStorage.getItem('opening-seen'));
  // The page's own scripts, then the scene's: 5 seconds, and the street shows itself after 4.
  await page.route('**/*.js', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 2500));
    await route.continue();
  });
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveAttribute('data-opening', { timeout: 15_000 });
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(opening(page)).toHaveCount(0);
  expect(await seen()).toBeNull();

  await page.unrouteAll({ behavior: 'wait' });
  await page.reload();
  await expect(opening(page)).toBeVisible();
  expect(await seen()).toBe('1');

  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('html')).not.toHaveAttribute('data-opening');
  await expect(opening(page)).toHaveCount(0);
});

test('sound is off until it is asked for', async ({ page }) => {
  await page.goto('/');
  const sound = page.getByRole('switch', { name: soundOff });
  await expect(sound).toHaveAttribute('aria-checked', 'false');
  await sound.click();
  await expect(page.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
});

test('never plays on another page, and its code is not even loaded there', async ({ page }) => {
  await page.goto('/work/localdoor');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(opening(page)).toHaveCount(0);
  await expect(page.locator('html')).not.toHaveAttribute('data-opening');
  // Going home from there is not a first visit to the home page by address, so the street comes at once.
  await page.getByRole('banner').getByRole('link', { name: site.name }).click();
  await expect(page.getByRole('heading', { level: 1, name: home.headline })).toBeVisible();
  await expect(opening(page)).toHaveCount(0);
});

test('the street still comes when the opening cannot load its files', async ({ page }) => {
  await page.goto('/work');
  const known = new Set(await page.locator('script[src]').evaluateAll((all) => all.map((script) => (script as HTMLScriptElement).src)));
  // Every part that the page itself doesn't name is loaded later: the opening's.
  const html = await (await page.request.get('/')).text();
  await page.route('**/_next/static/chunks/**', (route) => {
    const url = route.request().url();
    return known.has(url) || html.includes(new URL(url).pathname) ? route.continue() : route.abort();
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('html')).not.toHaveAttribute('data-opening');
});

test('the page can be scrolled when no script file comes', async ({ page }) => {
  await page.route('**/*.js', (route) => route.abort());
  await page.goto('/');
  // It shows itself after 4 seconds.
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible({ timeout: 8000 });
  await page.mouse.move(400, 400);
  await page.mouse.wheel(0, 300);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
});
