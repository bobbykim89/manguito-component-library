# mcl-container accessibility fix (#138) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let `MclContainerB` consumers mark its background image decorative with `image-alt=""` (hidden from assistive tech instead of an unnamed `role="img"`), with tests and stories at `a11y: 'error'`.

**Architecture:** A computed trimmed `imageAlt` drives three bindings on the image `<div>`: `role`, `aria-label` and `aria-hidden`. The package gains a Vitest project.

**Tech Stack:** Vue 3.5, Vitest + VTU (jsdom and node, `@mcl/test-utils/ssr`), Storybook 10 with axe in Chromium.

**Spec:** `docs/superpowers/specs/2026-11-29-mcl-container-a11y-design.md`

## Global Constraints

- `imageAlt: string` stays required.
- Non-empty (after trim): `role="img"`, `aria-label="<trimmed>"`, no `aria-hidden`. Empty or whitespace: no `role`, no `aria-label`, `aria-hidden="true"`.
- No change to the look, parallax or layout; `MclContainerA` untouched.
- Changeset: `@bobbykim/mcl-container` **patch**.
- Commits use conventional messages ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- `pnpm lint`, `pnpm format:check`, `pnpm typecheck` pass.

## Review Focus

1. `imageAlt` with surrounding spaces (`'  Gardener  '`) is exposed trimmed. Pinned in Task 1.
2. Whitespace-only `imageAlt` is hidden, not an unnamed image. Pinned in Task 1.
3. Server HTML matches the client for both cases (no hydration mismatch). Pinned in Task 1 (server test plus a hydrate test).
4. The image `<div>` keeps its classes, so the parallax look is unchanged. Pinned in Task 1 (class list asserted).
5. `MclContainerA`'s stories pass axe at `'error'` without code changes. Pinned in Task 2's story run.

---

### Task 1: Test setup and the decorative image

**Files:**

- Create: `src/components/mcl-container/vitest.config.ts` (copy of `src/components/mcl-hero/vitest.config.ts` with `name: 'mcl-container'`)
- Modify: `src/components/mcl-container/package.json` (scripts `"test": "vitest run"`, `"test:watch": "vitest"` after `build`)
- Modify: `vitest.config.ts` (add `'./src/components/mcl-container',` after `mcl-hero`)
- Modify: `CLAUDE.md` (add `mcl-container` to the end of the `pnpm test` package list)
- Modify: `src/components/mcl-container/lib/mcl-container-b/MclContainerB.vue`
- Create: `src/components/mcl-container/lib/mcl-container-b/MclContainerB.test.ts`
- Create: `src/components/mcl-container/lib/mcl-container-b/MclContainerB.server.test.ts`

**Interfaces:**

- Produces: no API change. DOM contract for Task 2: the image is `section .bg-image`.

- [ ] **Step 1: Write the failing tests** (`describe('MclContainerB accessibility (#138)')`, base props `{ imageSource: '/img.jpg', imageAlt: 'A gardener', title: 'Garden' }`, image = `w.find('.bg-image')`):
  - `it('exposes a described image as role img with its label')`: `role` `'img'`, `aria-label` `'A gardener'`, no `aria-hidden`; classes include `bg-image`, `bg-cover`, `bg-fixed`.
  - `it('trims the description')`: `imageAlt: '  A gardener  '` → `aria-label` `'A gardener'`.
  - `it('hides a decorative image')`: for `imageAlt` `''` and `'   '`: no `role`, no `aria-label`, `aria-hidden` `'true'`.
  - `it('hydrates with no warnings for a decorative image')`: `hydrate` with `imageAlt: ''` → `warnings` `[]`.
  - Server: `it('server html hides a decorative image')`: `imageAlt: ''` → the `.bg-image` div tag contains `aria-hidden="true"` and neither `role=` nor `aria-label=`; `it('server html labels a described image')`: tag contains `role="img"` and `aria-label="A gardener"`.

- [ ] **Step 2: Run to verify they fail**

Run: `pnpm vitest run src/components/mcl-container`
Expected: FAIL on trim, decorative and decorative-server tests; the described-image tests pass (existing behaviour, pins).

- [ ] **Step 3: Implement in `MclContainerB.vue`.** `const imageAltText = computed(() => props.imageAlt?.trim() ?? '')`; on the image div: `:role="imageAltText ? 'img' : undefined"`, `:aria-label="imageAltText || undefined"`, `:aria-hidden="imageAltText ? undefined : 'true'"`.

- [ ] **Step 4: Run to verify they pass**

Run: `pnpm vitest run src/components/mcl-container`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add vitest.config.ts CLAUDE.md src/components/mcl-container
git commit -m "fix(mcl-container): MclContainerB decorative image with empty imageAlt; add mcl-container tests (#138)"
```

### Task 2: Stories, docs, changeset

**Files:**

- Modify: `src/stories/sections/mcl-container/mcl-container-a/containerA.stories.ts`, `src/stories/sections/mcl-container/mcl-container-b/containerB.stories.ts`
- Modify: `src/stories/sections/mcl-container/MclContainerB.mdx`
- Create: `.changeset/mcl-container-a11y.md`

**Interfaces:**

- Consumes: Task 1's behaviour.

- [ ] **Step 1: Stories.** Both `meta`: `parameters: { a11y: { test: 'error' } }`. In B: the `imageAlt` control description says `""` marks the image decorative; a new `MclContainerBDecorativeImage` story (`...MclContainerBExample`, `name: 'MclContainerB Decorative Image'`, `args: { imageAlt: '' }`) with a play test: `canvasElement.querySelector('.bg-image')` has `aria-hidden="true"` and no `role`.

- [ ] **Step 2: Verify RED** with `MclContainerB.vue` from `36f3af9` checked out: the new story fails (axe `role-img-alt` and the play assertion); restore HEAD's file.

Run: `pnpm test:storybook src/stories/sections/mcl-container`
Expected: with HEAD's component, PASS (all container stories, axe at error).

- [ ] **Step 3: Docs and changeset.** `MclContainerB.mdx` Accessibility section: describe an informative image in `imageAlt` (a few words); pass `image-alt=""` for a decorative one, which hides it from screen readers; a whitespace-only value counts as empty. `.changeset/mcl-container-a11y.md`: `'@bobbykim/mcl-container': patch`, "An empty or whitespace-only `imageAlt` on `MclContainerB` now marks the background image decorative (`aria-hidden`) instead of exposing an unnamed image; a description is trimmed."

- [ ] **Step 4: Verify**

Run: `pnpm test && pnpm test:storybook && pnpm lint && pnpm format:check && pnpm typecheck`
Expected: all exit 0.

- [ ] **Step 5: Commit**

```bash
git add src/stories/sections/mcl-container .changeset/mcl-container-a11y.md
git commit -m "test(stories): mcl-container a11y error level, decorative image story, docs and changeset (#138)"
```
