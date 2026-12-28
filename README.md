# my-portfolio-3

The portfolio of Keath Morgan Mulweye, a full-stack developer in Nairobi: a street of painted steel gates, one per project.

**Status:** every page exists. The street, the opening and the contact form come next: see the [roadmap](docs/roadmap.md).

## Run it

Needs [Bun](https://bun.sh) 1.5 and Node 22 or later.

```bash
bun ci              # install exactly what bun.lock says
bun run dev         # local server at http://localhost:3000
bun run check       # types, lint and unit tests
bun run build       # production build
bun run test:e2e    # production build, then browser tests
```

The browser tests need Chromium once: `bunx playwright install chromium`. The check on the CV's text needs `pdftotext`, from `poppler-utils`.

## Licence

The code is [MIT](LICENSE). The text, portrait and drawings are all rights reserved.

## Working on it

Start with [AGENTS.md](AGENTS.md), which holds the working rules for people and coding agents alike, then the [docs index](docs/README.md).
