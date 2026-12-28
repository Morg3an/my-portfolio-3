# 006: Case studies and the work page

**Status:** review
**Depends on:** 003, 004
**Read first:** `docs/copy/case-studies.md`, `docs/copy/work.md`, `docs/design.md`

## Goal

Five pages that show how Morgan thinks, and one that lists everything.

## Build

- `/work/[slug]` for the five projects, built ahead of time
- The layout from `design.md`: gate strip, title, lead, facts at the side, four parts
- A link to the next project at the end
- `/work`, with the five and the earlier work

## Accepted when

- [x] All six pages match the copy
- [x] The unfinished part is as easy to find as the rest
- [x] Reading text stays under 70 characters a line
- [x] An unknown address gives the not-found page

## Notes

- Leave a marked space for the figures in task 015, but nothing a visitor can see
- The gate strip can be a plain coloured band until task 008

## Handover

`src/features/case-study/` is one layout for all five, built ahead of time. The last project links back to the first. The gate strip is a ribbed band in the gate's colour until task 008.

- **Copy:** the content test compares every sentence.
- **Unfinished part:** same heading size and place in the flow as the other parts.
- **Line length:** measured in Chromium at 1280 px on every page.
- **Unknown address:** a browser test gets a 404 and the not-found page.
- The place for task 015's figures is a code comment, so visitors see nothing.

## Found along the way

_Other work noticed but not done._
