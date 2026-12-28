# 016: Sharing and search

**Status:** review
**Depends on:** 009
**Read first:** `docs/copy/home.md`, `docs/architecture.md`

## Goal

A link to the site looks good anywhere it is pasted.

## Build

- Titles, descriptions and canonical addresses for every page
- A share picture of the street, 1200 by 630, and an icon
- `sitemap` and `robots`
- Structured data for a person, with only facts from `content.md`

## Accepted when

- [x] Each case study has its own title and description
- [x] The share picture is under 300 KB and still readable when small
- [x] The site address is set in one place

## Notes

- The picture can be a photo of the finished street, taken by a script
- Structured data goes in as JSON. Escape `<`, and ask before using unsafe HTML for it

## Handover

The address is set in `src/content/address.ts`. The share picture is a screenshot of the street, 118 KB. Structured data comes from `src/content/person.ts`, with a test for the escaping.

- **Titles, descriptions, addresses, picture:** browser test.
- **Not tested:** how a link looks in WhatsApp, LinkedIn and X. That needs the real address.

## Found along the way

- Rule 6 in `AGENTS.md` still names only the theme script as an exception. Morgan allowed this one too, see decision 35.
