import { expect, test, type Locator } from '@playwright/test';
import { doors, requests, torUsers } from '../../src/content/figures';
import { projects } from '../../src/content/projects';
import { motionButton } from '../../src/content/site';
import { story } from '../../src/content/story';

const times = (place: { times: number }) => `${place.times} ${torUsers.unit}`;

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
  const gate = page.getByRole('main').getByRole('link', { name: 'localdoor Released' });
  await gate.click();
  await expect(page).toHaveURL('/work/localdoor');
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.goBack();
  await expect(gate).toBeFocused();
  await expect(gate).toBeInViewport();
  await page.goForward();
  await expect(page).toHaveURL('/work/localdoor');
  await page.goBack();
  await expect(gate).toBeFocused();
  await expect(gate).toBeInViewport();

  // Only the way back goes to the gate. A reload stays where the visitor is.
  await page.evaluate(() => { scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }); });
  const bottom = await page.evaluate(() => scrollY);
  await page.reload({ waitUntil: 'networkidle' });
  // Not to the pixel: until the fonts load, the page can be a few lines shorter or taller.
  await expect.poll(async () => Math.abs(await page.evaluate(() => scrollY) - bottom)).toBeLessThan(60);
  await expect(gate).not.toBeFocused();
});

test('Back from another page stays where the visitor was, not at the last gate', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const gate = page.getByRole('main').getByRole('link', { name: 'localdoor Released' });
  await gate.click();
  await expect(page).toHaveURL('/work/localdoor');
  await page.goBack();
  await expect(gate).toBeFocused();
  await page.getByRole('contentinfo').getByRole('link', { name: 'Writing' }).click();
  await expect(page).toHaveURL('/writing');
  await page.goBack();
  await expect(page.getByRole('contentinfo')).toBeInViewport();
  await expect(gate).not.toBeFocused();
});

test('a second gate clicked during the walk changes nothing', async ({ page }) => {
  await page.goto('/');
  const gate = (slug: string) => page.locator(`[data-street] a[href="/work/${slug}"]`);
  await gate('localdoor').click();
  await gate('ticket-exchange').evaluate((link: HTMLElement) => { link.click(); });
  await expect(page).toHaveURL('/work/localdoor');
  await page.goBack();
  await expect(gate('localdoor')).toBeFocused();
});

test('walking in dissolves into the page, and going back zooms out to the same gate', async ({ page }) => {
  // Notes how each page change was made.
  await page.addInitScript(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (options) => {
      const transition = start(options);
      document.documentElement.dataset.types = [...transition.types].join();
      return transition;
    };
  });
  await page.goto('/');
  await page.getByRole('main').getByRole('link', { name: 'localdoor Released' }).click();
  await expect(page).toHaveURL('/work/localdoor');
  await expect(page.locator('html')).toHaveAttribute('data-types', 'walk');
  // Notes, in the first picture of the way back, how far the leaf is open and how far the gate is from the middle.
  await page.evaluate(() => {
    new MutationObserver((_, observer) => {
      const leaf = document.querySelector('[data-street] a[href="/work/localdoor"] > span > span');
      if (!leaf) return;
      observer.disconnect();
      requestAnimationFrame(() => {
        const box = leaf.closest('a')?.getBoundingClientRect() ?? new DOMRect();
        document.documentElement.dataset.cosine = String(new DOMMatrix(getComputedStyle(leaf).transform).m11);
        document.documentElement.dataset.aside = String(Math.abs(box.x + box.width / 2 - innerWidth / 2) / box.width);
      });
    }).observe(document.body, { childList: true, subtree: true });
  });
  await page.goBack();
  const moving = () => page.locator('[data-street]').evaluate((street) => street.getAnimations().length);
  await expect.poll(moving, { intervals: [20] }).toBe(1);
  await expect.poll(moving).toBe(0);
  await expect(page.locator('[data-street] [data-open]')).toHaveCount(0);
  // Past 60 degrees. A shut leaf has 1.
  expect(Number(await page.locator('html').getAttribute('data-cosine'))).toBeLessThan(0.5);
  // In widths of the gate.
  expect(Number(await page.locator('html').getAttribute('data-aside'))).toBeLessThan(0.1);
});

