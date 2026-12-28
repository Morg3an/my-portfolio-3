import { expect, test } from '@playwright/test';
import { requests, torUsers } from '../../src/content/figures';
import { projects } from '../../src/content/projects';

test('the keyboard reaches the skip link first, then the menu', async ({ page }) => {
  await page.goto('/work');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to the main content' })).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('the menu marks the current page', async ({ page }) => {
  const work = page.getByRole('navigation').getByRole('link', { name: 'Work' });
  await page.goto('/work');
  await expect(work).toHaveAttribute('aria-current', 'page');
  await page.goto('/work/localdoor');
  await expect(work).toHaveAttribute('aria-current', 'true');
  await page.goto('/story');
  await expect(work).not.toHaveAttribute('aria-current');
});

test('nothing jumps on a phone while the page loads', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('button', { name: /^Nairobi \d/ })).toBeVisible();
  const shift = await page.evaluate(() => new Promise<number>((resolve) => {
    new PerformanceObserver((list) => {
      resolve(list.getEntries().reduce((sum, entry) => sum + (entry as PerformanceEntry & { value: number }).value, 0));
    }).observe({ type: 'layout-shift', buffered: true });
    setTimeout(() => { resolve(0); }, 1000);
  }));
  expect(shift).toBeLessThan(0.1);
});

test.describe('theme', () => {
  // Noon on the computer, 23:00 in Nairobi.
  test.use({ timezoneId: 'America/Los_Angeles' });
  const NIGHT = new Date('2026-12-28T20:00:00Z');

  test('follows Nairobi, is set before the first paint, and remembers a choice', async ({ page }) => {
    await page.clock.setFixedTime(NIGHT);
    // Notes the theme at the moment <body> first exists, which is before anything can be painted.
    await page.addInitScript(() => {
      new MutationObserver((_, observer) => {
        if (!document.body) return;
        document.documentElement.dataset.first = document.documentElement.dataset.theme ?? 'none';
        observer.disconnect();
      }).observe(document, { childList: true, subtree: true });
    });
    await page.goto('/');
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-first', 'night');
    // The night sky.
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(42, 57, 120)');

    await page.getByRole('button', { name: 'Nairobi 23:00 switch between day and night' }).click();
    await expect(html).toHaveAttribute('data-theme', 'day');
    await page.reload();
    await expect(html).toHaveAttribute('data-first', 'day');
  });

  test('works with storage blocked', async ({ page }) => {
    await page.clock.setFixedTime(NIGHT);
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', { get: () => { throw new DOMException('blocked', 'SecurityError'); } });
    });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'night');
    await page.getByRole('button', { name: /^Nairobi/ }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'day');
  });
});

test('from the home page, every gate opens its page by mouse and by keyboard', async ({ page }) => {
  for (const { slug, sign, statusShort, name } of projects) {
    for (const open of ['mouse', 'keyboard']) {
      await page.goto('/');
      const gate = page.getByRole('main').getByRole('link', { name: `${sign} ${statusShort}` });
      if (open === 'mouse') await gate.click();
      else await gate.press('Enter');
      await expect(page).toHaveURL(`/work/${slug}`);
      await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
    }
  }
});

test('Back from a project returns to the same gate', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const gate = page.getByRole('main').getByRole('link', { name: 'localdoor Being built' });
  await gate.click();
  await expect(page).toHaveURL('/work/localdoor');
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.goBack();
  await expect(gate).toBeFocused();
  await expect(gate).toBeInViewport();
});

test('a gate opens at once with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('main').getByRole('link', { name: 'localdoor Being built' }).click();
  expect(await page.locator('[data-street]').evaluateAll((all) => all.flatMap((street) => street.getAnimations()).length)).toBe(0);
  await expect(page).toHaveURL('/work/localdoor');
});

test('the comparison with the world comes when it is asked for, by keyboard', async ({ page }) => {
  await page.goto('/work/censorship-monitor');
  const figure = page.getByRole('figure', { name: torUsers.title });
  await expect(figure.getByText(torUsers.kenya.text)).toBeVisible();
  await expect(figure.getByText(torUsers.world.text)).toBeHidden();
  await figure.getByRole('button', { name: torUsers.compare }).press('Enter');
  await expect(figure.getByText(torUsers.world.text)).toBeVisible();
  // Both start at zero, so their lengths are as 19 to 21.
  await expect.poll(async () => {
    const [kenya = 0, world = 1] = await figure.locator('dd > span:first-child').evaluateAll((bars) => bars.map((bar) => bar.getBoundingClientRect().width));
    return kenya / world;
  }).toBeCloseTo(19 / 21, 2);
});

test('the two requests are told in words, and end without moving with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/work/soloist-hub');
  const figure = page.getByRole('figure', { name: requests.caption });
  await expect(figure.getByText(requests.turnedAway, { exact: true })).toBeVisible();
  expect(await figure.evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every gate opens its page, and the theme button is gone', async ({ page }) => {
    for (const { slug, sign, statusShort, name } of projects) {
      await page.goto('/');
      await expect(page.getByRole('button')).toHaveCount(0);
      await page.getByRole('main').getByRole('link', { name: `${sign} ${statusShort}` }).click();
      await expect(page).toHaveURL(`/work/${slug}`);
      await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
    }
  });
});

test('without JavaScript both bars are there, and no button that does nothing', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto('/work/censorship-monitor');
  await expect(page.getByText(torUsers.world.text, { exact: true })).toBeVisible();
  await expect(page.getByRole('button')).toHaveCount(0);
  await page.close();
});

test('the summary prints on one A4 page, in black on white, without the menu', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('theme', 'night'));
  await page.goto('/summary');
  const pdf = await page.pdf({ format: 'A4' });
  expect(pdf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g)).toHaveLength(1);
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(253, 254, 252)');
  await expect(page.locator('body')).toHaveCSS('color', 'rgb(20, 36, 43)');
  await expect(page.getByRole('navigation')).toBeHidden();
  await expect(page.getByRole('contentinfo')).toBeHidden();
});

test('the CV opens, and downloads under its full name', async ({ page, request }) => {
  await page.goto('/summary');
  const link = page.getByRole('link', { name: 'Download CV' });
  const response = await request.get((await link.getAttribute('href')) ?? '');
  expect(response.headers()['content-type']).toBe('application/pdf');
  const download = page.waitForEvent('download');
  await link.click();
  expect((await download).suggestedFilename()).toBe('Keath Morgan Mulweye CV.pdf');
});

test('the story scrolls sideways by wheel and keyboard when wide, and is a column on a phone', async ({ page }) => {
  await page.goto('/story');
  const row = page.getByRole('region', { name: 'My story, in order' });
  const left = () => row.evaluate((element) => element.scrollLeft);
  await row.hover();
  await page.mouse.wheel(0, 300);
  await expect.poll(left).toBe(300);
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await row.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(left).toBeGreaterThan(300);

  // At the end of the row, the wheel moves the page again.
  await row.evaluate((element) => { element.scrollLeft = element.scrollWidth; });
  await page.mouse.wheel(0, 200);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  expect(await row.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);
  await expect(page.getByAltText('Illustrated portrait of Morgan')).toBeVisible();
});
