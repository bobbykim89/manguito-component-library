# Change Log

## 0.9.1

### Patch Changes

- 791e2c2: Fix an error when clicking the title or a menu link in `MclHeaderB` with no submenus.
- acff41b: `MclHeaderA`: browser shortcuts that use Alt, Ctrl or Meta with Arrow Up or Down, such as Cmd+Down (scroll to the end of the page), now work while a desktop dropdown is open instead of moving focus (#160).
- Updated dependencies [4d5b2d5]
- Updated dependencies [a44c044]
  - @bobbykim/manguito-theme@2.0.0

## 0.9.0

### Minor Changes

- 01e1e96: Keyboard and screen-reader fixes for `MclHeaderA` and `MclHeaderB` (#131).
  - **The site title is no longer a heading by default.** It was a hard-coded `<h2>` (`MclHeaderA`) or `<h3>` (`MclHeaderB`) on every page. It now renders as a `<span>` with the same look. To keep a heading, set the new `titleLevel` prop (`'h1'`–`'h4'`).
  - **The logo link** is out of the tab order and hidden from screen readers (`tabindex="-1"`, `aria-hidden="true"`); the title link next to it carries the name. Mouse clicks are unchanged.
  - **New `current` flag** on `MenuItemType` (menu items and submenu children). The link gets `aria-current="page"` and keeps its highlight on.
  - **`showHighlight: false` now takes effect in `MclHeaderA`.** The prop never reached the nav links and submenus, so the highlight bar always showed. Sites that set it to `false` will no longer see the bar under nav links or the tinted strip in mobile submenus.
  - **Submenu buttons** (desktop dropdown, mobile and sidebar collapses) have `aria-expanded`, `aria-controls` and `type="button"`. Panel ids are generated per instance (`useId()`), no longer built from the item title.
  - **Focus is no longer lost** when a choice closes what held it:
    - The desktop dropdown returns focus to its button.
    - A `MclHeaderB` sidebar submenu moves focus to its button. After a mouse click on a child, that button keeps its focus highlight until the next click, as the sidebar links already do.
    - Both mobile menus return focus to the menu button (also covered by tests now).
  - **Desktop dropdown arrow keys** (`MclHeaderA`): Up and Down are handled on `keydown` (was `keyup`), only while the dropdown is open and focus is on its button or a link. They call `preventDefault()`, no longer throw, follow the focused link, and stop at the first and last link.
  - **New-tab links** (`target: '_blank'`) include hidden "(opens in a new tab)" text.
  - **Focus ring.** `MclHeaderA`'s nav links and submenu buttons use the shared focus ring instead of `outline-none`.

  Needs the `@bobbykim/manguito-theme` minor release from the pending #128 changeset (the dropdown attributes and the focus return in the dropdown and both mobile menus come from it). The two publish together.

### Patch Changes

- bab17ac: `MclHeaderA` (`title`, menu item titles), `MclHeaderB` (`title`): HTML in these props is now sanitized before rendering (`inline` profile). Scripts, event handlers and `javascript:` URLs are removed, as is markup outside the allowed list (its text is kept).
- Updated dependencies [8263abd]
- Updated dependencies [65eaf81]
  - @bobbykim/manguito-theme@1.7.0

## 0.8.9

### Patch Changes

- Updated dependencies [b54519d]
  - @bobbykim/manguito-theme@1.6.0

## 0.8.8

### Patch Changes

- 54ca461: Decorative inline SVGs (chevrons, arrows, close icons, section dividers) now have `aria-hidden="true"` and `focusable="false"`, so screen readers skip them and they never take keyboard focus. Every one sits in a control that is already named, or is pure decoration, so no accessible name changes.
- Updated dependencies [8a4d9d5]
- Updated dependencies [54ca461]
- Updated dependencies [fbb2d62]
  - @bobbykim/manguito-theme@1.5.0

## 0.8.7

### Patch Changes

- fd7a161: `showDrawerBorder` on `MclHeaderA` and `MclHeaderB` now takes effect: it was passed to the base header under a name it doesn't declare, so the menu button always had a border. `scrollDistance` on `MclHeaderA` now reaches the base header too, so it sets how far the page scrolls before a `fadeInOnScroll` header fades (it was always 50px).

## 0.8.6

### Patch Changes

- 2a62c2b: Accessibility fixes from an axe and keyboard audit:
  - Buttons inside `.btn-group` show the standard focus ring again (`outline: none` had removed it), and the focused button is raised so its neighbours don't cover the ring.
  - `Alert`'s dismiss button is named (new `dismissLabel` prop, default "Dismiss"), hides its icon from screen readers, and no longer submits a surrounding form.
  - `HeaderHorizontal`, `HeaderVertical`, `MclHeaderA` and `MclHeaderB` take `navLabel` (default "Main") for their `<nav>` landmarks and `menuLabel` (default "Menu") for the mobile menu button. The button's name no longer flips between "Open" and "Close"; `aria-expanded` carries the state.
  - `MclFooterA` takes `navLabel` (default "Footer"). Its social links are plain links (no `role="button"`), get `rel="noopener noreferrer"`, and are named by site with "(opens in new tab)".

- Updated dependencies [2a62c2b]
- Updated dependencies [3a25bb5]
  - @bobbykim/manguito-theme@1.4.0

## 0.8.5

### Patch Changes

- Updated dependencies [c75a690]
- Updated dependencies [33b310c]
- Updated dependencies [048e61e]
  - @bobbykim/manguito-theme@1.3.0

## 0.8.4

### Patch Changes

- Updated dependencies [4555aee]
- Updated dependencies [8abf510]
  - @bobbykim/manguito-theme@1.2.0

## 0.8.3

### Patch Changes

- Updated dependencies [dfe8f35]
  - @bobbykim/manguito-theme@1.1.0

## 0.8.2

### Patch Changes

- de8957f: Update the documentation site URL to https://manguito-component-library.bobbykim.dev

  The `homepage` field and all README links now point at the new custom domain
  instead of the previous `manguito-component-library.vercel.app` address.

- Updated dependencies [de8957f]
  - @bobbykim/manguito-theme@1.0.2

## 0.8.1

### Patch Changes

- f82364e: Formatting-only release: Prettier was reapplied across the repo after a
  misconfigured `tailwindStylesheet` was fixed, which sorted Tailwind class
  attributes and normalized wrapping in every package's source.

  No public API, prop, or behavior changes. Class order within a `class`
  attribute does not affect CSS resolution, so rendered output is identical —
  only the shipped bundle text differs.

- Updated dependencies [f82364e]
  - @bobbykim/manguito-theme@1.0.1

## 0.8.0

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

## [0.7.9](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.7.8...@bobbykim/mcl-header@0.7.9) (2026-04-28)

### Bug Fixes

- **manguito-theme,tsconfig:** fix tsconfig notation error, fix bugs main theme css file ([68f326d](https://github.com/bobbykim89/manguito-component-library/commit/68f326d329894e885a7614249db21e98432fd6e0))

## [0.7.8](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.7.7...@bobbykim/mcl-header@0.7.8) (2026-01-28)

### Bug Fixes

- manguito theme restructure, fix missing declarations error ([0bda691](https://github.com/bobbykim89/manguito-component-library/commit/0bda691d5625b3086f9f9d21ee2caa705ca31ac9))

## [0.7.7](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.7.6...@bobbykim/mcl-header@0.7.7) (2025-12-08)

**Note:** Version bump only for package @bobbykim/mcl-header

## [0.7.6](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.7.5...@bobbykim/mcl-header@0.7.6) (2025-09-07)

**Note:** Version bump only for package @bobbykim/mcl-header

## [0.7.5](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.7.4...@bobbykim/mcl-header@0.7.5) (2025-08-13)

**Note:** Version bump only for package @bobbykim/mcl-header

## [0.7.4](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.7.3...@bobbykim/mcl-header@0.7.4) (2025-08-06)

**Note:** Version bump only for package @bobbykim/mcl-header

## [0.7.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.7.2...@bobbykim/mcl-header@0.7.3) (2025-05-06)

**Note:** Version bump only for package @bobbykim/mcl-header

## [0.7.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.7.1...@bobbykim/mcl-header@0.7.2) (2025-03-21)

**Note:** Version bump only for package @bobbykim/mcl-header

## [0.7.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.7.0...@bobbykim/mcl-header@0.7.1) (2024-12-31)

**Note:** Version bump only for package @bobbykim/mcl-header

# [0.7.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.6.4...@bobbykim/mcl-header@0.7.0) (2024-12-13)

### Features

- resolve build error fix ([5f9d3c8](https://github.com/bobbykim89/manguito-component-library/commit/5f9d3c83bb82404ff09795e847e62e2a6c49df27))

## [0.6.4](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.6.3...@bobbykim/mcl-header@0.6.4) (2024-08-15)

**Note:** Version bump only for package @bobbykim/mcl-header

## [0.6.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.6.2...@bobbykim/mcl-header@0.6.3) (2024-07-13)

**Note:** Version bump only for package @bobbykim/mcl-header

## [0.6.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.6.1...@bobbykim/mcl-header@0.6.2) (2024-07-12)

**Note:** Version bump only for package @bobbykim/mcl-header

## [0.6.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.6.0...@bobbykim/mcl-header@0.6.1) (2024-04-23)

**Note:** Version bump only for package @bobbykim/mcl-header

# [0.6.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.5.1...@bobbykim/mcl-header@0.6.0) (2024-04-15)

### Features

- **components/\*:** add vite-plugin-dts ([765aec7](https://github.com/bobbykim89/manguito-component-library/commit/765aec738227b68b8483f8b3e02d1bd191b90f20))
- **src/components:** finish updating rest of components ([bfbd4b1](https://github.com/bobbykim89/manguito-component-library/commit/bfbd4b15dcae4a244de1ac15836fa74870d20818))

## [0.5.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.5.0...@bobbykim/mcl-header@0.5.1) (2024-04-01)

**Note:** Version bump only for package @bobbykim/mcl-header

# [0.5.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.3.0...@bobbykim/mcl-header@0.5.0) (2024-03-24)

### Features

- build and release ([a372086](https://github.com/bobbykim89/manguito-component-library/commit/a3720861fb40dd6ec1d0e3dda1f06e2479967432))
- code refactor ([8a025e7](https://github.com/bobbykim89/manguito-component-library/commit/8a025e7cf870ff3dd0cb35878a08793e99ec5cef))
- **components/\*:** prepublish build ([c8eb95a](https://github.com/bobbykim89/manguito-component-library/commit/c8eb95a0ede6727bf183d2e9ad634ae64af1411d))
- **mcl-header-a:** wip) update mcl-header-a ([344a13f](https://github.com/bobbykim89/manguito-component-library/commit/344a13f3cd25c6b02fc99866f19ae65bc89d9ec5))
- **mcl-header-b:** add mobile layout for mcl-header-b ([ca961ec](https://github.com/bobbykim89/manguito-component-library/commit/ca961ecbaecab1d2e879cb62e905e713878539c0))
- **mcl-header-b:** add more layouts for desktop screen ([bfd1c7e](https://github.com/bobbykim89/manguito-component-library/commit/bfd1c7e8ed3d9b839bea0dd1a7c3b5740a345c41))
- **mcl-header-b:** finalize mcl-header-a component ([4a6a627](https://github.com/bobbykim89/manguito-component-library/commit/4a6a6273e6675f8ddbd3a94b0fa21ad06ac7dcad))
- **mcl-header-b:** fix minor issues with mcl closing collapses in menu item click, update text color of menu items ([1ecfcf3](https://github.com/bobbykim89/manguito-component-library/commit/1ecfcf3ec474e6a6097a34bb9861cbb680280530))
- **mcl-header-b:** wip) adding story file for mcl-header-b ([2a80675](https://github.com/bobbykim89/manguito-component-library/commit/2a8067553df9a138398aef2a898ebdf3b4a9a268))
- **mcl-header:** code refactor ([a761b16](https://github.com/bobbykim89/manguito-component-library/commit/a761b16dbad92a680775fcf46692f02ac026d605))
- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.4.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.3.0...@bobbykim/mcl-header@0.4.0) (2024-03-21)

### Features

- code refactor ([8a025e7](https://github.com/bobbykim89/manguito-component-library/commit/8a025e7cf870ff3dd0cb35878a08793e99ec5cef))
- **mcl-header-a:** wip) update mcl-header-a ([344a13f](https://github.com/bobbykim89/manguito-component-library/commit/344a13f3cd25c6b02fc99866f19ae65bc89d9ec5))
- **mcl-header-b:** add mobile layout for mcl-header-b ([ca961ec](https://github.com/bobbykim89/manguito-component-library/commit/ca961ecbaecab1d2e879cb62e905e713878539c0))
- **mcl-header-b:** add more layouts for desktop screen ([bfd1c7e](https://github.com/bobbykim89/manguito-component-library/commit/bfd1c7e8ed3d9b839bea0dd1a7c3b5740a345c41))
- **mcl-header-b:** finalize mcl-header-a component ([4a6a627](https://github.com/bobbykim89/manguito-component-library/commit/4a6a6273e6675f8ddbd3a94b0fa21ad06ac7dcad))
- **mcl-header-b:** fix minor issues with mcl closing collapses in menu item click, update text color of menu items ([1ecfcf3](https://github.com/bobbykim89/manguito-component-library/commit/1ecfcf3ec474e6a6097a34bb9861cbb680280530))
- **mcl-header-b:** wip) adding story file for mcl-header-b ([2a80675](https://github.com/bobbykim89/manguito-component-library/commit/2a8067553df9a138398aef2a898ebdf3b4a9a268))
- **mcl-header:** code refactor ([a761b16](https://github.com/bobbykim89/manguito-component-library/commit/a761b16dbad92a680775fcf46692f02ac026d605))
- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.3.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-header@0.2.0...@bobbykim/mcl-header@0.3.0) (2024-02-27)

### Features

- **/components/**/README.md,/deprecated:\*\* update readme files, move deprecated packages to deprecated folder ([c0f8f7d](https://github.com/bobbykim89/manguito-component-library/commit/c0f8f7df158b8fcd99b4e3d191e02e3c8a9c144d))

# 0.2.0 (2024-02-27)

### Features

- **manguito-theme,mcl-cards,mcl-header,mcl-footer,mcl-carousel:** add vueuse as one of dependencies, update code to make them ssr friendly ([119a327](https://github.com/bobbykim89/manguito-component-library/commit/119a327adf1ca9866e6ac063bce5acd4790db612))
- **mcl-container:** add mcl-container-b with story page ([95b522d](https://github.com/bobbykim89/manguito-component-library/commit/95b522d61a9a86422c5fbb8105a27a3957d453ac))
- **mcl-header:** init mcl-header package and add mcl-header-a component ([29fe8d7](https://github.com/bobbykim89/manguito-component-library/commit/29fe8d7b62bed93d307f340e9a378f1dfe58a03a))
- **stories/\*:** ran package:build to build type declaration, move deprecated story files into deprecated folder ([ffc487d](https://github.com/bobbykim89/manguito-component-library/commit/ffc487dbcc093be7a3ccfeae98c5e10e8372a0e3))
