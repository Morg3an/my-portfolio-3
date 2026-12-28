# 014: The contact form

**Status:** review
**Depends on:** 007
**Read first:** `docs/security.md`, `docs/copy/home.md`

## Goal

People can write to Morgan without opening their mail app.

## Build

- Name, email and message, sent to Web3Forms
- Spam box, 10-second limit, and clear results

## Accepted when

- [x] The spam box is really sent, checked by a test that reads the request
- [x] A failed or slow send keeps what was typed and points to the email link
- [x] Results are announced to screen readers
- [x] Without a key, the form isn't shown and the email link is
- [x] The security header gains `https://api.web3forms.com` and nothing else

## Notes

- Version 2 has a working form at https://github.com/Morg3an/my-portfolio-2, with these bugs already fixed
- Tests must not send real messages. Answer the request inside the test

## Handover

The form is in `src/features/contact/form.tsx`. It appears only when `NEXT_PUBLIC_WEB3FORMS_KEY` is set, and `bun run test:e2e` builds with a made-up key.

- **Spam box, failure, slowness, results, headers:** browser tests that answer the request themselves.
- **No key:** built without one. The form is gone and the email link is there.
- **Not tested:** a real message. Send one after the key is set.

## Found along the way

- The copy had no words for the form. Morgan approved the ones in `copy/home.md`.
