# 008: One gate

**Status:** review
**Depends on:** 007
**Read first:** `docs/design.md`, `docs/architecture.md`

## Goal

A gate that looks welded and painted, and reacts when someone reaches for it.

## Build

- A gate component: sign, posts, two leaves, ironwork, light behind, status on the ground
- The five ironwork drawings from `_reference/drawings/`
- Cracks open on pointing and on focus, and stays still with reduced motion
- The gate strip on case study pages

## Accepted when

- [x] Next to the still `04-street-hover.jpg`, it is hard to tell them apart
- [x] The whole gate is one link, named after the project and its status
- [x] It works with JavaScript off
- [x] White lettering on localdoor passes 4.5:1

## Notes

- Both leaves show halves of the same drawing
- Use CSS 3D transforms. No canvas

## Handover

The gate is in `src/features/street/gate.tsx` and `gate.css.ts`, and the five drawings are in `src/drawings/gates.tsx`. Opening and closing is only CSS. The case study pages use the same drawing for their strip.

- **Look:** compared with still 04 by eye.
- **Link and JavaScript off:** browser tests.
- **Contrast:** unit test in `palette.test.ts`.
- **Not tested:** Firefox and Safari, which draw 3D in their own way.

## Found along the way

- The leaves of localdoor use the lighter steel from the video. The sign uses the darker one.
