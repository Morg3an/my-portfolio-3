# Security

A security-minded developer's site will be inspected by people who know how. There is little here to steal, so the risks are a leaked private detail, a careless header, a bad dependency and spam.

## Headers, on every page

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.web3forms.com; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

- `'unsafe-inline'` for scripts is a known compromise: Next.js puts inline scripts in its static pages. We make up for it by never building HTML from outside text. Hashes were looked at in task 017 and are not worth it yet: each page has its own 10 to 18 inline scripts and they change with every build, so a script would have to write a separate header for each page after each build, and one missed hash breaks that page. The site shows no text from visitors or other sites, so there is little for them to stop. Look again if that changes.
- `'unsafe-eval'` may appear on the development server only. A test checks production.
- `https://api.web3forms.com` is there for the contact form, and is the only other site a page may talk to.

## Privacy

- No analytics, cookies or trackers, so there is no banner.
- Saved in the visitor's browser: the theme choice, the motion choice and whether they have seen the opening. Nothing else.
- **No phone number and no referee details, ever.** Version 2 published both, and they stayed in its git history. A test searches `src/`, `docs/`, `README.md` and the CV's text for anything shaped like a Kenyan phone number, and checks that the CV's referee line says only `Referees available on request`. Never write a referee's name in the test itself: this repo is public.
- The email address is public on purpose.

## The contact form

- Web3Forms, called from the browser. Its access key is made to be public, but keep it in `NEXT_PUBLIC_WEB3FORMS_KEY` so it can be changed. List it in `.env.example`.
- A plain email link is always there, and works when the form doesn't.
- The hidden spam box must really be sent. In version 2 it never was.
- Time out after 10 seconds, and say that the message may have arrived. Keep what the visitor typed if sending fails, and lock the boxes while it sends, so no words are lost. Refuse a name or message of only spaces. Announce the result to screen readers. Never show technical errors.

## Dependencies

- Ask before adding a runtime package.
- `bun ci` and `bun audit --prod --audit-level=high` in CI. A finding fails the build.
- Bun blocks packages' install scripts. Do not run `bun pm trust` without asking.
- CI tokens are read-only, the trigger is `pull_request` and never `pull_request_target`, and actions are pinned to a commit.

## Links

Links to other sites open in the same tab and need no `target`. If one ever needs a new tab, add `rel="noopener noreferrer"`.
