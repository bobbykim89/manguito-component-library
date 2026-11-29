# mcl-collapse accessibility fixes (#137) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the 3 audit findings in #137: `MclCollapseA`'s heading wraps its trigger button, `MclCollapseB` gets an opt-in heading, and the tab-slot story toggle becomes a real button, with stories at `a11y: 'error'`.

**Architecture:** `MclCollapseA` renders `<component :is="titleLevel">` around its existing button, with the title classes on an inner `<span>`. `MclCollapseB` wraps its button in a heading only when `titleLevel` is set, via a tiny functional wrapper so the unset DOM is unchanged.

**Tech Stack:** Vue 3.5, Tailwind v4, Vitest + VTU (jsdom and node, `@mcl/test-utils/ssr`), Storybook 10 play tests in Chromium.

**Spec:** `docs/superpowers/specs/2026-11-29-mcl-collapse-a11y-design.md`

## Global Constraints

- The look and mouse behaviour don't change in either component.
- `MclCollapseA.titleLevel?: HeadingLevel`, default `'h3'`. `MclCollapseB.titleLevel?: HeadingLevel`, no default.
- `MclCollapseB` with `titleLevel` unset: DOM exactly as today (no heading, no wrapper).
- Only the trigger button goes inside the heading; `MclCollapseA`'s `tab` slot stays outside it.
- The buttons keep their id (`${collapseId}-trigger`), `type="button"`, `aria-expanded`, `aria-controls`, click handler and classes.
- Story toggle copy: `aria-label="Mark as done"`.
- Changeset: `@bobbykim/mcl-collapse` **minor**, no publish-together note.
- Commits use conventional messages ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- `pnpm lint`, `pnpm format:check`, `pnpm typecheck` pass.

## Review Focus

1. Hydration with the new heading wrapper (A always, B with `titleLevel` set) gives no warnings. Pinned in Tasks 1 and 2.
2. The panel's `aria-labelledby` still resolves to the button, whose name is the title. Pinned in Task 1 (button text equals title; id unchanged).
3. `MclCollapseB` unset: the root's first element child is still the `<button>`. Pinned in Task 2.
4. A click on `MclCollapseA`'s `tab` slot content must not toggle the panel (the slot stays outside the heading and its `@click.stop` wrapper stays). Pinned in Task 3's story test.
5. Inside an `AccordionGroup`, the heading wrapper must not break the existing accordion tests. Covered by the existing tests in both files staying green.

---

### Task 1: `MclCollapseA` heading wraps the button

**Files:**

- Modify: `src/components/mcl-collapse/lib/mcl-collapse-a/MclCollapseA.vue`
- Test: `src/components/mcl-collapse/lib/mcl-collapse-a/MclCollapseA.test.ts` (append)
- Test: `src/components/mcl-collapse/lib/mcl-collapse-a/MclCollapseA.server.test.ts` (append)

**Interfaces:**

- Produces: prop `titleLevel?: HeadingLevel` (default `'h3'`).

- [ ] **Step 1: Write the failing tests.** In `MclCollapseA.test.ts`, a new `describe('MclCollapseA accessibility (#137)')` using VTU `mount` (props `{ collapseId: 'c1', title: 'TITLE-TEXT' }`):
  - `it('wraps the trigger button in an h3 by default')`: `w.find('h3 > button#c1-trigger').exists()`; the button's `aria-expanded` is `'false'`, `aria-controls` is `'c1'`; `w.find('button h3').exists() === false`.
  - `it('renders the heading at titleLevel')`: `titleLevel: 'h2'` → `h2 > button#c1-trigger` exists, no `h3`.
  - `it('keeps the title classes on a span inside the button')`: `button > span` text `'TITLE-TEXT'`; its classes include `generateClass.h3Variant({ size: 'sm' })` and `generateClass.textColorVariant({ color: 'dark-3' })` (split on spaces; each class present).
  - `it('keeps the tab slot outside the heading')`: with `slots: { tab: '<button id="tab-btn">x</button>' }`, `#tab-btn` exists and `h3 #tab-btn` does not.
  - `it('hydrates with a custom titleLevel with no warnings')`: `hydrate` with `titleLevel: 'h4'` → `warnings` `[]`.

  In `MclCollapseA.server.test.ts`: `it('server html wraps the trigger button in the heading')` → html matches `/<h3[^>]*>\s*<button[^>]*id="c1-trigger"/` and does not match `/<button[^>]*>[\s\S]*<h3/`.

- [ ] **Step 2: Run to verify they fail**

Run: `pnpm vitest run src/components/mcl-collapse`
Expected: FAIL on the new structure tests; "keeps the tab slot outside the heading" may pass (existing behaviour; a pin). Existing tests pass.

- [ ] **Step 3: Implement in `MclCollapseA.vue`.** Import `HeadingLevel`; add `titleLevel` with default `'h3'`. Replace the `<button>…<h3>…</h3></button>` with `<component :is="titleLevel" class="flex flex-1"><button …same attrs/classes, plus w-full…><span :class="getTitleClass(titleSize, titleColor)">{{ title }}</span></button></component>`.

- [ ] **Step 4: Run to verify they pass**

Run: `pnpm vitest run src/components/mcl-collapse`
Expected: PASS, including the existing hydration and accordion tests.

- [ ] **Step 5: Commit**

```bash
git add src/components/mcl-collapse/lib/mcl-collapse-a
git commit -m "fix(mcl-collapse): MclCollapseA heading wraps the trigger button, titleLevel (#137)"
```

### Task 2: `MclCollapseB` opt-in heading

**Files:**

