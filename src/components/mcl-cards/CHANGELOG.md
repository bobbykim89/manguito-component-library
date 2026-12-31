# Change Log

## 0.11.1

### Patch Changes

- Updated dependencies [4d5b2d5]
- Updated dependencies [a44c044]
  - @bobbykim/manguito-theme@2.0.0

## 0.11.0

### Minor Changes

- f3983dc: Keyboard and screen-reader access for all four cards (#129). Requires `@bobbykim/manguito-theme` 1.6.0 or later CSS (`mcl-theme-v4.css`) for the card focus ring.
  - **`MclCardC`** can now be reached with Tab and used with Enter or Space. A button covers the card and keeps the same two steps: the first activation flips the card (`aria-expanded` becomes `true`), each later one emits `card-click`. Before the flip the image and `card-body` content are `inert`, so they can't be focused or read out. Links and buttons in `card-body` now do their own thing and no longer emit `card-click` (before, their navigation was cancelled and the card emitted instead); a click on plain text still reaches the card. The button's name is `title`, or `imageAlt`, or "Card" when both are empty. The flip and fades are off under `prefers-reduced-motion`.
  - **`MclCardA`**'s whole-card click is now a button named by the title, so it can be reached with Tab. A click on plain text in the default slot, or in the space around the CTA, now emits `card-click` (before, it emitted nothing); links and controls in the slot, and the CTA, still don't.
  - **CTAs:** with `ctaAsLink: false` (the default), the CTA on `MclCardA` and `MclCardD`, and `MclCardB`'s card target, render as a `<button type="button">` instead of a link with its navigation cancelled. They emit the same events and look the same, with one exception: `MclCardD` with `ctaButton` (and not `ctaButtonBlock`) has about 6px less space under the button, because the old link's inline-block baseline left a gap that a button doesn't. With `ctaAsLink: true` they stay `<a href>` links.
  - **`MclCardB`**'s link (or button) moves from around the whole card onto the title and is stretched over the card, so its name is just the title and the default slot and image sit outside it. Keyboard focus reveals the title overlay as hover does, and the card shows the focus ring.
  - **Slot content on `MclCardA`, `MclCardB` and `MclCardC`** now sits above the card's stretched target with `pointer-events: none`, so a click on plain text reaches the card. Only `a`, `button`, `input`, `select`, `textarea`, `label`, `summary` and elements with `tabindex` receive the pointer. Anything else in a slot no longer gets pointer events: click handlers on non-control elements (`<span @click>`, `<img @click>`), `:hover` styles, `title` tooltips and `vTooltip` on plain elements, and selecting slot text with the mouse. Put interactive slot content in a real control (or give it `tabindex`).
  - **`imageAlt`** defaults to `''` on `MclCardA`, `MclCardB` and `MclCardC` (as on `MclCardD`), so an image never renders without `alt`. Pass alt text for meaningful images.
  - **New `titleLevel` prop** (`'h1'`–`'h4'`, default `'h3'`) on all four cards sets the title's heading element; `titleSize` still sets its look.
  - **Links:** CTA and card links with a `_blank` target say "(opens in a new tab)" to screen readers, and the CTAs on `MclCardA` and `MclCardD` are described by the card title, so repeated "Read more" links can be told apart.
  - **Reduced motion:** `MclCardA`'s `enlargeOnHover` no longer scales under `prefers-reduced-motion`.

### Patch Changes

- 1cbc9e5: `MclCardA` (`title`, `labelText`), `MclCardB` (`title`): HTML in these props is now sanitized before rendering (`inline` profile). Scripts, event handlers and `javascript:` URLs are removed, as is markup outside the allowed list (its text is kept).
- Updated dependencies [8263abd]
- Updated dependencies [65eaf81]
  - @bobbykim/manguito-theme@1.7.0

## 0.10.9

### Patch Changes

- Updated dependencies [b54519d]
  - @bobbykim/manguito-theme@1.6.0

## 0.10.8

### Patch Changes

- fbb2d62: Animated components respect `prefers-reduced-motion: reduce`. `Modal`, `Sidebar`, `DropdownContent`, `CarouselContainer`, `TabContainer`, `HeaderVertical`'s mobile menu and `MclSelect`'s options fade in place instead of sliding. `Collapse` and `HeaderHorizontal`'s mobile menu open and close instantly. `MclCardD`'s spinning border gradient holds still. Nothing changes for users without the setting.
- Updated dependencies [8a4d9d5]
- Updated dependencies [54ca461]
- Updated dependencies [fbb2d62]
  - @bobbykim/manguito-theme@1.5.0

## 0.10.7

### Patch Changes

- Updated dependencies [2a62c2b]
- Updated dependencies [3a25bb5]
  - @bobbykim/manguito-theme@1.4.0

## 0.10.6

### Patch Changes

- Updated dependencies [c75a690]
- Updated dependencies [33b310c]
- Updated dependencies [048e61e]
  - @bobbykim/manguito-theme@1.3.0

## 0.10.5

### Patch Changes

- acb23f7: Remove a leftover `console.log` that `MclCardB` printed on every card click.

## 0.10.4

### Patch Changes

- 8abf510: Make the components SSR safe without client-only wrappers. Collapse content is now always in the server HTML (closed panels are `display: none`), Modal and Sidebar no longer touch `document` during setup, HeaderVertical keeps its menu button in server HTML, and the active tab is visible before its height is measured. Built packages now import in plain Node. The theme no longer bundles its dependencies (`@vueuse/integrations`, `focus-trap`, `class-variance-authority`, `isomorphic-dompurify`); they are installed from its declared `dependencies`, and in Node `isomorphic-dompurify` now loads its server build. `mcl-forms` and `mcl-cards` no longer bundle theme subpaths (`directives`, `util`) and import them from `@bobbykim/manguito-theme` instead.
- Updated dependencies [4555aee]
- Updated dependencies [8abf510]
  - @bobbykim/manguito-theme@1.2.0

## 0.10.3

### Patch Changes

- Updated dependencies [dfe8f35]
  - @bobbykim/manguito-theme@1.1.0

## 0.10.2

### Patch Changes

- de8957f: Update the documentation site URL to https://manguito-component-library.bobbykim.dev

  The `homepage` field and all README links now point at the new custom domain
  instead of the previous `manguito-component-library.vercel.app` address.

- Updated dependencies [de8957f]
  - @bobbykim/manguito-theme@1.0.2

## 0.10.1

### Patch Changes

- f82364e: Formatting-only release: Prettier was reapplied across the repo after a
  misconfigured `tailwindStylesheet` was fixed, which sorted Tailwind class
  attributes and normalized wrapping in every package's source.

  No public API, prop, or behavior changes. Class order within a `class`
  attribute does not affect CSS resolution, so rendered output is identical —
  only the shipped bundle text differs.

- Updated dependencies [f82364e]
  - @bobbykim/manguito-theme@1.0.1

## 0.10.0

### Minor Changes

- c7b5eaf: # MCL-82: Architecture, accessibility, and DX overhaul

  See the full migration guide at `docs/mcl-82/migration-guide-v1.md`.

  ## Breaking changes

  ### Prop renames (all packages)

  Boolean display flags renamed from `display*` to `show*`:

  | Old                | New             |
  | ------------------ | --------------- |
  | `displayBorder`    | `showBorder`    |
  | `displayShadow`    | `showShadow`    |
  | `displayHighlight` | `showHighlight` |
  | `displayGrayScale` | `showGrayScale` |
  | `displayGradient`  | `showGradient`  |
  | `displayCta`       | `showCta`       |
  | `displayFilter`    | `showFilter`    |
  | `displayClear`     | `showClear`     |

  ### `manguito-theme` — base components
  - `Modal`: `modalWidth` → `width`, `noBackdrop` → `showBackdrop` (boolean inverted), `noHeader` → `showHeader` (boolean inverted)
  - `Sidebar`: `className` → `customClass`
  - `NavDrawer`: `navColor` → `bgColor`, `drawerBtnBorder` → `showDrawerBorder`
  - `DropdownContent`: `className` → `customClass`
  - `Tooltip`: prop `title` → `content`
  - `generateClass` is now a **named export** (namespace object). The old default export is preserved as `generateClassLegacy` but is deprecated — update imports: `import { generateClass } from '@bobbykim/manguito-theme'`

  ### `mcl-collapse`
  - `MclCollapseA`: `slotBgColor` → `contentBgColor`, `accordion` prop removed — use `<AccordionGroup>` wrapper instead
  - `MclCollapseB`: `btnColor` → `triggerBgColor`, `accordion` prop removed — use `<AccordionGroup>` wrapper instead

  ### `mcl-forms`
  - `MclSelect`: `selectColor` → `optionHoverColor`, `invalidFeedback` → `noMatchText`
  - `MclInputText`, `MclTextArea`, `MclSelect`: `textcolor` → `textColor` (casing fixed)
  - `MclInputFile`: `isRequired` → `required`

  ### `mcl-header`
  - `drawerBtnBorder` → `showDrawerBorder` on header components
  - `navColor` → `bgColor` on NavDrawer pass-through

  ## New features

  ### `manguito-theme`
  - New `AccordionGroup` component — wrap `MclCollapseA`/`MclCollapseB` instances to enable accordion behavior
  - New `useCollapseState` composable — manages collapse/accordion state via provide/inject
  - New `useModalScrollLock` composable — manages scroll lock for overlays
  - `vToggle` and `vCollapse` directives deprecated with migration examples in README

  ## Improvements
  - Accessibility: `role`, `aria-*`, keyboard handlers added to Modal, Sidebar, Collapse, form inputs, and Tooltip components
  - Class resolution: `generateClass` rewritten with `class-variance-authority` (cva) — smaller bundle, type-safe variants
  - Build: migrated from Lerna to Turborepo + Changesets for parallel builds and independent versioning
  - Tests: Vitest infrastructure added; `manguito-theme` has initial test suite

### Patch Changes

- Updated dependencies [c7b5eaf]
  - @bobbykim/manguito-theme@1.0.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.9.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.9.2...@bobbykim/mcl-cards@0.9.3) (2026-04-28)

