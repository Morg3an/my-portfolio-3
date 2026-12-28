# 004: Typed content

**Status:** review
**Depends on:** 001
**Read first:** `docs/content.md`, `docs/copy/` (all files), `docs/architecture.md`

## Goal

All text and facts live in typed files, and a check guards them.

## Build

- Types and data for the site, five projects, experience, education, certificates, skills, story and earlier work
- The content rules in `testing.md`, as unit tests

## Accepted when

- [x] Every fact matches `content.md`, and every sentence matches `copy/`, word for word
- [x] A project without a code link, status or unfinished part fails
- [x] `copyStatus` is `approved` everywhere, as in `copy/` (Morgan approved it on 28 December 2026. This said `draft` before)

## Notes

- Do not improve the wording. If a sentence is wrong or awkward, list it for Morgan

## Handover

Typed content is in `src/content/`. `content.test.ts` checks that every string is in `content.md` or `copy/` word for word, and applies the rules in `testing.md`.

- The portrait's alternative text was only in task 007, so it is now in `copy/story.md` too.
- A project without a code link, status or unfinished part fails the types, and an empty one fails the tests.

## Found along the way

_Other work noticed but not done._
