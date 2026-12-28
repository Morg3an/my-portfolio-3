# 013: Sound and replay

**Status:** review
**Depends on:** 012
**Read first:** `docs/design.md` (The opening), `docs/copy/home.md`

## Goal

The matatu can hoot, and can take you round again.

## Build

- The sound button, off on every visit
- The hoot, made with the Web Audio API
- The small 17B at the end of the street, which replays the opening

## Accepted when

- [x] Nothing makes a sound until the button is pressed
- [x] The button says what it will do, and tells screen readers whether sound is on
- [x] The small 17B is a button named `Play the opening again`, at least 44 px high to touch
- [x] On a phone it sits at the end of the row of gates
- [x] Replay works with reduced motion, as the still picture

## Handover

The hoot is in `hoot.ts` and the small 17B is in `replay.tsx`.

- **Silent until asked, replay, touch size:** browser tests and a look at 390 px.
- **Not tested:** the hoot by ear. Compare it with `_reference/drawings/hoot.wav`.

## Found along the way

- The approved words are `Sound off` and `Sound on`, which say how it is, not what a click will do. The button is therefore a switch, which screen readers announce as on or off.