### Bug Fixes

- **manguito-theme,tsconfig:** fix tsconfig notation error, fix bugs main theme css file ([68f326d](https://github.com/bobbykim89/manguito-component-library/commit/68f326d329894e885a7614249db21e98432fd6e0))

## [0.9.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.9.1...@bobbykim/mcl-cards@0.9.2) (2026-01-28)

### Bug Fixes

- manguito theme restructure, fix missing declarations error ([0bda691](https://github.com/bobbykim89/manguito-component-library/commit/0bda691d5625b3086f9f9d21ee2caa705ca31ac9))

## [0.9.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.9.0...@bobbykim/mcl-cards@0.9.1) (2025-12-08)

**Note:** Version bump only for package @bobbykim/mcl-cards

# [0.9.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.8.5...@bobbykim/mcl-cards@0.9.0) (2025-09-07)

### Features

- **manguito-theme,mcl-cards:** add more glassmorphism config ([9d41706](https://github.com/bobbykim89/manguito-component-library/commit/9d417061b72cbe27a8a1269a49460ff46267dcc8))
- **manguito-theme,mcl-cards:** card image update, refactor, update story page ([734f6cd](https://github.com/bobbykim89/manguito-component-library/commit/734f6cd04d739467ef000a3a745318d94ef78d68))
- **manguito-theme,mcl-cards:** code refactor, code cleanup, add more example for mcl-card-a ([08a3508](https://github.com/bobbykim89/manguito-component-library/commit/08a3508bd73bb988ba8b475cdd9b92df938b54ad))
- **manguito-theme,mcl-cards:** fix variable inheritance issue, add glassmorphism ([8087f4c](https://github.com/bobbykim89/manguito-component-library/commit/8087f4ccc641b3698f943c002192276c9f73fd71))
- **manguito-theme:** init card base component ([808e04f](https://github.com/bobbykim89/manguito-component-library/commit/808e04fda5a75f86c7f08bcaf3f8e51dc56454d2))

### BREAKING CHANGES

- **manguito-theme,mcl-cards:** mcl-76
- **manguito-theme,mcl-cards:** mcl-76
- **manguito-theme:** mcl-76
- **manguito-theme,mcl-cards:** mcl-76

## [0.8.5](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.8.4...@bobbykim/mcl-cards@0.8.5) (2025-08-13)

**Note:** Version bump only for package @bobbykim/mcl-cards

## [0.8.4](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.8.3...@bobbykim/mcl-cards@0.8.4) (2025-08-06)

### Bug Fixes

- **mcl-cards:** update mcl-card-d ([06e95e0](https://github.com/bobbykim89/manguito-component-library/commit/06e95e060ea30bb446ec381a488747db275c0a49))

## [0.8.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.8.2...@bobbykim/mcl-cards@0.8.3) (2025-05-06)

**Note:** Version bump only for package @bobbykim/mcl-cards

## [0.8.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.8.1...@bobbykim/mcl-cards@0.8.2) (2025-03-21)

**Note:** Version bump only for package @bobbykim/mcl-cards

## [0.8.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.8.0...@bobbykim/mcl-cards@0.8.1) (2024-12-31)

**Note:** Version bump only for package @bobbykim/mcl-cards

# [0.8.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.7.5...@bobbykim/mcl-cards@0.8.0) (2024-12-13)

### Features

- resolve build error fix ([5f9d3c8](https://github.com/bobbykim89/manguito-component-library/commit/5f9d3c83bb82404ff09795e847e62e2a6c49df27))

## [0.7.5](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.7.4...@bobbykim/mcl-cards@0.7.5) (2024-09-15)

### Bug Fixes

- **mcl-cards:** fix issue where card images are not being displayed properly for mcl-card-b and mcl-card-c, refactor code ([b2fb429](https://github.com/bobbykim89/manguito-component-library/commit/b2fb42905af5c7fd53e7d3bfe7a530d45d8c8bac))

## [0.7.4](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.7.3...@bobbykim/mcl-cards@0.7.4) (2024-08-15)

**Note:** Version bump only for package @bobbykim/mcl-cards

## [0.7.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.7.2...@bobbykim/mcl-cards@0.7.3) (2024-07-13)

**Note:** Version bump only for package @bobbykim/mcl-cards

## [0.7.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.7.1...@bobbykim/mcl-cards@0.7.2) (2024-07-12)

**Note:** Version bump only for package @bobbykim/mcl-cards

## [0.7.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.7.0...@bobbykim/mcl-cards@0.7.1) (2024-04-23)

**Note:** Version bump only for package @bobbykim/mcl-cards

# [0.7.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.6.0...@bobbykim/mcl-cards@0.7.0) (2024-04-15)

### Features

- **components/\*:** add vite-plugin-dts ([765aec7](https://github.com/bobbykim89/manguito-component-library/commit/765aec738227b68b8483f8b3e02d1bd191b90f20))
- **manguito-theme,mcl-cards,mcl-carousel,mcl-collapse:** move index.ts file inside lib folder update mcl-cards,mcl-carousel,mcl-collapse components to be bundled on build process. update imports of story files accordingly ([d405a2e](https://github.com/bobbykim89/manguito-component-library/commit/d405a2e81deef1ea28e6fdb4fceb90398c56e467))
- **scripts,components/**/tsconfig.json:\*\* update scripts ([3ca588d](https://github.com/bobbykim89/manguito-component-library/commit/3ca588d692a2b9b685a1804696b1722d5f9fd874))

# [0.6.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.5.0...@bobbykim/mcl-cards@0.6.0) (2024-04-01)

### Features

- ready for production ([4e2fc04](https://github.com/bobbykim89/manguito-component-library/commit/4e2fc048edd67791b4e917e0a764f301d4c610cb))

# [0.5.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.3.0...@bobbykim/mcl-cards@0.5.0) (2024-03-24)

### Features

- build and release ([a372086](https://github.com/bobbykim89/manguito-component-library/commit/a3720861fb40dd6ec1d0e3dda1f06e2479967432))
- code refactor ([8a025e7](https://github.com/bobbykim89/manguito-component-library/commit/8a025e7cf870ff3dd0cb35878a08793e99ec5cef))
- **components/\*:** prepublish build ([c8eb95a](https://github.com/bobbykim89/manguito-component-library/commit/c8eb95a0ede6727bf183d2e9ad634ae64af1411d))
- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.4.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.3.0...@bobbykim/mcl-cards@0.4.0) (2024-03-21)

### Features

- code refactor ([8a025e7](https://github.com/bobbykim89/manguito-component-library/commit/8a025e7cf870ff3dd0cb35878a08793e99ec5cef))
- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.3.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-cards@0.2.0...@bobbykim/mcl-cards@0.3.0) (2024-02-27)

### Features

- **/components/**/README.md,/deprecated:\*\* update readme files, move deprecated packages to deprecated folder ([c0f8f7d](https://github.com/bobbykim89/manguito-component-library/commit/c0f8f7df158b8fcd99b4e3d191e02e3c8a9c144d))

# 0.2.0 (2024-02-27)

### Features

- **.storybook,mcl-cards:** add opengraph configuration, add mcl-cards components ([13a255c](https://github.com/bobbykim89/manguito-component-library/commit/13a255c26048ccc56ed837ebac0281ee23aaa03e))
- **manguito-theme,mcl-cards,mcl-header,mcl-footer,mcl-carousel:** add vueuse as one of dependencies, update code to make them ssr friendly ([119a327](https://github.com/bobbykim89/manguito-component-library/commit/119a327adf1ca9866e6ac063bce5acd4790db612))
- **mcl-card-d:** update gradient handling method ([4adcd5d](https://github.com/bobbykim89/manguito-component-library/commit/4adcd5d8522a761485ff09e3334ed3cd2bb50ac1))
- **mcl-card-d:** update prop name, add story file ([1c8e5a1](https://github.com/bobbykim89/manguito-component-library/commit/1c8e5a1fde09070e5366155b0d899cbc5d5348a4))
- **mcl-cards:** update prop name, add story files ([d3b4609](https://github.com/bobbykim89/manguito-component-library/commit/d3b460968bfd4cb8213e29b16da8f615477e4487))
- **stories/\*:** ran package:build to build type declaration, move deprecated story files into deprecated folder ([ffc487d](https://github.com/bobbykim89/manguito-component-library/commit/ffc487dbcc093be7a3ccfeae98c5e10e8372a0e3))
- **stories:** add story for mcl-card-b ([7470f0d](https://github.com/bobbykim89/manguito-component-library/commit/7470f0ddee5b3ba3c9f5c37e52bd37f6a1a75202))
