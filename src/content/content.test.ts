import { globSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { certificates } from './certificates';
import { education, experience, skills } from './experience';
import * as figures from './figures';
import { projects } from './projects';
import * as site from './site';
import { chapters, story } from './story';

// Without the Markdown, so a sentence reads the same in both places.
const read = (file: string) => readFileSync(file, 'utf8').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 $2 $1').replace(/[*`]/g, '');

const docs = [...globSync('docs/copy/*.md'), 'docs/content.md'].map(read).join('\n');

// Not text a visitor reads, or an address on this site.
const CODES = ['slug', 'copyStatus', 'drawing', 'fileName', 'rest'];

function texts(value: unknown, key = ''): string[] {
  if (typeof value === 'string') return CODES.includes(key) || value.startsWith('/') ? [] : [value];
  if (Array.isArray(value)) return value.flatMap((item) => texts(item, key));
  return Object.entries(value as object).flatMap(([name, item]) => texts(item, name));
}

const all = { ...site, figures, projects, experience, education, skills, certificates, story, chapters };

test('every fact and sentence is in docs/content.md or docs/copy/, word for word', () => {
  const found = texts(all);
  expect(found.length).toBeGreaterThan(150);
  expect(found.filter((text) => !docs.includes(text))).toEqual([]);
});

test('a sentence that continues after a link matches too', () => {
  const rests = [...projects.flatMap((project) => project.checks), site.olderPortfolios].flatMap(({ rest }) => rest ?? []);
  expect(rests).toHaveLength(3);
  expect(rests.filter((rest) => !docs.includes(rest))).toEqual([]);
});

test('each job and certificate matches its own row in docs/content.md', () => {
  const rows = [
    ...experience.map(({ dates, place, role, did }) => `| ${dates} | ${place}, ${role} | ${did}`),
    ...certificates.map(({ name, from, date, href }) => `| ${name} | ${from} | ${date} | ${href} |`),
  ];
  expect(rows.filter((row) => !docs.includes(row))).toEqual([]);
});

test.each(projects)('$slug matches its own section and rows in docs/copy/', (project) => {
  const { name, sign, statusShort, statusText, builtWith, code, summary, lead, problem, decisions, found, checks, unfinished, note } = project;
  const section = read('docs/copy/case-studies.md').split('\n---\n').find((part) => part.includes(`\n## ${name}\n`));
  const facts = [
    `Status: ${statusText}. Built with: ${builtWith.join(', ')}. Code: ${code}\n`,
    `The problem. ${problem}\n`,
    ...(found ? [`What I found. ${found}\n`] : []),
    `${unfinished.heading}. ${unfinished.text}`,
    ...decisions.map((text) => `- ${text}\n`),
    ...checks.map(({ text, href, rest = '' }) => `- ${href ? `${text} ${href} ${text}` : text}${rest}\n`),
    lead,
    note ?? '',
  ];
  expect(facts.filter((fact) => !section?.includes(fact))).toEqual([]);
  expect(read('docs/copy/home.md')).toContain(`| ${sign} | ${statusShort} |`);
  expect(read('docs/copy/summary.md')).toContain(`| ${sign} | ${summary} |`);
});

test('the five projects are in gate order', () => {
  expect(projects.map(({ slug }) => slug)).toEqual(['soloist-hub', 'censorship-monitor', 'isles-of-n', 'localdoor', 'ticket-exchange']);
});

test.each(projects)('$slug has a code link, a status and an unfinished part', (project) => {
  expect(project.code).toMatch(/^https:\/\/github\.com\/Morg3an\/[\w-]+$/);
  expect(project.statusShort.trim()).not.toBe('');
  expect(project.statusText.startsWith(project.statusShort)).toBe(true);
  expect(project.unfinished.text.trim()).not.toBe('');
  expect(project.checks).not.toEqual([]);
});

test('no job is written about as if it goes on today', () => {
  expect(JSON.stringify([experience, chapters])).not.toMatch(/\b(currently|now)\b/i);
});

test('no forbidden words', () => {
  expect(JSON.stringify(all)).not.toMatch(/100,000|happy clients|years of experience|demo\.com|lorem/i);
});
