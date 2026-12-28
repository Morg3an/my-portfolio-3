# 003: Page shell

**Status:** review
**Depends on:** 002
**Read first:** `docs/design.md`, `docs/product.md`

## Goal

Every page shares one menu, footer and layout that work everywhere.

## Build

- Skip link, header with the name and menu, main area, footer
- Links and buttons with clear hover and focus styles
- A phone menu that closes when a link is tapped, when Escape is pressed and when focus leaves it
- A not-found page: `This door isn't here.` with a link home

## Accepted when

- [x] Works by keyboard, at 320 px and at 200% zoom, in both themes
- [x] The current page is marked in the menu for screen readers
- [x] No axe errors

## Notes

- If the menu fits on a phone without hiding it, don't hide it

## Handover

The header, footer and skip link are in `src/app/layout.tsx` and `src/ui/`. The menu wraps on a phone and is never hidden, so there is no phone menu to open or close.

- **Checked:** no sideways scrolling at 320 px and at 640 px (a 1280 px window at 200%), skip link, `aria-current` and axe in both themes, all by browser tests. Looked at in screenshots at 1280, 390 and 320 px.
- **Not tested:** a screen reader.
- **Wording that isn't in `copy/`:** the skip link, `Back to the home page`, `Next project`, and "switch between day and night", which only screen readers hear. Morgan to confirm.

## Found along the way

_Other work noticed but not done._
