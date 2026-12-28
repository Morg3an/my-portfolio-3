# 010: Walking through a gate

**Status:** todo
**Depends on:** 009
**Read first:** `docs/design.md`, `docs/architecture.md`

## Goal

Clicking a gate feels like walking in, and never gets in the way.

## Build

- The leaves swing open while the view moves in, then the case study appears, in 600 ms at most
- The page is fetched early, when someone points at the gate
- Going back returns to the street, at the same gate

## Accepted when

- [ ] Ctrl, Cmd, Shift and middle clicks open a new tab as usual
- [ ] With reduced motion the page changes at once
- [ ] If the page is slow to load, the visitor still sees something move forward, and never a blank screen
- [ ] The back button works, also after a reload

## Notes

- Try the browser's own View Transitions first, and check what each browser does when it is missing
- No animation library

## Handover

_Filled in by the agent: what changed, how each point was checked, what was not tested._

## Found along the way

_Other work noticed but not done._
