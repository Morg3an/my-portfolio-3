import nextVitals from 'eslint-config-next/core-web-vitals';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

const message = 'Text must never become HTML. See rule 6 in AGENTS.md.';
const htmlSinks = '/^(innerHTML|outerHTML|insertAdjacentHTML|setHTMLUnsafe|createContextualFragment|srcdoc)$/';
const noHtmlSinks = [
  { selector: 'JSXAttribute[name.name="srcDoc"]', message },
  { selector: `MemberExpression[property.name=${htmlSinks}]`, message },
  { selector: `MemberExpression[property.value=${htmlSinks}]`, message },
  { selector: "MemberExpression[object.name='document'][property.name=/^write(ln)?$/]", message },
  { selector: "MemberExpression[object.property.name='document'][property.name=/^write(ln)?$/]", message },
];

export default defineConfig(
  globalIgnores(['.next/', '_reference/', 'next-env.d.ts', 'playwright-report/', 'test-results/']),
  nextVitals,
  // Strict bans `any`, `@ts-ignore` and non-null `!`.
  tseslint.configs.strict,
  {
    // A comment in the code cannot switch a rule off. Real exceptions go in this file.
    linterOptions: { noInlineConfig: true },
    rules: {
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'no-restricted-syntax': [
        'error',
        ...noHtmlSinks,
        { selector: 'JSXAttribute[name.name="dangerouslySetInnerHTML"]', message },
        { selector: "Property[key.name='dangerouslySetInnerHTML']", message },
        { selector: "Property[key.value='dangerouslySetInnerHTML']", message },
      ],
    },
  },
  {
    // The two allowed uses, both fixed text of our own: the script that runs before the first paint, and the data for search engines.
    files: ['src/ui/theme-script.tsx', 'src/app/person-data.tsx'],
    rules: { 'no-restricted-syntax': ['error', ...noHtmlSinks] },
  },
  {
    files: ['**/*.{js,jsx,mjs,cjs}'],
    rules: {
      'no-restricted-syntax': ['error', { selector: 'Program', message: 'All source is TypeScript. See rule 5 in AGENTS.md.' }],
    },
  },
);