test('at night the gates open when the visitor reaches the contact section, and by day they stay shut', async ({ page }) => {
  for (const [theme, shut] of [['night', false], ['day', true]] as const) {
    await page.addInitScript((saved) => localStorage.setItem('theme', saved), theme);
    await page.goto('/');
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await expect(page.locator('[data-street]')).toHaveAttribute('data-welcome');
    const leaves = page.locator('[data-street] li a > span > span');
    await expect(leaves).toHaveCount(10);
    // A shut leaf has no depth in its matrix.
    await expect.poll(() => leaves.evaluateAll((all) => all.filter((leaf) => new DOMMatrix(getComputedStyle(leaf).transform).isIdentity).length)).toBe(shut ? 10 : 0);
  }
});

test('a gate opens at once with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('main').getByRole('link', { name: 'localdoor Released' }).click();
  expect(await page.locator('[data-street]').evaluateAll((all) => all.flatMap((street) => street.getAnimations()).length)).toBe(0);
  await expect(page).toHaveURL('/work/localdoor');
});

test('the comparison with the world comes when it is asked for, by keyboard', async ({ page }) => {
  await page.goto('/work/censorship-monitor');
  const figure = page.getByRole('figure', { name: torUsers.title });
  await expect(figure.getByText(times(torUsers.kenya))).toBeVisible();
  await expect(figure.getByText(times(torUsers.world))).toBeHidden();
  // The count that lies over the number is for the eye only.
  const { nodes } = await (await page.context().newCDPSession(page)).send('Accessibility.getFullAXTree');
  const heard = nodes.filter((node) => !node.ignored && node.role?.value === 'StaticText').map((node) => String(node.name?.value).trim());
  expect(heard).toContain(String(torUsers.kenya.times));
  expect(heard).not.toContain('0');
  await figure.getByRole('button', { name: torUsers.compare }).press('Enter');
  await expect(figure.getByText(times(torUsers.world))).toBeVisible();
  // Both start at zero, so their lengths are as 19 to 21.
  await expect.poll(async () => {
    const [kenya = 0, world = 1] = await figure.locator('dd > span:first-child').evaluateAll((bars) => bars.map((bar) => bar.getBoundingClientRect().width));
    return kenya / world;
  }).toBeCloseTo(19 / 21, 2);
});

for (const { slug, caption, endings } of [
  { slug: 'soloist-hub', caption: requests.caption, endings: [requests.turnedAway] },
  { slug: 'localdoor', caption: doors.caption, endings: [doors.open.verdict, doors.shut.verdict, doors.passed.verdict] },
]) {
  test(`the figure of ${slug} is told in words, and ends without moving with reduced motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/work/${slug}`);
    const figure = page.getByRole('figure', { name: caption });
    for (const ending of endings) await expect(figure.getByText(ending, { exact: true })).toBeVisible();
    expect(await figure.evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0);
  });
}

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
  await expect(page.getByText(times(torUsers.world), { exact: true })).toBeVisible();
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

test('the story drifts by itself, rests while it is used, and stops with its button', async ({ page }) => {
  await page.goto('/story');
  const row = page.getByRole('region', { name: 'My story, in order' });
  const left = () => row.evaluate((element) => element.scrollLeft);
  await expect.poll(left).toBeGreaterThan(10);

  // The wheel moves the page, not the row, even over the row. And the row rests under the mouse.
  await row.hover();
  const rested = await left();
  await page.mouse.wheel(0, 200);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
  expect(await left()).toBe(rested);
  await page.mouse.move(0, 0);

  // At the end it turns round. Moving it by hand makes it rest first.
  await row.evaluate((element) => { element.scrollLeft = element.scrollWidth; });
  const end = await left();
  await page.waitForTimeout(1000);
  expect(await left()).toBe(end);
  await expect.poll(left).toBeLessThan(end - 10);

  await page.getByRole('button', { name: story.row.pause }).click();
  const paused = await left();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(4000);
  expect(await left()).toBe(paused);
  await expect(page.getByRole('button', { name: story.row.play })).toBeVisible();

  await row.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(left).not.toBe(paused);
});

