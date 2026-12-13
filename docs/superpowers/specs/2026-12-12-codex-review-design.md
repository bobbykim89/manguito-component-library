# Codex PR review: design

## Intent

The maintainer wants a second opinion on every pull request from a different model (GPT, through Codex) than the one that writes most of the code (Claude). Codex needs a reference for what this library is and what its rules are. Claude then triages each Codex finding: a valid point gets fixed, noise gets a stated reason.

## Approaches

- **Codex's built-in GitHub review (chosen).** The maintainer turns on automatic review for the repo in ChatGPT's Codex settings. Codex reviews every PR, posts line comments marked P0/P1, and reads the `## Code Review Rules` section of `AGENTS.md`. There is no workflow file and no API key, and it runs on the maintainer's ChatGPT plan.
- **`openai/codex-action@v1` workflow.** Runs Codex in GitHub Actions and posts one summary comment. Needs an `OPENAI_API_KEY` secret billed per review, plus a workflow to maintain and secure. Not chosen.

## Goals

- `AGENTS.md`, committed, is the single home for project facts (commands, architecture, conventions) for every agent, plus Codex's `## Code Review Rules`.
- `CLAUDE.md` imports `AGENTS.md` with `@AGENTS.md`, so the two can't drift. It keeps only Claude-specific content: how to triage Codex reviews, and the note that story tests hang when the checkout path contains `+`.

## Non-goals

- No GitHub Actions workflow and no OpenAI secret.
- `.agents/skills/` stays untracked, as the maintainer keeps it.
- Enabling the review in ChatGPT settings is the maintainer's step, not part of this change.

## Anti-goals

- Review rules that make Codex repeat what CI already enforces (lint, formatting, types), which would be noise.
- Two copies of the project facts that drift apart, as the old untracked `AGENTS.md` did.

## Code Review Rules (content decided)

Flag:

- Breaks server rendering: `window`/`document` or other browser globals reached outside `onMounted` or a client guard, or server and browser HTML that differ (hydration mismatch).
- A `v-html` binding whose value doesn't come from `sanitizeHtml` or `useSanitizedHtml`.
- Accessibility regressions: ARIA attributes, keyboard support, focus management.
- A public API change in a published package (`src/components/*`) without a matching changeset, or with the wrong bump.
- New uses of deprecated APIs: `vToggle`, `vCollapse`, `generateClassLegacy`, `observeVisibleAttr`.
- Breaks of the prop-naming conventions.
- Changed behaviour with no test.

Don't flag:

- Formatting or lint (Prettier and ESLint run in CI).
- Quality of story or demo code under `src/stories/`.
- Wording in docs.
- Colour contrast (consumers choose colours).
- Generated files: `CHANGELOG.md`, `dist/`, `pnpm-lock.yaml`.

## Claude's triage (content decided)

- Fetch Codex's review and line comments on the PR with `gh`.
- Check each finding against the code before deciding.
- Valid: fix it on the PR branch. Noise: say why in one line.
- Reply on the PR only when the maintainer asks.

## Left to the builder

- Exact wording and section order of both files.
- The `gh` commands for fetching Codex's comments.
