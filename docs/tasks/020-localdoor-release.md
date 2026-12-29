# 020: localdoor is released

**Status:** review
**Depends on:** 015
**Read first:** `docs/content.md`, `docs/copy/case-studies.md`, `docs/design.md`

## Goal

The site and the CV say what localdoor v0.1.0 does, and its case study has a figure that shows it.

## Build

- The new status, checks and limits, in the copy and on the site
- A figure: localdoor knocks on two doors and passes a third, and each door gets a verdict
- The CV says the same as the site about localdoor, soloist-hub and Isles of N

## Accepted when

- [x] No page and no line of the CV says that localdoor is being built
- [x] The figure makes sense with reduced motion, without JavaScript, and in words
- [x] It plays once and fits at 390 and 1280 px, by day and by night
- [x] The CV has two pages, no phone number and no referee

## Handover

- The facts come from localdoor's README, release page and code, on 29 December 2026.
- 54 is the number of Go test functions in the code. They were not run here, because they need a newer Go. GitHub's checks passed on the released commit.
- The CV is made from the Word file in `_reference/cv`, which has the same changes.
- Not tested: a real screen reader, Safari, a real phone.
