import { expect, test } from 'vitest';
import { playsOpening } from './first-visit';

test('the opening plays on the first visit to the home page only', () => {
  expect(playsOpening('/', '', null)).toBe(true);
  expect(playsOpening('/', '', '1')).toBe(false);
  expect(playsOpening('/', '#contact', null)).toBe(false);
  expect(playsOpening('/work', '', null)).toBe(false);
});
