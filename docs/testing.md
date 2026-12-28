# Testing

Small on purpose. Test what can break without anyone noticing.

| Kind | Tool | Covers | Runs in |
|---|---|---|---|
| Types and lint | `tsc`, ESLint | Everything | `bun run check` |
| Unit | Vitest | Theme by Nairobi time, first-visit rules, content rules, contrast of the tokens, private details | `bun run check` |
| Browser | Playwright | The list below, in Chromium | `bun run test:e2e` |

## Content rules

- Every project has a code link, a status and an unfinished part.
- Every job and certificate matches its own row in `content.md`, and every project its own section in `copy/case-studies.md`, so a true fact can't end up in the wrong place.
- No text in `src/content/` contains "currently" or "now" about a job.
- Forbidden words fail the check: `100,000`, `happy clients`, `years of experience`, `demo.com`, `lorem`.
- Nothing shaped like a Kenyan phone number in `src/`, `docs/`, `README.md` or the CV's text. See Privacy in `security.md`.

## Browser tests

- Every page loads with no console errors, sends the exact headers, and passes axe in both themes.
- From the home page, each gate opens the right page: by mouse, by keyboard, and with JavaScript off.
- The opening plays once, can be skipped with the button and with Escape, never plays on another page, and stands still with reduced motion.
- No request goes to another site.
- The home page doesn't jump on a phone while it loads.
- The summary prints on one A4 page.
- The home page works at 320 px wide with no sideways scrolling of the whole page.

## Before launch

| Check | Must pass |
|---|---|
| Speed | Lighthouse performance 95 or more on mobile, for home and one case study |
| Weight | The limits in `architecture.md` |
| Accessibility | No axe errors, plus one full visit by keyboard and one with a screen reader |
| Without JavaScript | Every page readable, every gate a working link |
| Links | None dead, none pointing to a placeholder |
| Copy | Every file in `copy/` marked approved by Morgan |
| People | One developer, one recruiter and one friend who doesn't code each find three facts without help |
