# 011: Night on the street

**Status:** review
**Depends on:** 009
**Read first:** `docs/design.md`

## Goal

After dark in Nairobi, the lamps come on.

## Build

- The night colours for the street, the lit skyline, a lamp over each gate and warm light in the gaps
- A 600 ms fade when someone switches

## Accepted when

- [x] Matches the still `10-night-contact.jpg`
- [x] Status text on the ground stays readable
- [x] The page opens in the right state, with no flash

## Notes

- The vine darkens too

## Handover

Lamps and light are in `gate.css.ts`, and the fade is in `theme-button.tsx`. The fade uses the browser's View Transitions. A browser without them changes at once.

- **Look:** compared with still 10 by eye.
- **Contrast:** unit test.
- **No flash:** browser test.

## Found along the way

- The soil line under the story pictures is still very dark at night, as noted in task 007. It is a matter of taste, so it waits for Morgan.
