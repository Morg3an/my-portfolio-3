import { expect, test, type Page } from '@playwright/test';
import { contact, site } from '../../src/content/site';

const { form: words } = contact;
const SERVICE = 'https://api.web3forms.com/submit';
const typed = { name: 'Achieng', email: 'achieng@example.com', message: 'Hello there' };

async function fill(page: Page) {
  await page.goto('/');
  await page.getByLabel(words.name).fill(typed.name);
  await page.getByLabel(words.email).fill(typed.email);
  await page.getByLabel(words.message).fill(typed.message);
}

const send = (page: Page) => page.getByRole('button', { name: words.send }).click();

async function saysItFailed(page: Page, message = words.failed) {
  const result = page.getByRole('status');
  await expect(result).toContainText(message);
  await expect(result.getByRole('link', { name: words.instead })).toHaveAttribute('href', `mailto:${site.email}`);
  await expect(page.getByLabel(words.name)).toHaveValue(typed.name);
  await expect(page.getByLabel(words.email)).toHaveValue(typed.email);
  await expect(page.getByLabel(words.message)).toHaveValue(typed.message);
}

// No test sends a real message: each one answers the request itself.

test('sends what was typed, says so, and empties the form', async ({ page }) => {
  let body = '';
  await page.route(SERVICE, (route) => {
    body = route.request().postData() ?? '';
    return route.fulfill({ json: { success: true } });
  });
  await fill(page);
  await send(page);
  await expect(page.getByRole('status')).toHaveText(words.sent);
  await expect(page.getByLabel(words.message)).toHaveValue('');
  for (const text of Object.values(typed)) expect(body).toContain(text);
  expect(body).toContain('name="access_key"');
  expect(body).not.toContain('botcheck');
});

test('the spam box is really sent when a program ticks it', async ({ page }) => {
  let body = '';
  await page.route(SERVICE, (route) => {
    body = route.request().postData() ?? '';
    return route.fulfill({ json: { success: true } });
  });
  await fill(page);
  const box = page.locator('input[name="botcheck"]');
  await expect(box).toBeHidden();
  await box.evaluate((element) => { (element as HTMLInputElement).checked = true; });
  await send(page);
  await expect(page.getByRole('status')).toHaveText(words.sent);
  expect(body).toContain('name="botcheck"');
});

test('a refused, broken or lost answer keeps the text and points to the email link', async ({ page }) => {
  const answers = [{ status: 400, json: { success: false, message: 'Invalid key' } }, { status: 502, body: '<h1>Bad gateway</h1>' }, 'lost'] as const;
  for (const answer of answers) {
    await page.route(SERVICE, (route) => (answer === 'lost' ? route.abort() : route.fulfill(answer)), { times: 1 });
    await fill(page);
    await send(page);
    await saysItFailed(page);
  }
});

test('a name and message of only spaces are not sent', async ({ page }) => {
  let requests = 0;
  await page.route(SERVICE, (route) => {
    requests += 1;
    return route.fulfill({ json: { success: true } });
  });
  await fill(page);
  await page.getByLabel(words.name).fill('  ');
  await page.getByLabel(words.message).fill(' \n ');
  await send(page);
  await expect(page.getByLabel(words.name)).toBeFocused();
  await page.getByLabel(words.name).fill(typed.name);
  await send(page);
  await expect(page.getByLabel(words.message)).toBeFocused();
  expect(requests).toBe(0);
});

test('gives up after 10 seconds, and a second click meanwhile sends nothing', async ({ page }) => {
  let requests = 0;
  // Never answered.
  await page.route(SERVICE, () => { requests += 1; });
  await fill(page);
  await send(page);
  await expect(page.getByRole('button', { name: words.sending })).toBeFocused();
  await page.keyboard.press('Enter');
  // Words added now would not be in the message.
  for (const label of [words.name, words.email, words.message]) await expect(page.getByLabel(label)).not.toBeEditable();
  await page.waitForTimeout(8000);
  await expect(page.getByRole('status')).toHaveText(words.sending);
  await saysItFailed(page, words.slow);
  await expect(page.getByLabel(words.message)).toBeEditable();
  expect(requests).toBe(1);
});
