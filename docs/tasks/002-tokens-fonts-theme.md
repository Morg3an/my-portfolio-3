# 002: Colours, fonts and day or night

**Status:** review
**Depends on:** 001
**Read first:** `docs/design.md`, `docs/architecture.md`

## Goal

Every colour and font comes from one place, and the site knows whether it is day or night in Nairobi before the first paint.

## Build

- `tokens.css.ts` with the day and night colours, the gate colours, type sizes and spacing
- Both fonts through `next/font/local`, with their licence files kept beside them
- Pure functions: Nairobi time to theme, and a saved choice over that
- The small inline script that sets `data-theme`, and a button that shows the time in Nairobi, switches the theme and remembers it

## Accepted when

- [x] Unit tests cover 06:29, 06:30, 18:29, 18:30 and midnight in Nairobi, from a computer in another time zone
- [x] A unit test checks every text and background pair against the contrast rules in `design.md`
- [x] Reloading at night never flashes white
- [x] It works with storage blocked

## Notes

- `dangerouslySetInnerHTML` is allowed for the inline script. The one other place is the search data in `src/app/person-data.tsx`, added in task 016
- Night starts at 18:30, which is close to sunset in Nairobi all year

## Handover

`src/ui/palette.ts` holds every colour, and `tokens.css.ts` turns them into CSS variables. The two rules in `theme.ts` are tested, and the same functions are printed into the inline script.

- **Times and contrast:** unit tests.
- **No white flash:** a browser test reads the theme at the moment `<body>` first exists, with the computer set to Los Angeles, and again after a reload with a saved choice.
- **Blocked storage:** a browser test makes storage throw. The button still works for that visit.
- With JavaScript off the site is always day, and the button is hidden. Paper is always day.

## Found along the way

_Other work noticed but not done._
