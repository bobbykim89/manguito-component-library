# mcl-footer accessibility fixes (#136) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the 4 audit findings in #136 so `MclFooterA` has a named logo link, visible menu focus, a configurable title level and new-tab text, with stories at `a11y: 'error'`.

**Architecture:** All changes are in `MclFooterA.vue`. The title gets a `useId()` id that the logo link references with `aria-labelledby` when `logoAlt` is empty. Menu titles move into an inner `<span v-html>` so a hidden new-tab span can follow them.

**Tech Stack:** Vue 3.5 (`useId`), Tailwind v4 (`focus-visible:mcl-focus-ring`), Vitest + VTU (jsdom and node), Storybook 10 play tests in Chromium.

**Spec:** `docs/superpowers/specs/2026-11-28-mcl-footer-a11y-design.md`

## Global Constraints

- The look and mouse behaviour don't change; `logo-click` and `menu-click` fire as before.
- New-tab copy is exactly ` (opens in a new tab)` in an `sr-only` span (the header's wording). `SocialIcons` is not touched.
- `titleLevel?: HeadingLevel` from `@bobbykim/manguito-theme`, default `'h2'`.
- The title renders as `<component :is="titleLevel">` with an inner `<span v-html="title">` (SSR drops `v-html` on a dynamic component).
- Changeset: `@bobbykim/mcl-footer` **minor**, no publish-together note (`mcl-focus-ring` and `HeadingLevel` already shipped in the theme).
- Commits use conventional messages ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- `pnpm lint`, `pnpm format:check`, `pnpm typecheck` pass.

## Review Focus

1. `logoAlt: ''` passed explicitly must behave like unset (named by the title), not leave an unnamed link. Pinned in Task 1.
2. `logoAlt` set **and** `logoLinkTarget: '_blank'`: the name is the alt plus the hidden new-tab span; no `aria-labelledby`. Pinned in Task 1.
3. Menu item without `target` (defaults to `_self`) must get no new-tab span. Pinned in Task 1.
4. Two footers on a page must not share the title id. Pinned in Task 1 (ids differ across two mounts).
5. The highlight bar's `.nav__text:focus + .nav__decorator` sibling selector must still match after the inner-span change (the decorator stays the link's next sibling). Pinned in Task 1 by DOM order.

---

### Task 1: `MclFooterA` component fixes

**Files:**

- Modify: `src/components/mcl-footer/lib/mcl-footer-a/MclFooterA.vue`
- Test: `src/components/mcl-footer/lib/mcl-footer-a/MclFooterA.test.ts` (append)
- Create: `src/components/mcl-footer/lib/mcl-footer-a/MclFooterA.server.test.ts`

**Interfaces:**

- Produces: prop `titleLevel?: HeadingLevel` (default `'h2'`). DOM contract used by Task 2: the logo link is `footer a` whose `href` is `logoLink`; menu links are `a.nav__text`.

- [ ] **Step 1: Write the failing jsdom tests** in a new `describe('MclFooterA accessibility (#136)')`, reusing the file's `props` (`title: 'Footer'`):

```ts
const logoLink = (w: VueWrapper) => w.find('a[href="/"]:not(.nav__text)')

it('names the logo link by the title when logoAlt is unset', () => {
  const w = mount(MclFooterA, { props, attachTo: document.body })
  const titleId = w.find('h2').attributes('id')!
  expect(titleId).toBeTruthy()
  expect(logoLink(w).attributes('aria-labelledby')).toBe(titleId)
  expect(w.find('img').attributes('alt')).toBe('')
  w.unmount()
})
it('treats logoAlt "" like unset', ...)            // same assertions with logoAlt: ''
it('names the logo link by logoAlt when set', ...)  // img alt === 'MCL logo'; no aria-labelledby
it('gives two footers different title ids', ...)    // two mounts, ids differ
it('renders the title at titleLevel', ...)          // titleLevel: 'h3' → h3 exists with the id, no h2; inner span text 'Footer'
it('says a _blank menu link opens a new tab', ...)
  // menuItems: [{ title: 'Blog', url: '/b', target: '_blank' }, { title: 'Home', url: '/' }]
  // Blog link: find('.sr-only').text() === '(opens in a new tab)'; link text contains 'Blog'
  // Home link: no .sr-only
  // also for secondaryMenuItems
it('keeps the highlight bar as the menu link\'s next sibling', ...)
  // link.element.nextElementSibling has class nav__decorator
it('gives menu links a focus-visible ring whatever showHighlight is', ...)
  // showHighlight: false → link classes contain 'focus-visible:mcl-focus-ring', not 'outline-none'
it('says a _blank logo link opens a new tab, without logoAlt', ...)
  // logoLinkTarget: '_blank' → aria-labelledby === `${titleId} ${spanId}`;
  // the span with spanId is .sr-only inside the link, text '(opens in a new tab)'
it('says a _blank logo link opens a new tab, with logoAlt', ...)
  // logoAlt: 'MCL logo', logoLinkTarget: '_blank' → no aria-labelledby; .sr-only span inside link with the text
```

