# 013: Sound and replay

**Status:** todo
**Depends on:** 012
**Read first:** `docs/design.md` (The opening), `docs/copy/home.md`

## Goal

The matatu can hoot, and can take you round again.

## Build

- The sound button, off on every visit
- The hoot, made with the Web Audio API
- The small 17B at the end of the street, which replays the opening

## Accepted when

- [ ] Nothing makes a sound until the button is pressed
- [ ] The button says what it will do, and tells screen readers whether sound is on
- [ ] The small 17B is a button named `Play the opening again`, at least 44 px high to touch
- [ ] On a phone it sits at the end of the row of gates
- [ ] Replay works with reduced motion, as the still picture

## Handover

_Filled in by the agent: what changed, how each point was checked, what was not tested._

## Found along the way

_Other work noticed but not done._
