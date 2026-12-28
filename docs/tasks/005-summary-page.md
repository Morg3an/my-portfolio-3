# 005: The summary page

**Status:** review
**Depends on:** 003, 004
**Read first:** `docs/copy/summary.md`, `docs/product.md`

## Goal

A recruiter with one minute gets everything from one page, on screen or on paper.

## Build

- `/summary`, with the role, five projects, experience, education, skills and certificates
- `Download CV` and `Email Morgan`, near the top
- A print style in black on white, without the menu or footer

## Accepted when

- [x] It prints on one A4 page, checked by a browser test
- [x] The CV opens, and downloads as `Keath Morgan Mulweye CV.pdf`
- [x] Each project links to its page

## Notes

- This page is never cut. It ships first

## Handover

`src/features/summary/`. The email address is also written out, because paper has no buttons.

- **One A4 page:** a browser test makes the PDF and counts its pages.
- **CV:** a browser test opens it, downloads it and checks the file name.
- **Links:** a browser test opens every link inside the site.
- **Not tested:** a real printer, or printing from Firefox or Safari.

## Found along the way

_Other work noticed but not done._
