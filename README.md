# my-portfolio-3

The portfolio of Keath Morgan Mulweye, a full-stack developer in Nairobi. The home page is a Nairobi street with five painted steel gates, one per project. Open a gate to read how that project was built, what was checked, and what isn't finished.

![The home page by day: a Nairobi street with painted steel gates under the city skyline](src/app/opengraph-image.png)

**Status:** built, and being checked for launch. See [task 017](docs/tasks/017-launch.md).

## What is on the site

| Page | Address | What it holds |
|---|---|---|
| Home | `/` | The street and the contact form. The first visit starts with a short opening that can be skipped |
| Work | `/work` | All five projects, then earlier work |
| Case study | `/work/[slug]` | One page per project: the problem, the decisions, the checks and what is unfinished |
| Story | `/story` | How Morgan started, work and certificates |
| In a hurry? | `/summary` | One page that prints on a single A4 sheet, with the CV |
| Writing | `/writing` | Links to published articles |

## The five gates

| Project | Status | Code |
|---|---|---|
| soloist-hub | Released, v1.1.0 | [soloist-hub](https://github.com/Morg3an/soloist-hub) |
| Kenya censorship monitor | First findings published | [grpc-telemetry-monorepo](https://github.com/Morg3an/grpc-telemetry-monorepo) |
| Isles of N | Being built | [isles-of-n](https://github.com/Morg3an/isles-of-n) |
| localdoor | Released, v0.2.0 | [localdoor](https://github.com/Morg3an/localdoor) |
| Ticket exchange | Prototype | [high-throughput-ticket-exchange](https://github.com/Morg3an/high-throughput-ticket-exchange) |

## How it is made

- **Static.** Next.js builds every page ahead of time. There is no server code, database or account.
- **TypeScript only.** React for the pages, and vanilla-extract for the styles.
- **No animation library.** The gates, the matatu and the skyline are SVG, moved by CSS and the browser's own animations.
- **Day and night.** The site follows the time in Nairobi until a visitor chooses.
- **Works without the show.** Every page can be read, and every gate is a working link, with JavaScript off, by keyboard, and with reduced motion on.
- **Private.** No analytics, cookies or trackers. The only request to another site is the contact form, when a visitor sends it.

## Run it

Needs [Bun](https://bun.sh) 1.5 and Node 22 or later.

```bash
git clone https://github.com/Morg3an/my-portfolio-3.git
cd my-portfolio-3
bun ci
bun run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `bun ci` | Installs exactly what `bun.lock` says |
| `bun run dev` | Starts the local server |
| `bun run check` | Types, lint and unit tests |
| `bun run build` | Production build |
| `bun run test:e2e` | Production build, then browser tests |

The browser tests need Chromium once: `bunx playwright install chromium`. The check on the CV's text needs `pdftotext`, from `poppler-utils`.

### Settings

The contact form only shows when it has a key from [Web3Forms](https://web3forms.com). Copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_WEB3FORMS_KEY`. Everything else works without it, but a live build on Vercel stops if the key is missing.

## Where things are

| Path | Holds |
|---|---|
| `src/app/` | Routes |
| `src/features/` | One folder per part: street, opening, case study, story, summary, contact |
| `src/content/` | Every visible fact, as typed data |
| `src/drawings/` | SVG drawings as React components |
| `src/ui/` | Shared components, colours, fonts and the day or night theme |
| `tests/` | Browser tests, and checks on the repo itself |
| `docs/` | Design, architecture, security, decisions and tasks |

## Working on it

Start with [AGENTS.md](AGENTS.md), which holds the working rules for people and coding agents alike, then the [docs index](docs/README.md). The reasons behind the choices are in [decisions.md](docs/decisions.md), and the security notes in [security.md](docs/security.md).

## Licence

The code is [MIT](LICENSE). The text, portrait and drawings are all rights reserved.
