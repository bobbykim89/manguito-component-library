# Sanitize HTML before `v-html` Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every consumer string rendered with `v-html` in the `mcl-*` packages is cleaned first, through one `sanitizeHtml` function and a `useSanitizedHtml` composable in `manguito-theme`.

**Architecture:** `sanitizeHtml(html, profile)` in `manguito-theme/lib/util` wraps the existing `isomorphic-dompurify` dependency with two per-call configs (`inline`, `rich`) and no global DOMPurify state. `useSanitizedHtml` in `manguito-theme/lib/composables` is a `computed` over it. Components keep `v-html` and bind the cleaned value; arrays use a `computed` that maps with `sanitizeHtml`.

**Tech Stack:** Vue 3.5, TypeScript, `isomorphic-dompurify` ^3.12.0 (dompurify 3.4.2), Vitest (jsdom + node), `@vue/test-utils`, `@mcl/test-utils/ssr`, Storybook MDX, Changesets.

**Spec:** `docs/superpowers/specs/2026-12-12-sanitize-html-design.md`

## Global Constraints

- No new dependencies in any package; use `isomorphic-dompurify` already in `manguito-theme`.
- Never call `DOMPurify.addHook`, `setConfig`, `removeHook(s)` or `clearConfig`: all configuration is the per-call config object.
- `inline` allowed tags: `b`, `strong`, `i`, `em`, `u`, `s`, `small`, `mark`, `sub`, `sup`, `abbr`, `code`, `span`, `br`. Allowed attributes: `class`, plus `title` on `abbr` only. `ALLOW_DATA_ATTR: false`, `ALLOW_ARIA_ATTR: false`. Removed tags keep their text.
- `rich`: `USE_PROFILES: { html: true }`, `target` attribute allowed, forbidden tags `form`, `input`, `button`, `textarea`, `select`, `option`, `style`, `iframe`, `object`, `embed`. The `style` attribute stays. `data:` image URLs are DOMPurify's default (kept).
- `null`, `undefined`, `''` → `''`.
- Default profile is `'inline'`.
- Templates keep their current element structure (including the inner `<span>` wrappers from #134); only the bound value changes.
- `SocialIcons.vue` and `src/stories/` demo components are not touched.
- Tests: `*.test.ts` in jsdom, `*.server.test.ts` with `// @vitest-environment node`.
- `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm test:dist`, `pnpm test:storybook` pass at the end.
- Commits use conventional messages (`feat(scope): …`, `fix(scope): …`, `docs(scope): …`), ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. `master` is protected: work on a branch, merge by pull request.

## Review Focus

1. **Prop updated after mount** — a title changed by the parent re-renders cleaned, not stale and not raw. Test in Task 4 (`MclHeroA`).
2. **Optional HTML prop left unset** (`subTitle`, `labelText`, `tagLine`) — renders empty, never the text `undefined` or `null`. Tests in Tasks 4 and 7.
3. **Plain text with `&`, `<` or quotes** (`Tom & Jerry`, `a < b`) — shows as typed, no lost text. Test in Task 1.
4. **The same item rendered twice** (header desktop + mobile nav, footer primary + secondary menu) — both copies are cleaned. Tests in Tasks 5 and 6.
5. **Switching tabs** — content of a tab that wasn't active at first render is cleaned too. Test in Task 9.

---

## Setup (before Task 1)

- [ ] Create the branch from `master` and commit the spec and this plan:

```bash
git switch -c feat/sanitize-html master
git add docs/superpowers/specs/2026-12-12-sanitize-html-design.md docs/superpowers/plans/2026-12-12-sanitize-html.md
git commit -m "docs(manguito-theme): design and plan for sanitizing v-html content"
```

The untracked `.agents/` and `AGENTS.md` are the maintainer's; never add them.

---

### Task 1: `sanitizeHtml` in `manguito-theme/util`

**Files:**

- Create: `src/components/manguito-theme/lib/util/sanitizeHtml.ts`
- Modify: `src/components/manguito-theme/lib/util/index.ts` (add `export * from './sanitizeHtml'`)
- Test: `src/components/manguito-theme/lib/util/sanitizeHtml.test.ts`, `src/components/manguito-theme/lib/util/sanitizeHtml.server.test.ts`

**Interfaces:**

- Produces: `export type SanitizeProfile = 'inline' | 'rich'` and `export function sanitizeHtml(html: string | null | undefined, profile?: SanitizeProfile): string` (default `'inline'`), both from `@bobbykim/manguito-theme/util`.

- [ ] **Step 1: Write the failing tests.** Put the cases in a shared table so jsdom and node run the same assertions: create `src/components/manguito-theme/lib/util/sanitizeHtml.cases.ts` exporting `runSanitizeCases()` that holds the `describe` blocks; each test file calls it (the server file starts with `// @vitest-environment node`). Assertions (use `toBe` for exact output where stated, otherwise `toContain` / `not.toContain`):

```ts
// empty
expect(sanitizeHtml(null)).toBe('')
expect(sanitizeHtml(undefined)).toBe('')
expect(sanitizeHtml('')).toBe('')

// both profiles strip active content
for (const p of ['inline', 'rich'] as const) {
  expect(sanitizeHtml('a<script>alert(1)</script>b', p)).toBe('ab')
  expect(sanitizeHtml('<img src=x onerror="alert(1)">', p)).not.toContain(
    'onerror',
  )
  expect(sanitizeHtml('<svg onload="alert(1)"></svg>', p)).not.toContain(
    'onload',
  )
  expect(sanitizeHtml('<a href="javascript:alert(1)">x</a>', p)).not.toContain(
    'javascript:',
  )
  expect(sanitizeHtml('<iframe src="https://e.x"></iframe>', p)).not.toContain(
    '<iframe',
  )
}

// plain text survives (Review Focus 3)
expect(sanitizeHtml('Tom & Jerry')).toBe('Tom &amp; Jerry')
expect(sanitizeHtml('a < b')).toBe('a &lt; b')
expect(sanitizeHtml('"quoted"')).toContain('quoted')

// inline keeps
expect(sanitizeHtml('a<br>b')).toBe('a<br>b')
expect(sanitizeHtml('<em>x</em><strong>y</strong>')).toBe(
  '<em>x</em><strong>y</strong>',
)
expect(sanitizeHtml('<span class="text-primary">x</span>')).toBe(
  '<span class="text-primary">x</span>',
)
expect(sanitizeHtml('<abbr title="World Wide Web">WWW</abbr>')).toBe(
  '<abbr title="World Wide Web">WWW</abbr>',
)

// inline removes tags but keeps text
expect(sanitizeHtml('<div>a</div><p>b</p><a href="/x">c</a>')).toBe('abc')
expect(sanitizeHtml('<img src="/x.png" alt="x">')).toBe('')
expect(sanitizeHtml('<span style="color:red">x</span>')).toBe('<span>x</span>')
expect(sanitizeHtml('<span title="t">x</span>')).toBe('<span>x</span>')
expect(sanitizeHtml('<span data-x="1" aria-label="l">x</span>')).toBe(
  '<span>x</span>',
)

// rich keeps
const rich = (s: string) => sanitizeHtml(s, 'rich')
expect(rich('<h2>T</h2><p>p</p><ul><li>i</li></ul>')).toBe(
  '<h2>T</h2><p>p</p><ul><li>i</li></ul>',
)
expect(rich('<a href="https://e.x" target="_blank">l</a>')).toBe(
  '<a href="https://e.x" target="_blank">l</a>',
)
expect(rich('<img src="/x.png" alt="x">')).toContain('alt="x"')
expect(rich('<p style="text-align:center">c</p>')).toContain(
  'style="text-align:center"',
)

// rich removes form controls and embeds
for (const tag of [
  'form',
  'input',
  'button',
  'textarea',
  'select',
  'style',
  'object',
  'embed',
]) {
  expect(rich(`<${tag}></${tag}>`)).not.toContain(`<${tag}`)
}

// shared instance untouched: a default DOMPurify call after ours keeps <div> and <form>
sanitizeHtml('<div>x</div>', 'inline')
sanitizeHtml('<form></form>', 'rich')
expect(DOMPurify.sanitize('<div><form></form></div>')).toBe(
  '<div><form></form></div>',
)
```

`DOMPurify` here is `import DOMPurify from 'isomorphic-dompurify'`. If an exact `toBe` differs from DOMPurify's real serialization in a way that is still safe and matches the spec (e.g. `<input>` void-element form), adjust the expected string, not the behavior, and say so in the commit message.

- [ ] **Step 2: Run and see them fail**

Run: `pnpm vitest run --project manguito-theme lib/util/sanitizeHtml`
Expected: FAIL — cannot resolve `./sanitizeHtml`.

- [ ] **Step 3: Implement `sanitizeHtml` in `lib/util/sanitizeHtml.ts`.** Two module-level frozen config objects, one per profile, built from the Global Constraints values; `title` on `abbr` only via dompurify 3.4's function form of `ADD_ATTR` (`(attr, tag) => attr === 'title' && tag === 'abbr'`), or another per-call option that passes the `<span title>` test. Return `''` early for empty input. Call `DOMPurify.sanitize(html, config)` and return the string. No hooks.

- [ ] **Step 4: Run and see them pass**

Run: `pnpm vitest run --project manguito-theme lib/util/sanitizeHtml`
Expected: PASS in both jsdom and node files.

- [ ] **Step 5: Commit**

```bash
git add src/components/manguito-theme/lib/util/
git commit -m "feat(manguito-theme): add sanitizeHtml with inline and rich profiles"
```

---

### Task 2: `useSanitizedHtml` composable

**Files:**

- Create: `src/components/manguito-theme/lib/composables/useSanitizedHtml.ts`
- Modify: `src/components/manguito-theme/lib/composables/index.ts` (add `export * from './useSanitizedHtml'`)
- Test: `src/components/manguito-theme/lib/composables/__tests__/useSanitizedHtml.test.ts`

**Interfaces:**

- Consumes: `sanitizeHtml`, `SanitizeProfile` from `../util/sanitizeHtml` (Task 1).
- Produces: `export function useSanitizedHtml(source: MaybeRefOrGetter<string | null | undefined>, profile?: SanitizeProfile): ComputedRef<string>` (default `'inline'`), from `@bobbykim/manguito-theme/composable`.

- [ ] **Step 1: Write the failing tests**
  - `accepts a plain string`: `useSanitizedHtml('a<script>x</script>b').value` → `'ab'`.
  - `accepts a getter`: `useSanitizedHtml(() => '<em>x</em>').value` → `'<em>x</em>'`.
  - `re-computes when a ref changes`: `const src = ref('a')`, `const out = useSanitizedHtml(src)`; `out.value` → `'a'`; `src.value = '<img src=x onerror=1>b'`; `out.value` → `'b'`.
  - `passes the profile through`: `useSanitizedHtml('<p>x</p>', 'rich').value` → `'<p>x</p>'`; with no profile → `'x'`.
  - `undefined source`: `useSanitizedHtml(() => undefined).value` → `''`.

- [ ] **Step 2: Run and see them fail**

Run: `pnpm vitest run --project manguito-theme useSanitizedHtml`
Expected: FAIL — cannot resolve `../useSanitizedHtml`.

- [ ] **Step 3: Implement** `computed(() => sanitizeHtml(toValue(source), profile))`.

- [ ] **Step 4: Run and see them pass**

Run: `pnpm vitest run --project manguito-theme useSanitizedHtml`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/manguito-theme/lib/composables/
git commit -m "feat(manguito-theme): add useSanitizedHtml composable"
```

---

### Task 3: Tooltip uses the helper; theme docs and changeset

**Files:**

- Modify: `src/components/manguito-theme/lib/tooltip/index.ts:1,76`
- Test: `src/components/manguito-theme/lib/directives/__tests__/tooltip.test.ts` (add one case)
- Create: `src/stories/Base/base-component/SanitizeHtml.mdx`, `src/stories/Base/base-component/sanitize/sanitizeHtml.stories.ts`
- Modify: `CLAUDE.md` (entry-point table rows for `composable` and `util`)
- Create: `.changeset/sanitize-html-manguito-theme.md`

**Interfaces:**

- Consumes: `sanitizeHtml` (Task 1).

- [ ] **Step 1: Write the failing test** in `tooltip.test.ts`: tooltip content `'<b>tip</b><button>x</button>'` renders an element with `role="tooltip"` whose `innerHTML` contains `<b>tip</b>` and does not contain `<button`. (Today's plain `DOMPurify.sanitize` keeps the button, so this fails.)

- [ ] **Step 2: Run and see it fail**

Run: `pnpm vitest run --project manguito-theme tooltip`
Expected: FAIL on the `<button` assertion only.

- [ ] **Step 3: Replace** `import DOMPurify from 'isomorphic-dompurify'` and `DOMPurify.sanitize(props.content)` with `sanitizeHtml(props.content, 'rich')` imported from `../util/sanitizeHtml`.

- [ ] **Step 4: Run the theme suite**

Run: `pnpm vitest run --project manguito-theme`
Expected: PASS, including existing tooltip tests.

- [ ] **Step 5: Docs.**
  - `SanitizeHtml.mdx`: `<Meta title="Base/Base Component/Utilities/Sanitize HTML" />`. Sections: why (`v-html` + consumer strings = XSS); `sanitizeHtml(html, profile)` and `useSanitizedHtml(source, profile)` with import paths and one example each; a table of both profiles' allowed tags/attributes and forbidden tags copied from Global Constraints; notes that `data:` image URLs are kept under `rich`, that the shared DOMPurify instance is never modified, and that slot content is not sanitized.
  - `CLAUDE.md`: append `useSanitizedHtml` to the `composable` row and `sanitizeHtml` to the `util` row of the entry-point table.

- [ ] **Step 5b: Browser check story** (spec Risk: server/browser serialization drift). `sanitize/sanitizeHtml.stories.ts`, `title: 'Base/Base Component/Utilities/Sanitize HTML'`, `parameters: { a11y: { test: 'off' } }` (demo story). One story renders a list of input → `sanitizeHtml` output pairs; its `play` function asserts with `expect` from `storybook/test` that, in the real browser, these outputs equal exactly the strings the Task 1 node tests assert: `'Tom & Jerry'` → `'Tom &amp; Jerry'`, `'a<br>b'` → `'a<br>b'`, `'<abbr title="World Wide Web">WWW</abbr>'` unchanged, `'<span style="color:red">x</span>'` → `'<span>x</span>'`, and rich `'<a href="https://e.x" target="_blank">l</a>'` unchanged. Import from `@/components/manguito-theme/lib/util/sanitizeHtml`. Reference the story from `SanitizeHtml.mdx` with `<Canvas>`. Run `pnpm test:storybook` → the story passes; if any output differs from node, stop and report it instead of loosening the assertion.

- [ ] **Step 6: Changeset** `.changeset/sanitize-html-manguito-theme.md`:

```md
---
'@bobbykim/manguito-theme': minor
---

Add `sanitizeHtml(html, profile)` (`@bobbykim/manguito-theme/util`) and `useSanitizedHtml(source, profile)` (`@bobbykim/manguito-theme/composable`) to clean HTML strings before `v-html`. Two profiles: `inline` (formatting tags for titles and labels) and `rich` (paragraphs, lists, headings, links, images; no form controls or embeds). Tooltip content, including `vTooltip` text, now uses the `rich` profile, so SVG, MathML, form controls and `<style>` are removed from it.
```

- [ ] **Step 7: Verify the built entries load in Node**

Run: `pnpm test:dist`
Expected: passes; `util` and `composable` entries import without error.

- [ ] **Step 8: Commit**

```bash
git add src/components/manguito-theme/lib/tooltip/ src/components/manguito-theme/lib/directives/__tests__/tooltip.test.ts src/stories/Base/base-component/SanitizeHtml.mdx src/stories/Base/base-component/sanitize/ CLAUDE.md .changeset/sanitize-html-manguito-theme.md
git commit -m "feat(manguito-theme): tooltip uses sanitizeHtml; document the sanitize helpers"
```

---

### Tasks 4–9: migrate each package

Every package task follows the same shape. The common parts are defined once here; each task lists only what differs.

**Common payloads** (define at the top of each package's test files):

```ts
const XSS = 'Hi<img src=x onerror="alert(1)"><script>alert(2)</script>'
const SAFE = 'A<br><em>b</em>'
```

**Common assertions** for a prop rendered inline (jsdom with `mount`, and in `*.server.test.ts` with `renderOnServer`): with the prop set to `XSS`, the component's HTML does not contain `onerror`, `<script` or `<img src="x"`, and contains `Hi`; with the prop set to `SAFE`, it contains `A<br><em>b</em>`. Server tests make the same two assertions on `html`.

**Common hydration test** (jsdom file): `hydrate(() => h(Component, { ...requiredProps, <prop>: SAFE }))` → `warnings` equals `[]`; call `unmount()` after.

**Common setup step:** in the package's `vitest.config.ts`, add any missing aliases `'@bobbykim/manguito-theme/composable'` → `../manguito-theme/lib/composables/index.ts` and `'@bobbykim/manguito-theme/util'` → `../manguito-theme/lib/util/index.ts`, **above** the bare `'@bobbykim/manguito-theme'` key.

**Common code step:** single-string props: `const safeX = useSanitizedHtml(() => props.x, '<profile>')` from `@bobbykim/manguito-theme/composable`, template `v-html="safeX"`. Array items: `const safeXs = computed<string[]>(() => (props.items ?? []).map((i) => sanitizeHtml(i.title, '<profile>')))` from `@bobbykim/manguito-theme/util`, template `v-html="safeXs[i]"` using the existing `v-for` index. Element structure unchanged.

**Common docs step:** add to the component's MDX, under its existing `## Accessibility` section or a new `## HTML in props` section before it: which props accept HTML, that they are cleaned with the `inline` (or `rich`) profile, and the allowed tags in one line, linking to the Sanitize HTML page.

**Common changeset** `.changeset/sanitize-html-<package>.md`, `'@bobbykim/<package>': patch`, text: "<Components>: HTML in `<props>` is now sanitized before rendering (`<profile>` profile). Scripts, event handlers and `javascript:` URLs are removed, as is markup outside the allowed list (its text is kept)."

**Common run steps:** after writing tests, `pnpm vitest run --project <package>` → FAIL on the `XSS` assertions; after the code step, same command → PASS.

**Common commit:** `git add src/components/<package>/ src/stories/<mdx paths> .changeset/sanitize-html-<package>.md` then `git commit -m "fix(<package>): sanitize HTML props before v-html"`.

---

### Task 4: `mcl-hero`

**Files:**

- Modify: `src/components/mcl-hero/vitest.config.ts` (add `/composable`), `lib/mcl-hero-a/MclHeroA.vue` (`title`, `subTitle`), `lib/mcl-hero-b/MclHeroB.vue` (`title`), `lib/mcl-hero-c/MclHeroC.vue` (`labelText`, `title`)
- Test: `lib/mcl-hero-a/MclHeroA.test.ts`, `MclHeroA.server.test.ts`, `lib/mcl-hero-b/MclHeroB.test.ts`, `lib/mcl-hero-c/MclHeroC.test.ts`, `MclHeroC.server.test.ts`
- Docs: `src/stories/sections/mcl-hero/MclHeroA.mdx`, `MclHeroB.mdx`, `MclHeroC.mdx`

**Interfaces:**

- Consumes: `useSanitizedHtml` (Task 2). All props `inline`.

- [ ] **Step 1:** Vitest alias (common setup).
- [ ] **Step 2: Failing tests.** Common assertions for each listed prop (`subTitle` with `showSubTitle: true`; `labelText` with whatever HeroC needs to show the label). Common hydration test on `MclHeroA` `title`. Plus:
  - Review Focus 1 (`MclHeroA.test.ts`): mount with `title: 'Old'`, `await wrapper.setProps({ title: XSS })`; HTML has no `onerror`, contains `Hi`.
  - Review Focus 2 (`MclHeroA.test.ts`): `showSubTitle: true`, `subTitle` unset → the subtitle element's text is `''` and the HTML contains neither `undefined` nor `null`.
- [ ] **Step 3:** Run → FAIL (common run step).
- [ ] **Step 4:** Code (common code step) for the five props.
- [ ] **Step 5:** Run → PASS.
- [ ] **Step 6:** Docs (three MDX files) and changeset (`mcl-hero`; "`MclHeroA` (`title`, `subTitle`), `MclHeroB` (`title`), `MclHeroC` (`labelText`, `title`)").
- [ ] **Step 7:** Commit.

---

### Task 5: `mcl-header`

**Files:**

- Modify: `lib/mcl-header-a/MclHeaderA.vue` (`title`), `lib/mcl-header-a/NavLink.vue` (`navItem.title`), `lib/mcl-header-b/MclHeaderB.vue` (`title`, 2 sites — both bind the same `safeTitle`)
- Test: `lib/mcl-header-a/MclHeaderA.test.ts`, `MclHeaderA.server.test.ts`, `lib/mcl-header-b/MclHeaderB.test.ts`, `MclHeaderB.server.test.ts`
- Docs: `src/stories/sections/mcl-header/MclHeaderA.mdx`, `MclHeaderB.mdx`

**Interfaces:**

- Consumes: `useSanitizedHtml` (Task 2; alias already present). `NavLink` uses `useSanitizedHtml(() => props.navItem.title, 'inline')`. All `inline`.

- [ ] **Step 1: Failing tests.** Common assertions for `MclHeaderA` `title`, `MclHeaderB` `title`, and a menu item titled `XSS` in `MclHeaderA`'s menu prop. Common hydration test on `MclHeaderA` with a `SAFE` menu item title. Plus Review Focus 4: with the mobile menu rendered (open it the way existing `MclHeaderA.test.ts` tests do, or count across the full HTML), the HTML contains no `onerror` anywhere, and `Hi` appears as many times as the nav item is rendered; for `MclHeaderB`, neither title site contains `onerror`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Code.
- [ ] **Step 4:** Run → PASS.
- [ ] **Step 5:** Docs and changeset (`mcl-header`; "`MclHeaderA` (`title`, menu item titles), `MclHeaderB` (`title`)").
- [ ] **Step 6:** Commit.

---

### Task 6: `mcl-footer`

**Files:**

- Modify: `src/components/mcl-footer/vitest.config.ts` (add `/composable`, `/util`), `lib/mcl-footer-a/MclFooterA.vue` (`title`; `menuItems[].title`; `secondaryMenuItems[].title`)
- Test: `lib/mcl-footer-a/MclFooterA.test.ts`, `MclFooterA.server.test.ts`
- Docs: `src/stories/sections/mcl-footer/MclFooterA.mdx`

**Interfaces:**

- Consumes: `useSanitizedHtml` for `title`; `sanitizeHtml` in two `computed` arrays `safeMenuTitles`, `safeSecondaryMenuTitles` (`secondaryMenuItems` is optional: map `?? []`). All `inline`. `SocialIcons.vue` untouched.

- [ ] **Step 1:** Aliases.
- [ ] **Step 2: Failing tests.** Common assertions for `title`, for one `menuItems` item and one `secondaryMenuItems` item titled `XSS` (Review Focus 4: both menus). Common hydration test with `SAFE` in a menu item. Also: an item with `target: '_blank'` and title `XSS` still renders its `(opens in a new tab)` sr-only text.
- [ ] **Step 3:** Run → FAIL.
- [ ] **Step 4:** Code.
- [ ] **Step 5:** Run → PASS.
- [ ] **Step 6:** Docs and changeset (`mcl-footer`; "`MclFooterA` (`title`, menu and secondary menu item titles)").
- [ ] **Step 7:** Commit.

---

### Task 7: `mcl-cards`

**Files:**

- Modify: `src/components/mcl-cards/vitest.config.ts` (add `/composable`), `lib/mcl-card-a/MclCardA.vue` (`labelText` ×2 sites, `title`), `lib/mcl-card-b/MclCardB.vue` (`title`)
- Test: `lib/mcl-card-a/MclCardA.test.ts`, `lib/mcl-card-b/MclCardB.test.ts`; create `lib/mcl-card-a/MclCardA.server.test.ts`
- Docs: `src/stories/components/mcl-cards/MclCardA.mdx`, `MclCardB.mdx`

**Interfaces:**

- Consumes: `useSanitizedHtml`. Both `labelText` sites bind the same `safeLabelText`. All `inline`.

- [ ] **Step 1:** Alias.
- [ ] **Step 2: Failing tests.** Common assertions for `MclCardA` `title` and `labelText` (each of the two label branches, set up the way existing `MclCardA.test.ts` switches between them), `MclCardB` `title`. New `MclCardA.server.test.ts` with the server assertions for `title`. Common hydration test on `MclCardA` `title`. Review Focus 2: `labelText` unset → HTML contains neither `undefined` nor `null`.
- [ ] **Step 3:** Run → FAIL.
- [ ] **Step 4:** Code.
- [ ] **Step 5:** Run → PASS.
- [ ] **Step 6:** Docs and changeset (`mcl-cards`; "`MclCardA` (`title`, `labelText`), `MclCardB` (`title`)").
- [ ] **Step 7:** Commit.

---

### Task 8: `mcl-carousel`

**Files:**

- Modify: `src/components/mcl-carousel/vitest.config.ts` (add `/composable`), `lib/mcl-carousel-a/MclCarouselA.vue` (`tagLine`, `title`)
- Test: `lib/mcl-carousel-a/MclCarouselA.test.ts`, `MclCarouselA.server.test.ts`
- Docs: `src/stories/sections/mcl-carousel/MclCarouselA.mdx`

**Interfaces:**

- Consumes: `useSanitizedHtml`. Both `inline`.

- [ ] **Step 1:** Alias.
- [ ] **Step 2: Failing tests.** Common assertions for `title` and `tagLine` (with `showTagLine: true`). Common hydration test on `title`.
- [ ] **Step 3:** Run → FAIL.
- [ ] **Step 4:** Code.
- [ ] **Step 5:** Run → PASS.
- [ ] **Step 6:** Docs and changeset (`mcl-carousel`; "`MclCarouselA` (`title`, `tagLine`)").
- [ ] **Step 7:** Commit.

---

### Task 9: `mcl-tabs`

**Files:**

- Modify: `src/components/mcl-tabs/vitest.config.ts` (add `/util`), `lib/mcl-tabs-a/MclTabsA.vue:295` (`content[].content`)
- Test: `lib/mcl-tabs-a/MclTabsA.test.ts`, `MclTabsA.server.test.ts`
- Docs: `src/stories/components/mcl-tabs/MclTabsA.mdx`

**Interfaces:**

- Consumes: `sanitizeHtml` with `'rich'` in `const safeContents = computed<string[]>(() => props.content.map((i) => sanitizeHtml(i.content, 'rich')))`; template `v-html="safeContents[idx]"`. Tab `title` is rendered as text today and is not changed.

- [ ] **Step 1:** Alias.
- [ ] **Step 2: Failing tests.** Rich payloads instead of the inline ones:
  - `XSS` in the first tab's `content` → no `onerror`, no `<script`; contains `Hi`.
  - `'<p>P</p><ul><li>L</li></ul><a href="/x" target="_blank">A</a>'` → all three survive.
  - `'<form><input></form>'` → no `<form`, no `<input`.
  - Review Focus 5: second tab's `content` is `XSS`; click the second tab (as existing tests do); its panel has no `onerror` and contains `Hi`.
  - Server test: first two assertions on `html`.
  - Common hydration test with the rich `<p>…` payload.
- [ ] **Step 3:** Run → FAIL.
- [ ] **Step 4:** Code.
- [ ] **Step 5:** Run → PASS.
- [ ] **Step 6:** Docs (`rich` profile) and changeset (`mcl-tabs`; "`MclTabsA` (tab `content`)", `rich` profile).
- [ ] **Step 7:** Commit.

---

### Task 10: Full verification

- [ ] **Step 1:** `grep -rn 'v-html' src/components --include=*.vue` — every hit binds a `safe*` value, except `SocialIcons.vue`.
- [ ] **Step 2:** Run each and confirm it exits 0: `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm test:dist`, `pnpm test:storybook`. Fix and commit anything that fails (`chore: …` / `fix: …`).
- [ ] **Step 3:** Push the branch and open a pull request against `master` only when the maintainer asks.
