# 017: Checks and launch

**Status:** review
**Depends on:** every other task
**Read first:** `docs/testing.md`, `docs/security.md`, `docs/roadmap.md`

## Goal

Everything on the launch list passes, and version 2 points here.

## Build

- Run the whole launch list in `testing.md` and write down each result
- Check every project's status and test count against its repo again, and list what changed
- Look at script hashes instead of `'unsafe-inline'`, and report whether it is worth it
- A list of steps for Morgan: the Vercel project, the key, the redirect in version 2, and the links on GitHub, LinkedIn and the CV

## Accepted when

- [ ] Every row of the list has a result, not a guess
- [ ] The redirect keeps version 2's old CV address working, because it has been shared
- [x] Morgan has marked every file in `copy/` as approved

## Notes

- The agent prepares and checks. Morgan deploys

## Handover

### Results, 28 December 2026

| Check | Result |
|---|---|
| Speed | **Passes only when calibrated.** With Lighthouse's normal settings this busy, slow computer gave 64 to 84. With its slowdown set to 1.8 to match the computer: home 92, 99, 98; soloist-hub 94, 98; censorship monitor 99, 99. Confirm with PageSpeed Insights on the preview address |
| Weight | Passes. Home 254 KB on a return visit, 25 KB more for the opening |
| Accessibility | No axe errors. Every page visited by keyboard: everything reached, in order, always with a visible outline. **The visit with a screen reader is still to do** |
| Without JavaScript | Passes, by browser test |
| Links | No dead links found. Medium, Udemy and LinkedIn refuse scripts, so click those three by hand |
| Copy | Every file marked approved |
| People | **Still to do**, by Morgan |

Script hashes: not worth it yet. The reason is in `security.md`.

### Projects, checked against their repos

| Project | The site says | Found |
|---|---|---|
| soloist-hub | v1.1.0, 109 tests | v1.1.0. The code has 99 test functions. The tests were not run |
| Censorship monitor | 118 tests | 118, counted |
| Isles of N | 170 tests, no public version | **396 tests pass, and https://isles-of-n.vercel.app opens** |
| localdoor | 23 tests | 23, counted |
| Pizza API | 20 tests | 20 pass |
| Ticket exchange | No published load test | Still none. Its README still says 100,000+ |

Nothing on the site was changed for these: the copy is approved, so Morgan decides.

### Steps for Morgan

1. In Vercel, import this repo. Under Environment Variables, keep "Automatically expose System Environment Variables" on, because the site's address comes from it. Add the key from step 2 before the first deploy: a live build stops without it.
2. Get a key at https://web3forms.com and add it as `NEXT_PUBLIC_WEB3FORMS_KEY`. Deploy, then send yourself a message.
3. Run PageSpeed Insights on the address, visit once with a screen reader, on a real phone, and in Firefox and Safari.
4. In version 2's `vercel.json`, add this next to `headers`, with the new address in place of `NEW-ADDRESS`:

   ```json
   "redirects": [
     { "source": "/Curriculum(.*)", "destination": "https://NEW-ADDRESS/keath-morgan-mulweye-cv.pdf", "permanent": false },
     { "source": "/(.*)", "destination": "https://NEW-ADDRESS/", "permanent": false }
   ]
   ```

   The old CV address then opens the new CV, which has no phone number or referees in it. Check it: `/Curriculum%20Vitae%20-%20Keath%20Morgan.pdf`.
5. Change the website link on GitHub, on LinkedIn and in the CV.

## Found along the way

- The old CV file stays in version 2's git history, with the phone number and referees. A redirect hides the page, not the history.
- The CV still says "In progress" where the site says "Being built".