test('the mouse pulls the story along by its pictures, and can still select its words', async ({ page }) => {
  await page.goto('/story');
  await page.getByRole('button', { name: story.row.pause }).click();
  const row = page.getByRole('region', { name: 'My story, in order' });
  const left = () => row.evaluate((element) => element.scrollLeft);
  const pull = async (target: Locator, by: number) => {
    const box = await target.boundingBox();
    if (!box) throw new Error('not on the page');
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
    await page.mouse.move(x, y);
    await page.mouse.down();
    // Off the row as well, over the menu.
    await page.mouse.move(x + by, 10, { steps: 5 });
    await page.mouse.up();
    await page.mouse.move(x, 10);
  };
  // The button can stand below the window, and the click then scrolled down to it.
  await page.evaluate(() => { scrollTo(0, 0); });
  await row.evaluate((element) => { element.scrollLeft = 0; });
  await pull(page.getByAltText('Illustrated portrait of Morgan'), -200);
  expect(await left()).toBe(200);
  await pull(row.locator('svg').nth(1), 100);
  expect(await left()).toBe(100);

  await pull(row.getByText('My first good phone'), -200);
  expect(await left()).toBe(100);
  expect(await page.evaluate(() => String(getSelection()))).not.toBe('');
});

test('the story stands still with reduced motion, and is a column on a phone', async ({ page }) => {
  // Counts the frames that are asked for.
  await page.addInitScript(() => {
    const ask = requestAnimationFrame;
    let count = 0;
    window.requestAnimationFrame = (callback) => {
      document.documentElement.dataset.frames = String(count += 1);
      return ask(callback);
    };
  });
  const framesInASecond = async () => {
    const frames = async () => Number(await page.locator('html').getAttribute('data-frames'));
    const before = await frames();
    await page.waitForTimeout(1000);
    return await frames() - before;
  };
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/story');
  const row = page.getByRole('region', { name: 'My story, in order' });
  await page.waitForTimeout(4000);
  expect(await row.evaluate((element) => element.scrollLeft)).toBe(0);
  await expect(page.getByRole('button', { name: story.row.pause })).toBeHidden();
  expect(await framesInASecond()).toBeLessThan(5);

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect.poll(framesInASecond).toBeGreaterThan(5);
  await page.evaluate(() => { scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }); });
  await expect(row).not.toBeInViewport();
  expect(await framesInASecond()).toBeLessThan(5);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  expect(await row.evaluate((element) => element.scrollWidth - element.clientWidth)).toBe(0);
  await expect(page.getByRole('button', { name: story.row.pause })).toBeHidden();
  await expect(page.getByAltText('Illustrated portrait of Morgan')).toBeVisible();
  expect(await framesInASecond()).toBeLessThan(5);
});

test('motion can be turned on with reduced motion, and off without it', async ({ page }) => {
  const button = page.getByRole('contentinfo').getByRole('button');
  const gate = page.getByRole('main').getByRole('link', { name: 'localdoor Released' });
  const swing = () => gate.evaluate((element) => Math.max(...[...element.querySelectorAll('*')].map((part) => Math.abs(new DOMMatrix(getComputedStyle(part).transform).m13))));
  const row = page.getByRole('region', { name: 'My story, in order' });
  const scrolled = () => row.evaluate((element) => element.scrollLeft);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await gate.hover();
  await page.waitForTimeout(400);
  expect(await swing()).toBe(0);

  await expect(button).toHaveAccessibleName(motionButton.on);
  await button.press('Enter');
  await expect(button).toHaveAccessibleName(motionButton.off);
  await gate.hover();
  await expect.poll(swing).toBeGreaterThan(0.1);
  await page.goto('/story');
  await expect.poll(scrolled, { timeout: 10_000 }).toBeGreaterThan(0);

  // And the other way round.
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await button.press('Enter');
  await page.reload();
  await expect(button).toHaveAccessibleName(motionButton.on);
  await page.waitForTimeout(4000);
  expect(await scrolled()).toBe(0);
  await page.goto('/');
  await gate.hover();
  await page.waitForTimeout(400);
  expect(await swing()).toBe(0);
});
