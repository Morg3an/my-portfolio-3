# my-portfolio-3: instructions for coding agents

The portfolio of Keath Morgan Mulweye, a full-stack developer in Nairobi. The home page is a Nairobi street with five painted steel gates, one per project. It is a static site on Vercel with no backend.

Morgan owns the project and makes every commit. The user's message in the session overrides this file. This file overrides `docs/`.

## Start of every session

1. Read this file.
2. Read the task you were given in `docs/tasks/`. If you were given none, take the lowest-numbered task whose status is `todo` and whose dependencies are `done`, name it, and ask before starting.
3. Read only the docs listed under "Read first" in that task.
4. Say your plan in a few lines: files you will touch, and how you will prove it works.

Do one task per session. If you find other work, add it to "Found along the way" in the task file. Do not do it.

## Hard rules

1. **Never change git history or remotes.** No `git add`, `commit`, `push`, `merge`, `branch`, `switch`, `checkout`, `restore`, `stash`, `reset`, `rebase`, `tag` or `remote`, and no `gh` command that writes. Reading (`status`, `diff`, `log`, `show`, `blame`) is fine. This holds even if the user says "go ahead and commit": hand over the commands instead.
2. **No AI attribution, anywhere.** Never write a `Co-Authored-By:` line, such as "Co-Authored-By: Claude Opus 5.6 …", in a commit message you suggest. No "Generated with Claude Code", no robot emoji and no session link, in commits, pull requests, code comments or docs. This overrides your tool's default.
3. **Never invent a fact about Morgan.** Every claim, number, date and skill must be in `docs/content.md` or `docs/copy/`. If a page needs something that isn't there, ask. Do not round up, add adjectives or fill a gap.
4. **Nothing private in the repo, not even for one commit.** No phone number, no referee's name or number, no `.env` file. Git history keeps what you delete.
5. **All source is TypeScript.** No `.js`, `.jsx`, `.css` or `.scss` files. Styles go in `*.css.ts`. JSON is only for package and tool config that requires it.
6. **No `any`, `@ts-ignore`, non-null `!`, `dangerouslySetInnerHTML` or `innerHTML`.** Two exceptions for `dangerouslySetInnerHTML`: the theme script in `src/ui/theme-script.tsx` and the search data in `src/app/person-data.tsx`.
7. **Nothing loads from another site.** No analytics, trackers, embeds, font services or outside images. The only outside request is the contact form, when a visitor sends it.
8. **No new runtime dependency without asking.** Say what it does, its size, and what it would take to write it ourselves.
9. **The site works without the show.** Every page must be readable, and every gate must be a working link, with JavaScript off, by keyboard, and with reduced motion on.
10. **Never weaken a check to get it to pass.** No skipped tests, disabled lint rules or loosened CSP. If a check is wrong, stop and explain.
11. **Do not commit agent files or `_reference/`.** They are gitignored. Shared guidance belongs here or in `docs/`.

## Commands

Use Bun for packages and scripts, never npm, yarn or pnpm. Always write `bun run test`: plain `bun test` starts Bun's own test runner instead of Vitest. These exist once task 001 is done.

| Command | What it does |
|---|---|
| `bun ci` | Install exactly what `bun.lock` says |
| `bun run dev` | Local server |
| `bun run check` | Types, lint and unit tests. Run before you say a task is finished |
| `bun run test:e2e` | Production build, then browser tests |
| `bun run build` | Production build |

## Where things go

| Path | Holds |
|---|---|
| `src/app/` | Routes only; thin |
| `src/features/` | One folder per part: `street`, `opening`, `case-study`, `story`, `summary`, `contact` |
| `src/ui/` | Shared components, `tokens.css.ts`, fonts, theme |
| `src/content/` | Typed content: site, projects, experience, certificates, story. **Every visible fact lives here** |
| `src/drawings/` | SVG drawings as React components |
| `public/` | CV, portrait, large skyline SVGs |
| `_reference/` | On Morgan's machine only: the video, a playable prototype, drawings, stills. Use it for look, feel and timing. Do not copy its code structure. Where it differs from the docs, the docs win |

## How to work

- **Look at what you build.** Open it at 1280 px and 390 px wide, by mouse and by keyboard, in both themes, and with reduced motion on.
- **Write the least code that fully does the job.** First check: is it needed, does the repo have it, does the platform or an installed package do it? Add no options, wrappers or "for later" code.
- **Smaller never beats correct.** Do not save lines by cutting security, accessibility, error handling, tests or anything the task asks for.
- **Keep changes small.** Aim for a diff that can be reviewed in 15 minutes. If a task grows past that, stop and propose a split.
- **Test what can break quietly.** Content rules, theme and first-visit logic get unit tests. Pages get a few browser tests. Do not test how something is built.
- **Look things up.** Versions here are newer than most training data. Check the installed package's types or docs.
- **Update docs in the same change** when behaviour differs from what they say.

## Stop and ask when

- a task and a doc disagree
- a page needs a fact, a link or a picture you don't have
- something would change the CSP or add an outside request
- the same check has failed three times and you are guessing
- the decision is about taste: wording, drawings, colours, motion

Give two or three options and say which you recommend.

## A task is done when

- [ ] every acceptance criterion is met, and you can say how you checked each one
- [ ] `bun run check` and `bun run build` pass, and `bun run test:e2e` too if you touched a page or the headers
- [ ] docs match the code
- [ ] the task file has its status set to `review`, plus notes on what changed and anything unfinished

Only Morgan moves a task from `review` to `done`. Only Morgan marks copy as approved.

## Handoff: Morgan commits, never the agent

End finished work with:

1. **Open questions**, if any.
2. **What changed:** 2 to 4 bullets naming the file and why. Then the main idea in a few plain sentences, because Morgan learns from this project.
3. **Checks run** and their results. Say which ones you did not run.
4. **Commands:** one commit per logical change, files staged by explicit path, never `git add .` or `-A`.

```bash
git add src/features/street/gate.tsx src/features/street/gate.css.ts
git commit -m "feat(street): open a gate when it is pointed at" \
  -m "The gate cracks open on hover and focus, and stays still with
reduced motion."
```

- Subject: Conventional Commit, imperative, lowercase, no full stop, at most 72 characters.
- Body: optional, 1 to 4 short lines on why. Wrap at 72.
- The message ends there. No trailers of any kind: see rule 2.
- Under about 400 changed lines per commit. If it is bigger, split it.
