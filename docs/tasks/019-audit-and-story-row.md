# 019: Audit fixes and a moving story row

**Status:** review
**Depends on:** 017, 018
**Read first:** `docs/design.md`, `docs/copy/story.md`

## Goal

The nine findings of the audit are fixed, and the story row moves by itself without holding up the page.

## Build

- The nine fixes: scrolling when scripts are blocked, the count that screen readers heard, two test numbers, the Isles of N words, a live build that stops when a setting is missing, rule 6, and three things removed
- The story row drifts to the end and back. It rests under the mouse or keyboard, and for 3 seconds after it was used. A button stops it for good
- A red slider under the row, and the mouse can pull the row by its pictures. The words can still be selected. The mouse wheel scrolls the page

## Accepted when

- [x] With every script file blocked, the home page scrolls
- [x] Screen readers get "19 times", with no "0" in it
- [x] A live build without the form key or the address stops with a message
- [x] The wheel over the story row moves the page and not the row
- [x] The row stands still with reduced motion, and is a column on a phone

## Handover

- soloist-hub: all its Go tests were run. 99 pass, so the site says 99.
- Isles of N: 400 tests pass. The site is online, but its islands say "no lessons yet" or "locked". The audit was wrong to call that a version to play.
- The slider is the browser's own scroll bar. Firefox may hide it until the row is moved, depending on the computer's settings.
- Checked in Chromium only. Not checked: Firefox, Safari, a real screen reader, a tablet.

## Found along the way

- The axe test for `/work/soloist-hub` sometimes fails, because it can run while the labels of the figure are still fading in. It should wait for the figure to finish first.
