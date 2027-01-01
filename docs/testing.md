# Testing

Small on purpose. Test what can break without anyone noticing.

| Kind | Tool | Covers | Runs in |
|---|---|---|---|
| Types and lint | `tsc`, ESLint | Everything | `bun run check` |
| Unit | Vitest | Theme by Nairobi time, first-visit rules, content rules, contrast of the tokens, the structured data, private details | `bun run check` |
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
- Back returns to the same gate, also after Forward. A second click during the walk changes nothing, and a reload stays where the visitor is.
- The street still comes when the opening's files can't be loaded. A visit too slow for the opening gets it the next time.
- The contact form really sends its spam box, keeps the text when sending fails or is slow, doesn't say "not sent" when it can't know, takes no new words while it sends, refuses only spaces, and announces the result. The tests answer the request themselves and never send a real message.
- The motion button turns motion on for a visitor with reduced motion, and off for one without, and the choice outlasts a reload.
- All three figures work by keyboard, with reduced motion and with JavaScript off.
- Every page has its own title, description, address and share picture.
- No request goes to another site.
- The home page doesn't jump on a phone while it loads.
- The story row drifts, rests while it is used, stops with its button, can be pulled by its pictures, never takes the mouse wheel, and asks for no frames when it can't move or be seen.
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

Lighthouse slows the processor down by 4, which is meant for a fast computer. If it warns that yours is slow, use its [calibration](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md#cpu-throttling), or measure the preview address with PageSpeed Insights. The results of the last run are in [task 017](tasks/017-launch.md).
