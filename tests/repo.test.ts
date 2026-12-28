import { execFileSync, spawnSync } from 'node:child_process';
import { globSync, readFileSync } from 'node:fs';
import { afterEach, expect, test, vi } from 'vitest';
import config from '../next.config';

afterEach(() => { vi.unstubAllEnvs(); });

const PHONE = /(?<!\d)(?:\+?254[\s().-]*0?|0)[\s().-]*[17](?:[\s().-]?\d){8}(?!\d)/;

const inCi = Boolean(process.env.CI);
const canReadPdf = !spawnSync('pdftotext', ['-v']).error;

// Built from pieces, so no whole number is written down, not even a made-up one.
test.each([['07', '00 000 000'], ['01', '10-000-000'], ['+254', ' 700 000 000'], ['254', '700000000'], ['+254 (0)', '700 000000']])(
  'the phone pattern catches %s%s',
  (start, rest) => expect(start + rest).toMatch(PHONE),
);

test('no phone number in the source or the docs', () => {
  const files = globSync(['src/**/*.{ts,tsx}', 'docs/**/*.md', '*.md']);
  expect(files.length).toBeGreaterThan(20);
  expect(files.filter((file) => PHONE.test(readFileSync(file, 'utf8')))).toEqual([]);
});

// Skipped on a computer without pdftotext (the poppler-utils package). In CI it fails instead.
test.skipIf(!canReadPdf && !inCi)('no phone number and no referee in the CV (needs pdftotext)', () => {
  const cv = execFileSync('pdftotext', ['-layout', 'public/keath-morgan-mulweye-cv.pdf', '-'], { encoding: 'utf8' });
  expect(cv).toContain('Keath Morgan Mulweye');
  expect(cv).not.toMatch(PHONE);
  expect(cv.match(/^.*refer(ee|ence).*$/gim)?.map((line) => line.trim())).toEqual(['Referees available on request.']);
  // Nothing may follow that line, such as a name.
  expect(cv.trim()).toMatch(/Referees available on request\.$/);
});

test('styles live in .css.ts files only', () => {
  expect(globSync('{src,public,tests}/**/*.{css,scss}')).toEqual([]);
});

test.each(['VERCEL_PROJECT_PRODUCTION_URL', 'NEXT_PUBLIC_WEB3FORMS_KEY'])('a live build stops when %s is missing', (missing) => {
  vi.stubEnv('VERCEL_ENV', 'production');
  vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'example.com');
  vi.stubEnv('NEXT_PUBLIC_WEB3FORMS_KEY', 'a-key');
  expect(() => config('phase-production-build')).not.toThrow();
  vi.stubEnv(missing, '');
  expect(() => config('phase-production-build')).toThrow(missing);
});
