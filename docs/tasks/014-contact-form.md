# 014: The contact form

**Status:** todo
**Depends on:** 007
**Read first:** `docs/security.md`, `docs/copy/home.md`

## Goal

People can write to Morgan without opening their mail app.

## Build

- Name, email and message, sent to Web3Forms
- Spam box, 10-second limit, and clear results

## Accepted when

- [ ] The spam box is really sent, checked by a test that reads the request
- [ ] A failed or slow send keeps what was typed and points to the email link
- [ ] Results are announced to screen readers
- [ ] Without a key, the form isn't shown and the email link is
- [ ] The security header gains `https://api.web3forms.com` and nothing else

## Notes

- Version 2 has a working form at https://github.com/Morg3an/my-portfolio-2, with these bugs already fixed
- Tests must not send real messages. Answer the request inside the test

## Handover

_Filled in by the agent: what changed, how each point was checked, what was not tested._

## Found along the way

_Other work noticed but not done._
