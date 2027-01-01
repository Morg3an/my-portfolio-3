# Architecture

A static Next.js site. Every page is built ahead of time. No server code, database or account. The same tools as Isles of N, so what was learned there carries over.

## Stack

These versions work together in Isles of N as of 24 December 2026. Start from them, then check for newer patch releases.

| Part | Choice | Version |
|---|---|---|
| Packages and scripts | Bun, with `bun.lock` committed and `packageManager` pinned | 1.5 |
| Tool runtime | Node | 22 |
| Framework | Next.js App Router, React | 16.5, 19.3 |
| Language | TypeScript, strict, with `noUncheckedIndexedAccess` | **6.0, not 7** |
| Styles | vanilla-extract | `css` 1.21, `next-plugin` 2.5 |
| Lint | ESLint, `eslint-config-next`, `typescript-eslint` strict | 10.17, 16.5, 8.76 |
| Tests | Vitest, Playwright, axe | 5.1, 1.66, 4.14 |

No animation library, 3D library, state library or icon package. CSS, SVG and a little React are enough.

## Traps already found in Isles of N

- **vanilla-extract and Turbopack.** Next.js 16 builds with Turbopack by default, and the style plugin then stops the build. Use `next dev --webpack` and `next build --webpack`.
- **TypeScript 7.** Stay on 6.0, because of `typescript-eslint`.
- **`bun test` is not `bun run test`.**
- **Next.js writes into `AGENTS.md`.** Set `agentRules: false` and `experimental.agentUpgrade: false` in `next.config.ts`.
- **A new release might be hijacked.** `bunfig.toml` refuses packages less than a week old: `minimumReleaseAge = 604800`.

Isles of N already has working copies of `next.config.ts`, `security-headers.ts`, `eslint.config.ts`, `vitest.config.ts`, `playwright.config.ts` and `ci.yml` at https://github.com/Morg3an/isles-of-n. Take what fits, and leave out the code runner, the import rule and the translation rules.

## Folders

```
src/
  app/          /, /work, /work/[slug], /story, /summary, /writing, not-found, sitemap, robots
  features/     street, opening, case-study, story, summary, contact
  ui/           menu, footer, tokens.css.ts, fonts, theme, first-visit rule
  content/      types.ts, site.ts, projects.ts, experience.ts, certificates.ts, story.ts
  drawings/     gates, matatu, story pictures
public/         CV, portrait, skyline and vine SVGs
```

`features` never import each other. `content` imports nothing but its own types.

## Content

Typed TypeScript objects, not Markdown and not a CMS. Pages read them, so the home page, summary and case studies can never disagree about a status or a date. Adding a project means adding one object and one drawing.

```ts
interface Project {
  slug: 'soloist-hub' | 'censorship-monitor' | 'isles-of-n' | 'localdoor' | 'ticket-exchange';
  name: string;
  sign: string;            // the short name above the gate
  statusShort: string;     // under the gate: "Released"
  statusText: string;      // on the case study: "Released, v1.1.0"
  builtWith: string[];
  code: string;
  summary: string;         // one line for the summary page
  lead: string;
  problem: string;
  decisions: string[];
  found?: string;
  checks: { text: string; href?: string; rest?: string }[];   // rest follows the link
  unfinished: { heading: 'Not solved' | 'Not finished'; text: string };
  note?: string;           // small print, such as "not made by Spotify"
}
```

## Drawings

- **Gates, matatu and story pictures** are small. Make them React components, so they can move and take colours from the tokens.
- **Skylines** have about 600 to 830 shapes each. Keep them out of the page's HTML: they are files in `public/`, about 4 to 7 KB each once compressed, shown as CSS backgrounds so that only the current theme's file loads. A picture like that can't use the page's fonts, so the Garden City sign goes on top as HTML.
- **The vine** is about 7 KB compressed. Also a file.
- The opening's code and pictures load only when it plays. Its first sentence is already in the page, so a first visitor never waits at an empty sky.
- **The share picture**, `src/app/opengraph-image.png`, is a screenshot of the street by day, 1200 by 630. Take a new one when the street changes.

## Theme, motion and first visit

All three must be decided before the first paint, or the page flashes. One small inline script in the layout sets three attributes on `<html>`:

- `data-theme="day"` or `"night"`: a saved choice, or else the time in Nairobi (`Intl.DateTimeFormat` with `Africa/Nairobi`)
- `data-motion="on"` or `"off"`: a saved choice, or else the visitor's own reduced motion setting. Styles ask through `motion()` and scripts through `moves()`, both in `src/ui/motion.ts`, and nothing else may ask the setting directly. Without JavaScript there is no attribute, and `motion()` falls back to the setting
- `data-opening="play"`: only on `/`, with no `#`, when `opening-seen` is not saved. The opening saves it when it appears, so a visit that was too slow for it gets it next time

`dangerouslySetInnerHTML` is allowed here and for the structured data in `src/app/person-data.tsx`, nowhere else. Both are built from our own files and never contain anything from outside, and the structured data has every `<` escaped. Every storage read is wrapped, because storage can be blocked. If it is, use Nairobi time and the visitor's own motion setting, and don't play the opening.

The deciding rules are pure functions with unit tests. The inline script calls the same logic.

## Opening a gate

Every gate is a normal link to its page. With JavaScript and motion allowed, a click plays the swing and then navigates. Next.js fetches the page early, so the swing rarely waits on the network. If it does, the view keeps drifting forward. Clicks with Ctrl, Cmd, Shift or the middle button are left alone.

The move uses the Web Animations API, because View Transitions animate a flat picture of the page and can't swing the leaves in 3D. They only do the last step, the dissolve into the page, through React's `<ViewTransition>` and the `walk` type, so other links still change the page at once. The day and night fade uses them too. A browser without them changes at once.

Two style files may load in either order: the dev server and the production build differ. A style that changes something it got from `shared.css.ts` doubles its selector, `'&&'`, so the order can't decide.

The gate is remembered in the browser's history entry, so Back returns to it. It is forgotten after a reload or the next click, so the visitor's own place counts then.

## The site's address

Set in one place, `src/content/address.ts`, from the main address Vercel gives to every build. Links for sharing, the sitemap and the structured data all use it.

## Performance

| Page | Limit, compressed |
|---|---|
| Home on a return visit, everything | 300 KB |
| Extra for the opening | 60 KB |
| JavaScript on reading pages | What Next.js needs, plus at most 10 KB of ours |

Lighthouse on mobile: 95 or more for performance, and 100 for accessibility.
