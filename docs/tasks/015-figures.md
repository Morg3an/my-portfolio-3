# 015: Two figures that explain themselves

**Status:** review
**Depends on:** 006
**Read first:** `docs/copy/case-studies.md`, `docs/design.md`

## Goal

Two case studies let the visitor find the answer.

## Build

- soloist-hub: `play, with a key` passes through a gate, and `play, no key` is turned away
- Censorship monitor: Kenya's bar at 19 times, and a button that adds the whole world at 21 times

## Accepted when

- [x] Both make sense with reduced motion, by keyboard, and to a screen reader
- [x] Both match the stills `05` and `06`
- [x] The chart starts at zero, and its title says what is measured

## Notes

- Plain HTML, CSS and SVG. No chart library
- Use only the numbers in `content.md`

## Handover

The numbers and words are in `src/content/figures.ts`, and the figures are in `src/features/case-study/`. The bars start at zero and stand at 19 to 21.

- **Reduced motion, keyboard, JavaScript off:** browser tests.
- **Look:** compared with stills 05 and 06, at 1280 and 390 px, by day and by night.
- **Not tested:** a real screen reader.

## Found along the way

- The words inside the figures came from the stills and were not in `copy/`. They are in `copy/case-studies.md` now, for Morgan to read.
