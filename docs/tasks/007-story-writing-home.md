# 007: Story, writing and a plain home page

**Status:** review
**Depends on:** 003, 004
**Read first:** `docs/copy/story.md`, `docs/copy/home.md`, `docs/copy/work.md`, `docs/design.md`

## Goal

Every page exists. The site could launch today, without the show.

## Build

- `/story`, with the drawings, the portrait in its gate and the certificates
- `/writing`
- `/`, with the headline, the five projects as simple coloured cards, and contact

## Accepted when

- [x] The story reads as a normal column on a phone, and scrolls sideways on wide screens by wheel, touch and keyboard
- [x] The portrait has the alternative text `Illustrated portrait of Morgan`
- [x] Every page passes axe in both themes

## Notes

- **Pause after this task.** Morgan puts the site on a preview address, reads all the copy aloud and approves it
- Keep the home page's markup ready for the street: a list of links

## Handover

The story pictures are React components in `src/drawings/story.tsx`. The row scrolls by itself for touch and keyboard, and `belt.tsx` adds the mouse wheel. At either end of the row, the page scrolls on. The home page's gates are a plain list of links, ready for the street.

- **Scrolling:** browser tests for the wheel, the arrow keys and the column on a phone.
- **Portrait text and axe:** browser tests, in both themes.
- **Not tested:** touch on a real phone or tablet, and Firefox or Safari.
- **Next:** Morgan previews the site and reads the copy aloud before task 008.

## Found along the way

- At night the line of soil under the story pictures is very dark on the dark page. The colour is the one in `design.md`. Worth a look in task 011.
- The CV file still says "In progress" where the site says "Being built".
