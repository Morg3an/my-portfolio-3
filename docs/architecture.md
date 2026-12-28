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
  ui/           layout, menu, footer, buttons, tokens.css.ts, fonts.ts, theme
  content/      types.ts, site.ts, projects.ts, experience.ts, certificates.ts, story.ts
  drawings/     gates, matatu, story pictures
public/         CV, portrait, skyline SVGs, share image
```

`features` never import each other. `content` imports nothing but its own types.

## Content

Typed TypeScript objects, not Markdown and not a CMS. Pages read them, so the home page, summary and case studies can never disagree about a status or a date. Adding a project means adding one object and one drawing.

```ts
interface Project {
  slug: 'soloist-hub' | 'censorship-monitor' | 'isles-of-n' | 'localdoor' | 'ticket-exchange';
  name: string;
  sign: string;            // the short name above the gate
  status: 'released' | 'findings-published' | 'being-built' | 'prototype';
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
  copyStatus: 'draft' | 'approved';   // only Morgan writes 'approved'
}
```

## Drawings

- **Gates, matatu and story pictures** are small. Make them React components, so they can move and take colours from the tokens.
- **Skylines** have about 600 to 830 shapes each. Keep them out of the page's HTML: serve them as files from `public/` in an `<img alt="">`, about 4 to 7 KB each once compressed. An SVG in an `<img>` can't use the page's fonts, so the Garden City sign goes on top as HTML, or as drawn letter shapes.
- **The vine** is about 7 KB compressed. Also a file.
- Load the opening's pictures only when the opening will play.

## Theme and first visit

Both must be decided before the first paint, or the page flashes. One small inline script in the layout sets two attributes on `<html>`:

- `data-theme="day"` or `"night"`: a saved choice, or else the time in Nairobi (`Intl.DateTimeFormat` with `Africa/Nairobi`)
- `data-opening="play"`: only on `/`, with no `#`, when `opening-seen` is not saved

This is the one place where `dangerouslySetInnerHTML` is allowed. It is a fixed string that never contains anything from outside. Every storage read is wrapped, because storage can be blocked. If it is, use Nairobi time and don't play the opening.

The deciding rules are pure functions with unit tests. The inline script calls the same logic.

## Opening a gate

Every gate is a normal link to its page. With JavaScript and motion allowed, a click plays the swing and then navigates. The page is prefetched when someone points at the gate, so the swing never waits on the network. Clicks with Ctrl, Cmd, Shift or the middle button are left alone.

## Performance

| Page | Limit, compressed |
|---|---|
| Home on a return visit, everything | 300 KB |
| Extra for the opening | 60 KB |
| JavaScript on reading pages | What Next.js needs, plus at most 10 KB of ours |

Lighthouse on mobile: 95 or more for performance, and 100 for accessibility.
