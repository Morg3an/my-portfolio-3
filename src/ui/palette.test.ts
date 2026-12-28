import { expect, test } from 'vitest';
import { GATES, PALETTES, WHITE } from './palette';

function luminance(hex: string) {
  const linear = (at: number) => {
    const v = parseInt(hex.slice(at, at + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(1) + 0.7152 * linear(3) + 0.0722 * linear(5);
}

function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

test('contrast matches known WCAG ratios', () => {
  expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
  expect(contrast('#767676', '#ffffff')).toBeCloseTo(4.54, 2);
});

const pairs = [
  ...Object.entries(PALETTES).flatMap(([theme, c]) => [
    [`${theme}: text on page`, c.text, c.page],
    [`${theme}: text on panel`, c.text, c.panel],
    [`${theme}: text on sky`, c.skyText, c.sky],
    // The menu stands on the page's colour on every page but the home page.
    [`${theme}: menu on page`, c.skyText, c.page],
    [`${theme}: white on ground`, WHITE, c.ground],
    [`${theme}: button`, c.buttonText, c.button],
  ]),
  ...Object.entries(GATES).map(([slug, gate]) => [`white on ${slug}`, WHITE, gate.steel]),
  ['day: turned away', GATES['censorship-monitor'].steel, PALETTES.day.panel],
  ['night: turned away', GATES['censorship-monitor'].ironwork, PALETTES.night.panel],
] as [string, string, string][];

test.each(pairs)('%s passes 4.5:1', (_name, text, background) => {
  expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5);
});
