# 001: Project setup and CI

**Status:** review
**Depends on:** nothing
**Read first:** `docs/architecture.md`, `docs/security.md`, `docs/testing.md`

## Goal

An empty but complete project: every command in `AGENTS.md` works, and CI runs them.

## Build

- Next.js, React, TypeScript and vanilla-extract, installed with Bun, at the versions in `architecture.md`
- Scripts: `dev`, `build`, `start`, `typecheck`, `lint`, `test`, `check`, `test:e2e`
- Lint rules for `any`, `@ts-ignore`, non-null `!`, unsafe HTML and `.js` files, taken from Isles of N
- The headers from `security.md`, in `next.config.ts`
- `bunfig.toml`, `.env.example`, a fuller `README.md` and an MIT `LICENSE` that covers code only (decision 30)
- A GitHub Actions workflow on `push` to `main` and `pull_request`, read-only, with pinned actions
- The private-details test from `testing.md`, which must already cover `docs/` and the CV in `public/`

## Accepted when

- [x] `bun ci`, `check`, `build` and `test:e2e` pass from a clean copy
- [x] A browser test checks the exact production headers, with no `unsafe-eval`
- [x] A deliberate `any` and a deliberate made-up Kenyan phone number each fail `check`. Both are then removed
- [x] No `.js` or `.css` file and no `package-lock.json` in the repo
- [x] `.claude/` and `_reference/` don't show in `git status`

## Notes

- The folder already holds docs and `public/` files, so write the config by hand. Do not run a project generator over it
- Reading the CV's text in a test needs a tool. If that means a new package, ask first, or check it with `pdftotext` when it is installed and say when it was skipped

## Handover

Config is written by hand from the Isles of N versions, with Next.js 16.5.3. All commands work, and CI runs them read-only with pinned actions.

- **Clean copy:** `bun ci`, `check` and `test:e2e` (which builds first) pass from a copy holding only the files git would take.
- **Headers:** `tests/e2e/pages.spec.ts` holds the policy written out in full and compares it on every page.
- **Deliberate mistakes:** an `any` failed lint, and a made-up phone number in a doc failed the unit tests. Both were made in a scratch copy, never here.
- **CV text:** read with `pdftotext`, no new package. CI installs it.
- **Not tested:** the CI workflow itself. It first runs on the first push.
- Bun blocks one package's install script. Nothing needs it, so it stays blocked.

## Found along the way

_Other work noticed but not done._