- Modify: `src/components/mcl-collapse/lib/mcl-collapse-b/MclCollapseB.vue`
- Test: `src/components/mcl-collapse/lib/mcl-collapse-b/MclCollapseB.test.ts` (append)
- Test: `src/components/mcl-collapse/lib/mcl-collapse-b/MclCollapseB.server.test.ts` (append)

**Interfaces:**

- Produces: prop `titleLevel?: HeadingLevel` (no default).

- [ ] **Step 1: Write the failing tests** (`describe('MclCollapseB accessibility (#137)')`, props `{ collapseId: 'c1', title: 'TITLE-TEXT' }`):
  - `it('renders no heading and no wrapper when titleLevel is unset')`: no `h1`–`h4`; the root element's `firstElementChild` is `button#c1-trigger`. (Passes before the change: a pin for the anti-goal.)
  - `it('wraps the trigger button in the heading when titleLevel is set')`: `titleLevel: 'h2'` → `h2 > button#c1-trigger` exists; the root's first element child is the `h2`; button `aria-expanded` `'false'`, `aria-controls` `'c1'`; button text contains `'TITLE-TEXT'`.
  - `it('hydrates with titleLevel set with no warnings')`: `hydrate` with `titleLevel: 'h3'` → `warnings` `[]`.
  - Server: `it('server html wraps the trigger button when titleLevel is set')` → `/<h2[^>]*>\s*<button[^>]*id="c1-trigger"/`.

- [ ] **Step 2: Run to verify they fail**

Run: `pnpm vitest run src/components/mcl-collapse`
Expected: FAIL on the `titleLevel` set tests; the unset pin passes.

- [ ] **Step 3: Implement in `MclCollapseB.vue`.** Import `HeadingLevel`; add `titleLevel?: HeadingLevel`. Wrap the `<button>` in a local functional component `HeadingWrap` (props `level?: HeadingLevel`; renders `h(level, { class: 'w-full' }, slots.default())` when `level` is set, otherwise `slots.default()`), defined in the SFC's `<script setup>`.

- [ ] **Step 4: Run to verify they pass**

Run: `pnpm vitest run src/components/mcl-collapse`
Expected: PASS, all tests.

- [ ] **Step 5: Commit**

```bash
git add src/components/mcl-collapse/lib/mcl-collapse-b
git commit -m "fix(mcl-collapse): MclCollapseB opt-in titleLevel heading around the trigger (#137)"
```

### Task 3: Stories, docs, changeset

**Files:**

- Modify: `src/stories/components/mcl-collapse/collapse-a/CollapseATabSlotExample.vue`
- Modify: `src/stories/components/mcl-collapse/collapse-a/collapseA.stories.ts`
- Modify: `src/stories/components/mcl-collapse/collapse-b/collapseB.stories.ts`
- Modify: `src/stories/components/mcl-collapse/MclCollapseA.mdx`, `MclCollapseB.mdx`
- Create: `.changeset/mcl-collapse-a11y.md`

**Interfaces:**

- Consumes: `titleLevel` on both components (Tasks 1–2).

- [ ] **Step 1: Write the story tests.**
  - Both `meta`: `parameters: { a11y: { test: 'error' } }`; a `titleLevel` control (`headingLevelControllers`): A `defaultValue: 'h3'` and `titleLevel: 'h3'` in args; B no default, description "unset: no heading".
  - `MclCollapseA Keyboard` (from `MclCollapseAExample`): `canvas.getByRole('heading', { level: 3, name: <the story title> })` contains `getByRole('button', { name: <title> })`; focus the button, press Enter, `aria-expanded` becomes `'true'`.
  - `MclCollapseA Tab Slot Keyboard` (the tab-slot example story): Tab from the trigger reaches `getByRole('button', { name: 'Mark as done' })`; it has `aria-pressed="false"`; Space → `'true'`; the trigger's `aria-expanded` stays `'false'`.
  - `MclCollapseB With Heading` (args `titleLevel: 'h2'`): the `h2` contains the trigger button.

- [ ] **Step 2: Fix the story toggle** in `CollapseATabSlotExample.vue`: the `<div @click>` becomes `<button type="button" :aria-pressed="headSlotToggle" aria-label="Mark as done" …same classes, plus focus-visible:mcl-focus-ring>`; the SVG gets `aria-hidden="true" focusable="false"`.

- [ ] **Step 3: Verify RED** by running the new stories against the pre-change files (`git show 7013b0d:<path>` for `MclCollapseA.vue`, `MclCollapseB.vue` and `CollapseATabSlotExample.vue`), expecting each new story to fail; then restore HEAD's files.

Run: `pnpm test:storybook src/stories/components/mcl-collapse`
Expected: with HEAD's files, PASS (all collapse stories, axe at error).

- [ ] **Step 4: Docs and changeset.**
  - MDX: an Accessibility section. A: the heading wraps the trigger (accordion pattern), `titleLevel` default `h3`, pick the level that fits the page outline. B: `titleLevel` is opt-in; set it when items are sections of the page (e.g. an FAQ).
  - `.changeset/mcl-collapse-a11y.md`, `'@bobbykim/mcl-collapse': minor`: A's heading now wraps the trigger button and the title text sits in a `<span>` inside it (Changes: DOM); new `titleLevel` on A (default `'h3'`) and on B (opt-in). Look unchanged.

- [ ] **Step 5: Verify**

Run: `pnpm test && pnpm test:storybook && pnpm lint && pnpm format:check && pnpm typecheck`
Expected: all exit 0.

- [ ] **Step 6: Commit**

```bash
git add src/stories/components/mcl-collapse .changeset/mcl-collapse-a11y.md
git commit -m "test(stories): mcl-collapse a11y error level, heading and keyboard stories, story toggle button, docs and changeset (#137)"
```
