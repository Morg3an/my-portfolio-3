# 012: The opening

**Status:** todo
**Depends on:** 010, 011
**Read first:** `docs/design.md` (The opening), `docs/architecture.md` (Theme and first visit), `docs/copy/home.md`

## Goal

A first-time visitor meets Nairobi, and one click brings the morning.

## Build

- The scene, the text, the 17B driving in, the flashing headlight, the hint and `Skip`
- The 500 ms change to the street, timed as in `design.md`
- The first-visit rules, as tested pure functions

## Accepted when

- [ ] Next to the first 9 seconds of the prototype, it feels the same
- [ ] The headlight, `Skip` and Escape all work from the first second
- [ ] It plays once, only on `/`, and never for a link with `#`
- [ ] Focus starts on the headlight and moves to the headline afterwards. A screen reader never reads the page behind it
- [ ] With reduced motion nothing drives, flashes or zooms
- [ ] The lamp never flashes more than three times in any second
- [ ] It adds under 60 KB, loaded only when it plays
- [ ] It works on a phone at 390 px, where the 17B and the headlight stay in view

## Notes

- The hardest task. If the diff grows past 15 minutes of review, split it into scene, rules and change

## Handover

_Filled in by the agent: what changed, how each point was checked, what was not tested._

## Found along the way

_Other work noticed but not done._