- [ ] **Step 2: Write the failing server test** `MclFooterA.server.test.ts` (`// @vitest-environment node`, `renderOnServer` from `@mcl/test-utils/ssr`, as in `MclCarouselA.server.test.ts`):
  - default: `<h2 ... id="X">` with the title text, and the logo `<a>` has `aria-labelledby="X"`, `<img ... alt="">`;
  - `titleLevel: 'h4'` → `<h4` with the id;
  - a `_blank` menu item's `<a>` contains `(opens in a new tab)`.

- [ ] **Step 3: Run to verify they fail**

Run: `pnpm vitest run src/components/mcl-footer`
Expected: FAIL on the new tests (no id, no `aria-labelledby`, no `.sr-only`, `outline-none` present); the existing 4 tests pass.

- [ ] **Step 4: Implement in `MclFooterA.vue`**
  - Import `HeadingLevel` (type) and `useId`; add `titleLevel?: HeadingLevel` with default `'h2'`.
  - `titleId = useId()`, `logoNewTabId = useId()`.
  - Logo `<a>`: `:aria-labelledby` = `undefined` when `logoAlt` is non-empty; else `titleId`, plus `' ' + logoNewTabId` when `logoLinkTarget === '_blank'`. `<img :alt="logoAlt || ''">`. After the img: `<span v-if="logoLinkTarget === '_blank'" :id="logoNewTabId" class="sr-only"> (opens in a new tab)</span>`.
  - Title: `<component :is="titleLevel" :id="titleId" class="inline-block align-middle tracking-wider" :class="titleClass"><span v-html="title"></span></component>`.
  - Both menu `<a>`s: drop `outline-none`, add `focus-visible:mcl-focus-ring`; replace `v-html` with `<span v-html="item.title"></span><span v-if="item.target === '_blank'" class="sr-only"> (opens in a new tab)</span>`, with no whitespace text nodes between the link's children (as in the header's `NavLink`).

- [ ] **Step 5: Run to verify they pass**

Run: `pnpm vitest run src/components/mcl-footer`
Expected: PASS, all tests.

- [ ] **Step 6: Commit**

```bash
git add src/components/mcl-footer/lib/mcl-footer-a
git commit -m "fix(mcl-footer): name the logo link, menu focus ring, titleLevel, new-tab text (#136)"
```

### Task 2: Stories, docs, changeset

**Files:**

- Modify: `src/stories/sections/mcl-footer/mcl-footer-a/footerA.stories.ts`
- Modify: `src/stories/sections/mcl-footer/MclFooterA.mdx`
- Create: `.changeset/mcl-footer-a11y.md`

**Interfaces:**

- Consumes: Task 1's `titleLevel` prop and DOM contract.

- [ ] **Step 1: Write the failing story tests** in `footerA.stories.ts`:
  - `meta.parameters = { a11y: { test: 'error' } }`; add a `titleLevel` control (`headingLevelControllers` from `@/assets/composables`, as in the carousel story), default `'h2'`, category `Title Block`.
  - `MclFooterA Focus Without Highlight` (desktop viewport globals `{ viewport: { value: 'desktop', isRotated: false } }`, args `showHighlight: false`): Tab until `document.activeElement` is the first `a.nav__text`; `expect(getComputedStyle(link).outlineStyle).not.toBe('none')` and `outlineWidth` is `'3px'`.
  - `MclFooterA Logo Without Alt` (args `logoAlt: ''`): the logo link (`canvas.getByRole('link', { name: 'MCL Footer A' })`) exists and contains the logo `img`.

- [ ] **Step 2: Run to verify they fail**

Run: `pnpm test:storybook src/stories/sections/mcl-footer`
Expected: FAIL on `Focus Without Highlight` (outline `none`) if run against the pre-Task-1 component; against Task 1's component they pass. Verify RED with `git stash` of Task 1's `.vue` change, or by temporarily re-adding `outline-none`, then restore.

- [ ] **Step 3: Docs.** `MclFooterA.mdx`:
  - Usage example passes the required props (`title`, `logo`, `logo-alt`, `logo-link`, `social-icon-color`, `menu-items`).
  - Accessibility section adds: logo name (set `logoAlt`; without it the link is named by the title, so a tagline title makes a poor name), `titleLevel` (default `h2`; match the page outline), menu links with `target: '_blank'` say "(opens in a new tab)", menu links show a focus ring even with `showHighlight: false`.
  - A Keyboard section: Tab moves through the logo link, social links and menu links in reading order; no other keys.

- [ ] **Step 4: Changeset** `.changeset/mcl-footer-a11y.md`, `'@bobbykim/mcl-footer': minor`, listing: logo link named by the title when `logoAlt` is empty; `titleLevel`; new-tab text on menu and logo links; menu focus ring; menu titles now inside a `<span>` (DOM change).

- [ ] **Step 5: Verify**

Run: `pnpm test && pnpm test:storybook && pnpm lint && pnpm format:check && pnpm typecheck`
Expected: all exit 0.

- [ ] **Step 6: Commit**

```bash
git add src/stories/sections/mcl-footer .changeset/mcl-footer-a11y.md
git commit -m "test(stories): mcl-footer a11y error level, focus and logo-name stories, docs and changeset (#136)"
```
