# 018: Closer to the video

**Status:** review
**Depends on:** 010, 011, 012, 015
**Read first:** `docs/design.md`, `docs/architecture.md`

## Goal

The moments people remember from the video look and move like it, without an animation library.

## Build

- A case study layout that is the same on the dev server and in production
- Walking in, about 1 second with a dissolve, and the way back out
- Both figures: larger, with a gate that swings, a request that bounces back and a number that counts up
- The night ending: the gates open one by one at the contact section, and the form stays
- The opening: nine cars, and a matatu that shakes as it drives

## Accepted when

- [x] The soloist-hub figure has the same size on the dev server and in production
- [x] Only a walk through a gate dissolves. Going back starts with the gate open and closes it
- [x] The gates open at night and stay shut by day
- [x] With reduced motion nothing swings, zooms or counts

## Handover

- The layout bug came from two style files with rules of equal weight, which the dev server loads in the other order. The rules that must win now use `'&&'`.
- The walk is in `gate-link.tsx`. On a slow page the view keeps drifting in the doorway until the page arrives.
- Checked in Chromium only, at 1280 and 390 px. Not checked: Firefox, Safari, a real phone.

## Found along the way

- The video's day to night takes 2.3 seconds and ours 600 ms. Left as it is.
- The video puts one line under each figure. The same texts are further down our pages, in their own parts.
