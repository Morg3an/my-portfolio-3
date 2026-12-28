# 010: Walking through a gate

**Status:** review
**Depends on:** 009
**Read first:** `docs/design.md`, `docs/architecture.md`

## Goal

Clicking a gate feels like walking in, and never gets in the way.

## Build

- The leaves swing open while the view moves in, then the case study appears, in 600 ms at most
- The page is fetched early, when someone points at the gate
- Going back returns to the street, at the same gate

## Accepted when

- [x] Ctrl, Cmd, Shift and middle clicks open a new tab as usual
- [x] With reduced motion the page changes at once
- [x] If the page is slow to load, the visitor still sees something move forward, and never a blank screen
- [x] The back button works, also after a reload

## Notes

- Try the browser's own View Transitions first, and check what each browser does when it is missing
- No animation library

## Handover

The walk is in `src/features/street/gate-link.tsx`. The leaves swing for 450 ms while the view moves in, then the page changes. View Transitions were not used: they animate a flat picture of the page, so the leaves couldn't swing.

- **New tabs:** Ctrl, Shift and middle click tried in Chromium. Cmd was not, because it needs a Mac.
- **Slow page:** held back for 3.5 seconds. The view keeps drifting forward and the screen is never blank.
- **Back, also after a reload:** returns to the same gate. The first has a browser test, the second was tried by script.
- **Reduced motion:** browser test.

## Found along the way

- Nothing.
