# 012: The opening

**Status:** review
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
- [x] The headlight, `Skip` and Escape all work from the first second
- [x] It plays once, only on `/`, and never for a link with `#`
- [x] Focus starts on the headlight and moves to the headline afterwards. A screen reader never reads the page behind it
- [x] With reduced motion nothing drives, flashes or zooms
- [x] The lamp never flashes more than three times in any second
- [x] It adds under 60 KB, loaded only when it plays
- [x] It works on a phone at 390 px, where the 17B and the headlight stay in view

## Notes

- The hardest task. If the diff grows past 15 minutes of review, split it into scene, rules and change

## Handover

The opening is in `src/features/opening/`, and the rule for when it plays is in `src/ui/first-visit.ts`. It is a modal `<dialog>`, so the browser itself keeps keyboards and screen readers away from the page behind it. If its files can't load, the street shows itself.

Its first sentence is in the page itself. Before that, a first visitor on a phone waited 3.5 seconds for words. Now it is 0.9.

- **Ways out, playing once, `#`, reduced motion:** unit and browser tests.
- **Flashes:** two soft pulses, then a rest, every 1.3 seconds.
- **Weight:** 25 KB more than a return visit. The limit is 60 KB.
- **Look:** checked at 320, 390, 768, 844, 1280 and 1920 px.
- **Left for Morgan:** the first point. Only you can say whether it feels the same as the prototype.
- **Not tested:** a real screen reader.

## Found along the way

- Morgan decided that it always ends in the morning. See decision 33.
