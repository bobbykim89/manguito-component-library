# mcl-hero accessibility fixes (#134)

A short design: a contained change, approach chosen by the maintainer.

## Intent

The audit (#128–#138) filed 6 findings against `MclHeroA`, `MclHeroB` and `MclHeroC` in #134. This change fixes all 6, so hero content reaches every screen size and zoom level and hero images can be described. #134 is also part of #50; this change is accessibility only (maintainer's call). The look stays the same, except that Hero B's slot now shows on small screens, which is the fix.

## Goals

Every checkbox in #134 gets resolved; the issue body is the checklist.

1. **Image text alternative in all three heroes (approach A, chosen by the maintainer).**
   - New optional prop `imageAlt?: string` on `MclHeroA`, `MclHeroB` and `MclHeroC`.
   - When it is set, the hero renders `<span role="img" :aria-label="imageAlt" class="sr-only"></span>` as the first child of its `<section>`, so it is read before the title.
   - Unset, `''` or whitespace only (my call, learned in #136): nothing is rendered. CSS background images are already ignored by assistive tech, so the image stays decorative.
   - No change to the elements that paint the image, their layout or their stacking.
2. **Hero A subtitle is a paragraph by default.**
   - `subTitleLevel?: HeadingLevel` loses its `'h3'` default.
   - Unset: the subtitle renders as a `<p>`. Set: it renders as that heading, as today.
   - The look doesn't change: the `<p>` gets the classes the default `h3` had (`getTitleClass` with `'h3'` when the level is unset).
3. **Hero B's slot shows at every width.**
   - The slot wrapper drops `hidden … md:block`. Its classes become full width with a small top margin below `md`, and `md:mt-sm md:w-3/4` from `md`, as today.
   - **My call:** the wrapper renders only when the default slot is used (`v-if="slots.default"`), so a hero with no slot gets no empty block with a margin.
4. **Hero C grows with its content.**
   - `.section-bg` uses `min-height: 100vh` instead of `height: 100vh`. The `clip-path` is in percentages, so it still covers the box as it grows, and the fixed `::before` parallax keeps working.
   - The look is unchanged whenever the content fits the viewport.
5. **Hero C's title survives server rendering (found during design, my call).**
   - It has `v-html` directly on `<component :is>`, which Vue's server renderer drops (learned in #131), so the server HTML has an empty heading.
   - Fix: an inner `<span v-html="title">`, as in Hero A and B. The `eslint-disable` comment for `vue/no-v-text-v-html-on-component` goes away.
6. **Test setup for `mcl-hero`.** The package has no tests yet. It gets a `vitest.config.ts` (`name: 'mcl-hero'`, jsdom, same shape as `mcl-footer`'s), `test` / `test:watch` scripts, an entry in the root `vitest.config.ts` projects, and `mcl-hero` added to the package list in CLAUDE.md's `pnpm test` line.
7. **#134 is closed off.**
   - All three hero story files set `parameters: { a11y: { test: 'error' } }` in `meta`, get an `imageAlt` control and a short `imageAlt` in their args, and `pnpm test:storybook` passes.
   - Hero A's story stops setting `subTitleLevel: 'h3'` in its args, so the default (`<p>`) is what the story shows.
   - Play tests in Chromium:
     - Hero B at the mobile viewport: slot content is visible (non-zero size) and in the accessibility tree.
     - Hero C with slot content taller than the viewport: the section is at least as tall as its content, so the last line of the slot is inside the section's box and not clipped.
8. **Docs and release.**
   - Each hero's MDX gets an Accessibility section: `imageAlt` (describe informative images; leave it unset for decorative ones), Hero A's subtitle default, Hero B's slot on small screens, Hero C's growing height.
   - A changeset bumps `@bobbykim/mcl-hero` **minor** (0.x convention for DOM changes): `imageAlt`, the subtitle `<p>` default, Hero B's slot on small screens, Hero C's `min-height`, Hero C's server-rendered title.

## Non-goals

- Changing how images are painted (background on divs, section and `::before` stay).
- Other #50 work on the heroes.
- Using `100svh` instead of `100vh` (it would change the look on mobile browsers).

## Anti-goals

- A changed look at widths where nothing was hidden or clipped.
- A hero image announced with an empty or whitespace name.
- Hiding hero content from screen readers (for example, `role="img"` on an element that contains the text).

## Constraints

- `HeadingLevel` already shipped in `manguito-theme`, so no publish-together note. The builder confirms this.
- Unit tests in jsdom (`*.test.ts`), server HTML in `*.server.test.ts` (`@mcl/test-utils/ssr`, resolved from the root devDependencies):
  - `imageAlt` set / unset / whitespace for each hero;
  - Hero A subtitle `<p>` by default and heading when `subTitleLevel` is set, with the same classes either way;
  - Hero B slot wrapper has no `hidden` class and renders only with slot content;
  - Hero C title present in the server HTML.
- `pnpm lint`, `pnpm format:check`, `pnpm typecheck` pass.

## Approaches (image text alternative)

|       | Approach                                                                                                                                 | Trade-off                                                                                                                                                      |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A** | **A visually hidden `role="img"` span, first in the section, when `imageAlt` is set.**                                                   | **Identical in all three heroes, no layout or stacking change. Touching the photo on a phone screen reader finds nothing; swiping reads it before the title.** |
| B     | `role="img"` on the element that paints the image: Hero A's two divs; Hero B's background moved to a new inner layer; Hero C an overlay. | Touch exploration finds the image where it's seen, but Hero B and C need layout surgery that risks visual regressions.                                         |

**Chosen: A (approved by the maintainer).**

## Left to the builder

- Test names and story layout.
- How the Hero C play test makes content taller than the viewport (for example, a story with long slot text at the mobile viewport).
