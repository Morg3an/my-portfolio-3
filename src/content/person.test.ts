import { expect, test } from 'vitest';
import { jsonForScript } from './person';

test('text cannot end the script element, and reads the same afterwards', () => {
  const text = '</script><script>alert(1)</script><!--';
  expect(jsonForScript({ text })).not.toContain('<');
  expect(JSON.parse(jsonForScript({ text }))).toEqual({ text });
});
