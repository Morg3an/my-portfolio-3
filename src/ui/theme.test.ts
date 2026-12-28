import { expect, test } from 'vitest';
import { nairobiTime, themeFor } from './theme';

// Nairobi is UTC+3 all year.
const cases = [
  ['2026-12-28T03:29:00Z', '06:29', 'night'],
  ['2026-12-28T03:30:00Z', '06:30', 'day'],
  ['2026-12-28T15:29:00Z', '18:29', 'day'],
  ['2026-12-28T15:30:00Z', '18:30', 'night'],
  ['2026-12-28T21:00:00Z', '00:00', 'night'],
] as const;

test.each(['America/Los_Angeles', 'Asia/Tokyo'])('follows Nairobi on a computer in %s', (zone) => {
  const before = process.env.TZ;
  process.env.TZ = zone;
  try {
    expect(new Date('2026-12-28T00:00:00Z').getHours()).not.toBe(3);
    for (const [utc, time, theme] of cases) {
      expect(nairobiTime(new Date(utc))).toBe(time);
      expect(themeFor(time, null)).toBe(theme);
    }
  } finally {
    if (before === undefined) delete process.env.TZ;
    else process.env.TZ = before;
  }
});

test('a saved choice wins, and a damaged one is ignored', () => {
  expect(themeFor('12:00', 'night')).toBe('night');
  expect(themeFor('00:00', 'day')).toBe('day');
  expect(themeFor('12:00', 'purple')).toBe('day');
});
