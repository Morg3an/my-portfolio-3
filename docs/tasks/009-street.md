# 009: The street

**Status:** review
**Depends on:** 008
**Read first:** `docs/design.md`, `docs/architecture.md`

## Goal

The home page becomes the street from the video.

## Build

- Sky, pale skyline, wall, coping, ground and the bougainvillea
- The five gates in a row, and a snapping row on phones
- The headline and introduction on the sky, and contact below the street

## Accepted when

- [x] Matches the stills `04` and `09` at 1920 and 390 px, and looks right at 768 and 1280 px
- [x] The headline passes 4.5:1 over the darkest part of the skyline
- [x] The tops of KICC, Britam Tower and Times Tower are visible at 1280 px and up
- [x] The page itself never scrolls sideways
- [x] Home stays under 300 KB

## Notes

- The skyline is a file in an `<img>`, not 600 shapes in the page
- Contact at the end uses the copy under `My door is open.`

## Handover

The street is in `src/features/street/`. Every size in it is a share of the window's width, so it keeps its proportions.

- **Look:** compared with stills 04 and 09 at 1920 and 390 px, and looked at 768 and 1280 px.
- **Sideways scrolling and jumping:** browser tests.
- **Weight:** a return visit to home is 254 KB. The limit is 300 KB.
- **Not tested:** real phones.

## Found along the way

- The skylines are CSS backgrounds instead of `<img>`, so that only the current theme's file loads. `architecture.md` says so now.
