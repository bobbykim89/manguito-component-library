# Change Log

## 0.13.1

### Patch Changes

- Updated dependencies [4d5b2d5]
- Updated dependencies [a44c044]
  - @bobbykim/manguito-theme@2.0.0

## 0.13.0

### Minor Changes

- 4fc6fa2: Keyboard and screen-reader fixes for `MclCarouselA` (#133).
  - **The navigation buttons keep focus at the ends.** Changes: they use `aria-disabled` instead of `disabled`, so a keyboard user who presses Next until the end stays on the button. A press while dimmed does nothing and emits nothing. They look the same.
  - **The buttons are renamed** "Previous cards" and "Next cards" (were "previous" and "next"). They are `type="button"`, so they no longer submit an enclosing `<form>`, and they point at the card row with `aria-controls`.
  - **Cards out of view follow keyboard focus.** When Tab or Shift+Tab reaches a card that isn't fully visible, the carousel slides to show it. This move emits no event. Mouse and touch behave as before.
  - **Carousel semantics.** The section is a carousel region named by its title. A hidden status message announces which cards are in view after a button press ("Cards 2 to 4 of 8").
  - **New `titleLevel` prop** (`'h1'`–`'h4'`, default `'h2'`) sets the title's heading element; the output is unchanged by default.
  - **New `slideAttrs(index)` slot prop.** Bind it on each card (`v-bind="slideAttrs(i)"`) to label it as slide "n of total". It's optional.
  - **Reduced motion.** The cards move instantly when the user prefers reduced motion. Changes: this also fixes the carousel stopping after one move when its slide transition was turned off.

### Patch Changes

- 6bfe8b7: `MclCarouselA` (`title`, `tagLine`): HTML in these props is now sanitized before rendering (`inline` profile). Scripts, event handlers and `javascript:` URLs are removed, as is markup outside the allowed list (its text is kept).
- Updated dependencies [8263abd]
- Updated dependencies [65eaf81]
  - @bobbykim/manguito-theme@1.7.0

## 0.12.0

### Minor Changes

- b54519d: Breaking: requires `@bobbykim/manguito-theme` 1.6.0 or later CSS (`mcl-theme-v4.css`); with an older theme CSS, focus rings on these components do not compile. The previous and next arrows use the shared two-tone keyboard focus ring instead of a ring in the button colour (which was 1.37:1 on a light background with the default `light-4` buttons), and no longer show a ring after a click.

### Patch Changes

- Updated dependencies [b54519d]
  - @bobbykim/manguito-theme@1.6.0

## 0.11.5

### Patch Changes

- 54ca461: Decorative inline SVGs (chevrons, arrows, close icons, section dividers) now have `aria-hidden="true"` and `focusable="false"`, so screen readers skip them and they never take keyboard focus. Every one sits in a control that is already named, or is pure decoration, so no accessible name changes.
- Updated dependencies [8a4d9d5]
- Updated dependencies [54ca461]
- Updated dependencies [fbb2d62]
  - @bobbykim/manguito-theme@1.5.0

## 0.11.4

### Patch Changes

- Updated dependencies [2a62c2b]
- Updated dependencies [3a25bb5]
  - @bobbykim/manguito-theme@1.4.0

## 0.11.3

### Patch Changes

- Updated dependencies [c75a690]
- Updated dependencies [33b310c]
- Updated dependencies [048e61e]
  - @bobbykim/manguito-theme@1.3.0

## 0.11.2

### Patch Changes

- Updated dependencies [4555aee]
- Updated dependencies [8abf510]
  - @bobbykim/manguito-theme@1.2.0

## 0.11.1

### Patch Changes

- Updated dependencies [dfe8f35]
  - @bobbykim/manguito-theme@1.1.0

## 0.11.0

### Minor Changes

- b430e11: Refactor `MclCarouselA` internals with no change to its rendered output.
  - Slide mechanics moved into a `useCarouselSlide` composable, leaving the SFC to
    handle props, derived classes, and the template.
  - Slide distance is now measured from the DOM instead of a hardcoded
    `SpacingLevel`-to-px table. The old table assumed a 16px root font size and
    ignored consumer `--mcl-spacing-*` overrides, so the carousel could stop
    short of, or overshoot, each card. Measuring also aligns cards of differing
    widths correctly.
  - Cards are discovered from the DOM rather than collected through the `setRef`
    slot prop, which accumulated one stale entry per card per re-render and
    retained detached component instances. `setRef` is now a deprecated no-op:
    existing `:ref="(el) => setRef(el)"` bindings keep working and can be removed.
  - The transition guard now ignores `transitionend` events bubbling up from
    cards, so a card's own transition no longer releases it early.
  - New type exports: `BtnNav` and `MclCarouselASlotProps`, which documents the
    `carousel` slot props.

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

## [0.9.5](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.9.4...@bobbykim/mcl-carousel@0.9.5) (2026-04-28)

### Bug Fixes

- **manguito-theme,tsconfig:** fix tsconfig notation error, fix bugs main theme css file ([68f326d](https://github.com/bobbykim89/manguito-component-library/commit/68f326d329894e885a7614249db21e98432fd6e0))

## [0.9.4](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.9.3...@bobbykim/mcl-carousel@0.9.4) (2026-01-28)

### Bug Fixes

- manguito theme restructure, fix missing declarations error ([0bda691](https://github.com/bobbykim89/manguito-component-library/commit/0bda691d5625b3086f9f9d21ee2caa705ca31ac9))

## [0.9.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.9.2...@bobbykim/mcl-carousel@0.9.3) (2025-12-08)

**Note:** Version bump only for package @bobbykim/mcl-carousel

## [0.9.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.9.1...@bobbykim/mcl-carousel@0.9.2) (2025-09-07)

**Note:** Version bump only for package @bobbykim/mcl-carousel

## [0.9.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.9.0...@bobbykim/mcl-carousel@0.9.1) (2025-08-13)

**Note:** Version bump only for package @bobbykim/mcl-carousel

# [0.9.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.8.3...@bobbykim/mcl-carousel@0.9.0) (2025-08-06)

### Features

- **manguito-theme:** refactor and bug fix ([6d4eb9a](https://github.com/bobbykim89/manguito-component-library/commit/6d4eb9a3da074dadcbcdef561c2574bf3f6f1d9e))

## [0.8.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.8.2...@bobbykim/mcl-carousel@0.8.3) (2025-05-06)

**Note:** Version bump only for package @bobbykim/mcl-carousel

## [0.8.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.8.1...@bobbykim/mcl-carousel@0.8.2) (2025-03-21)

**Note:** Version bump only for package @bobbykim/mcl-carousel

## [0.8.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.8.0...@bobbykim/mcl-carousel@0.8.1) (2024-12-31)

**Note:** Version bump only for package @bobbykim/mcl-carousel

# [0.8.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.7.3...@bobbykim/mcl-carousel@0.8.0) (2024-12-13)

### Features

- resolve build error fix ([5f9d3c8](https://github.com/bobbykim89/manguito-component-library/commit/5f9d3c83bb82404ff09795e847e62e2a6c49df27))

## [0.7.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.7.2...@bobbykim/mcl-carousel@0.7.3) (2024-08-15)

**Note:** Version bump only for package @bobbykim/mcl-carousel

## [0.7.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.7.1...@bobbykim/mcl-carousel@0.7.2) (2024-07-13)

**Note:** Version bump only for package @bobbykim/mcl-carousel

## [0.7.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.7.0...@bobbykim/mcl-carousel@0.7.1) (2024-07-12)

**Note:** Version bump only for package @bobbykim/mcl-carousel

# [0.7.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.6.0...@bobbykim/mcl-carousel@0.7.0) (2024-04-23)

### Features

- **manguito-theme,-mcl-carousel:** update type definition for dropdown components, code refactor on mcl-carousel ([6b36c73](https://github.com/bobbykim89/manguito-component-library/commit/6b36c73a70b188886a66416c14e50ed37826406a))

# [0.6.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.5.1...@bobbykim/mcl-carousel@0.6.0) (2024-04-15)

### Features

- **components/\*:** add vite-plugin-dts ([765aec7](https://github.com/bobbykim89/manguito-component-library/commit/765aec738227b68b8483f8b3e02d1bd191b90f20))
- **manguito-theme,mcl-cards,mcl-carousel,mcl-collapse:** move index.ts file inside lib folder update mcl-cards,mcl-carousel,mcl-collapse components to be bundled on build process. update imports of story files accordingly ([d405a2e](https://github.com/bobbykim89/manguito-component-library/commit/d405a2e81deef1ea28e6fdb4fceb90398c56e467))
- **scripts,components/**/tsconfig.json:\*\* update scripts ([3ca588d](https://github.com/bobbykim89/manguito-component-library/commit/3ca588d692a2b9b685a1804696b1722d5f9fd874))

## [0.5.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.5.0...@bobbykim/mcl-carousel@0.5.1) (2024-04-01)

**Note:** Version bump only for package @bobbykim/mcl-carousel

# [0.5.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.3.0...@bobbykim/mcl-carousel@0.5.0) (2024-03-24)

### Features

- build and release ([a372086](https://github.com/bobbykim89/manguito-component-library/commit/a3720861fb40dd6ec1d0e3dda1f06e2479967432))
- **components/\*:** prepublish build ([c8eb95a](https://github.com/bobbykim89/manguito-component-library/commit/c8eb95a0ede6727bf183d2e9ad634ae64af1411d))
- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.4.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.3.0...@bobbykim/mcl-carousel@0.4.0) (2024-03-21)

### Features

- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.3.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-carousel@0.2.0...@bobbykim/mcl-carousel@0.3.0) (2024-02-27)

### Features

- **/components/**/README.md,/deprecated:\*\* update readme files, move deprecated packages to deprecated folder ([c0f8f7d](https://github.com/bobbykim89/manguito-component-library/commit/c0f8f7df158b8fcd99b4e3d191e02e3c8a9c144d))

# 0.2.0 (2024-02-27)

### Features

- **manguito-theme,mcl-cards,mcl-header,mcl-footer,mcl-carousel:** add vueuse as one of dependencies, update code to make them ssr friendly ([119a327](https://github.com/bobbykim89/manguito-component-library/commit/119a327adf1ca9866e6ac063bce5acd4790db612))
- **mcl-carousel:** add mcl-carousel package ([6e03649](https://github.com/bobbykim89/manguito-component-library/commit/6e03649aaf8aca8902db71dcc60e38d75a1533fd))
- **stories/\*:** ran package:build to build type declaration, move deprecated story files into deprecated folder ([ffc487d](https://github.com/bobbykim89/manguito-component-library/commit/ffc487dbcc093be7a3ccfeae98c5e10e8372a0e3))
