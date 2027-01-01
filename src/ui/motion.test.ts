import { expect, test } from 'vitest';
import { motionFor } from './motion';

test('motion follows the visitor, unless they chose here', () => {
  expect(motionFor(true, null)).toBe('off');
  expect(motionFor(false, null)).toBe('on');
  expect(motionFor(true, 'on')).toBe('on');
  expect(motionFor(false, 'off')).toBe('off');
  expect(motionFor(true, 'purple')).toBe('off');
});
