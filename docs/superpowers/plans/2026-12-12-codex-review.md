# Codex PR Review Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Commit an `AGENTS.md` that gives Codex the project facts and its review rules, and make `CLAUDE.md` import it and add Claude's triage instructions.

**Architecture:** `AGENTS.md` holds every agent-neutral fact plus `## Code Review Rules`. `CLAUDE.md` is a thin file: the `@AGENTS.md` import line, then Claude-only sections. No code, no workflow.

**Tech Stack:** Markdown, Prettier (`pnpm format:check` covers `*.md` except `CHANGELOG.md` and `.agents/`), `gh` CLI.

**Spec:** `docs/superpowers/specs/2026-12-12-codex-review-design.md`

## Global Constraints

- The review section heading is exactly `## Code Review Rules`; Codex looks for it by name. Use `###` headings for groups inside it.
- `AGENTS.md` is written for any agent: no "Claude Code" or "Codex" in its intro line.
- Project facts appear in `AGENTS.md` only. `CLAUDE.md` must not repeat any of them.
- The `CLAUDE.md` import line is exactly `@AGENTS.md` on a line of its own.
- Both files pass `pnpm format:check`.
- Branch `docs/codex-review` from `master`; `master` is protected, so this lands through a PR.

## Review Focus

- `@AGENTS.md` not loaded by Claude Code (wrong syntax or placement). Expected: a fresh Claude session still knows the commands. Checked in Task 2 Step 3.
- A fact dropped while moving the text. Expected: every line of today's `CLAUDE.md` body appears in `AGENTS.md`. Checked in Task 1 Step 2.
- Rules that duplicate CI (lint, format, types), which would make Codex noisy. Expected: the "Don't flag" list names them. Checked by the reviewer against the spec.
- A fork PR editing `AGENTS.md` to steer Codex. Codex only comments and Claude triages every finding, so the impact is noise, not a merge. No test; the triage section says to check each finding against the code.
- The `+`-path note going stale once Vitest fixes the bug. The note names the version (4.1.6) so a later reader can check.

---

### Task 1: `AGENTS.md`

**Files:**

- Replace: `AGENTS.md` (untracked copy of the old `CLAUDE.md`; nothing in it is missing from the current `CLAUDE.md`)

**Interfaces:**

- Produces: the file `CLAUDE.md` imports in Task 2.

- [ ] **Step 1: Write `AGENTS.md`**

Title `# AGENTS.md`. Intro line: guidance for AI coding agents working in this repository. Then every section of the current `CLAUDE.md` body (Commands, Architecture), unchanged and in the same order. Then `## Code Review Rules` with `### Flag` and `### Don't flag`, worded from the spec's "Code Review Rules" lists. Open the section with one line: Codex posts only P0/P1 findings, so it should flag something only when it would matter to a consumer of the published packages.

- [ ] **Step 2: Check no fact was dropped**

Run: `diff <(git show master:CLAUDE.md | sed -n '5,$p') <(sed -n '5,/^## Code Review Rules/p' AGENTS.md | sed '$d')`
Expected: no output, or only a trailing blank line.

- [ ] **Step 3: Format check**

Run: `pnpm exec prettier --check AGENTS.md`
Expected: `All matched files use Prettier code style!`

### Task 2: `CLAUDE.md`

**Files:**

- Modify: `CLAUDE.md` (whole file)

**Interfaces:**

- Consumes: `AGENTS.md` from Task 1.

- [ ] **Step 1: Rewrite `CLAUDE.md`**

Keep the title and the Claude Code intro line, then `@AGENTS.md`. Then two Claude-only sections:

- `## Codex reviews`: Codex reviews every PR automatically, following `AGENTS.md`'s `## Code Review Rules`. To triage: list its review and line comments with `gh api repos/{owner}/{repo}/pulls/<N>/reviews` and `gh api repos/{owner}/{repo}/pulls/<N>/comments` (Codex's comments come from its GitHub app account). Check each finding against the code. Valid: fix it on the PR branch. Noise: one line on why. Reply on the PR only when the maintainer asks.
- `## Story tests and '+' paths`: `pnpm test:storybook` hangs, silently, when the checkout path contains `+`, as Claude Code worktrees do (`.claude/worktrees/feat+x`). Cause: Vitest 4.1.6 puts the unencoded file path in the iframe URL, so `+` becomes a space. Run from a path without `+`, or read the PR's `ci` job.

- [ ] **Step 2: Format check**

Run: `pnpm exec prettier --check CLAUDE.md`
Expected: `All matched files use Prettier code style!`

- [ ] **Step 3: Check the import loads**

Run: `claude -p "Without reading any files, what command runs the Storybook story tests in this repo? Answer with the command only."` from the repo root.
Expected: `pnpm test:storybook` (this fact is only in `AGENTS.md`, so the answer proves the import loaded).

### Task 3: Ship

- [ ] **Step 1: Full checks**

Run: `pnpm format:check && pnpm lint`
Expected: both pass.

- [ ] **Step 2: Commit and open the PR**

```bash
git add AGENTS.md CLAUDE.md docs/superpowers/specs/2026-12-12-codex-review-design.md docs/superpowers/plans/2026-12-12-codex-review.md
git commit -m "docs: add AGENTS.md with Codex review rules; CLAUDE.md imports it"
git push -u origin docs/codex-review
gh pr create --base master
```

No changeset: no published package changes.
