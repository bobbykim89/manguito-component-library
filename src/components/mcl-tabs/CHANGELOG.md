# Change Log

## 0.13.1

### Patch Changes

- 4d5b2d5: `MclTabsA`: browser shortcuts that use Alt, Ctrl or Meta with the arrow, Home or End keys, such as Alt+Left (Back), now work while a tab has focus instead of switching tabs (#146).
- Updated dependencies [4d5b2d5]
- Updated dependencies [a44c044]
  - @bobbykim/manguito-theme@2.0.0

## 0.13.0

### Minor Changes

- 8af95b6: Keyboard and screen-reader fixes for `MclTabsA` (#132).
  - **Tabs use the shared tab behaviour.** Each tab has an id, `role="tab"`, `aria-selected`, `aria-controls` (pointing at its panel, already in the server-rendered HTML) and a roving `tabindex`, and each panel is labelled by its tab.
    - The selected tab is no longer `disabled`. It is the tab set's single Tab stop, and focus stays on a tab after it is clicked.
    - **Arrow Right / Arrow Left** (wrapping), **Home** and **End** move focus and select the tab. The tab reached is scrolled clear of the scroll buttons.
    - Tabs are `type="button"` and show the shared focus ring (replacing `focus:outline-none`).
  - **Tab titles are no longer headings.** Changes: each title is a `<span>` (was an `<h3>`) with the same classes, so the look is unchanged.
  - **The scroll buttons are mouse and touch helpers.** Changes: they are hidden from assistive technology (`aria-hidden="true"`, no `aria-label`), out of the Tab order (`tabindex="-1"`) and never take focus when pressed. They are at least 24px wide, and scroll instantly when the user prefers reduced motion.
  - **`tab-click` also fires on keyboard selection.** Changes: it is emitted with the `KeyboardEvent` and the newly selected tab's title when arrow keys, Home or End change the tab. The payload is still `(event, title)`, and it is still not emitted for the tab that is already selected.

  Needs the `@bobbykim/manguito-theme` minor release from the pending #128 changeset (`manguito-theme-a11y`; `tabAttrs` comes from its tabs). The two publish together.

### Patch Changes

- dcb20a8: `MclTabsA` (tab `content`): HTML in `content` is now sanitized before rendering (`rich` profile). Scripts, event handlers and `javascript:` URLs are removed, as is markup outside the allowed list (its text is kept). Content that disappears from tabs: `<iframe>` (for example video embeds), `<object>` and `<embed>`, form controls, `<style>`, SVG and MathML.
- Updated dependencies [8263abd]
- Updated dependencies [65eaf81]
  - @bobbykim/manguito-theme@1.7.0

## 0.12.8

### Patch Changes

- Updated dependencies [b54519d]
  - @bobbykim/manguito-theme@1.6.0

## 0.12.7

### Patch Changes

- 54ca461: Decorative inline SVGs (chevrons, arrows, close icons, section dividers) now have `aria-hidden="true"` and `focusable="false"`, so screen readers skip them and they never take keyboard focus. Every one sits in a control that is already named, or is pure decoration, so no accessible name changes.
- Updated dependencies [8a4d9d5]
- Updated dependencies [54ca461]
- Updated dependencies [fbb2d62]
  - @bobbykim/manguito-theme@1.5.0

## 0.12.6

### Patch Changes

- Updated dependencies [2a62c2b]
- Updated dependencies [3a25bb5]
  - @bobbykim/manguito-theme@1.4.0

## 0.12.5

### Patch Changes

- Updated dependencies [c75a690]
- Updated dependencies [33b310c]
- Updated dependencies [048e61e]
  - @bobbykim/manguito-theme@1.3.0

## 0.12.4

### Patch Changes

- Updated dependencies [4555aee]
- Updated dependencies [8abf510]
  - @bobbykim/manguito-theme@1.2.0

## 0.12.3

### Patch Changes

- Updated dependencies [dfe8f35]
  - @bobbykim/manguito-theme@1.1.0

## 0.12.2

### Patch Changes

- de8957f: Update the documentation site URL to https://manguito-component-library.bobbykim.dev

  The `homepage` field and all README links now point at the new custom domain
  instead of the previous `manguito-component-library.vercel.app` address.

- Updated dependencies [de8957f]
  - @bobbykim/manguito-theme@1.0.2

## 0.12.1

### Patch Changes

- f82364e: Formatting-only release: Prettier was reapplied across the repo after a
  misconfigured `tailwindStylesheet` was fixed, which sorted Tailwind class
  attributes and normalized wrapping in every package's source.

  No public API, prop, or behavior changes. Class order within a `class`
  attribute does not affect CSS resolution, so rendered output is identical —
  only the shipped bundle text differs.

- Updated dependencies [f82364e]
  - @bobbykim/manguito-theme@1.0.1

## 0.12.0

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

## [0.11.5](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.11.4...@bobbykim/mcl-tabs@0.11.5) (2026-04-28)

### Bug Fixes

- **manguito-theme,tsconfig:** fix tsconfig notation error, fix bugs main theme css file ([68f326d](https://github.com/bobbykim89/manguito-component-library/commit/68f326d329894e885a7614249db21e98432fd6e0))

## [0.11.4](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.11.3...@bobbykim/mcl-tabs@0.11.4) (2026-01-28)

**Note:** Version bump only for package @bobbykim/mcl-tabs

## [0.11.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.11.2...@bobbykim/mcl-tabs@0.11.3) (2025-12-08)

**Note:** Version bump only for package @bobbykim/mcl-tabs

## [0.11.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.11.1...@bobbykim/mcl-tabs@0.11.2) (2025-09-07)

**Note:** Version bump only for package @bobbykim/mcl-tabs

## [0.11.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.11.0...@bobbykim/mcl-tabs@0.11.1) (2025-08-13)

**Note:** Version bump only for package @bobbykim/mcl-tabs

# [0.11.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.10.3...@bobbykim/mcl-tabs@0.11.0) (2025-08-06)

### Features

- **manguito-theme/,-mcl-tabs/:** add outline related options for mcl class, update mcl-tabs-a ([7f5f5eb](https://github.com/bobbykim89/manguito-component-library/commit/7f5f5eb32ea34105408ac6ce31c7bed690d99afb))

## [0.10.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.10.2...@bobbykim/mcl-tabs@0.10.3) (2025-05-06)

**Note:** Version bump only for package @bobbykim/mcl-tabs

## [0.10.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.10.1...@bobbykim/mcl-tabs@0.10.2) (2025-03-21)

**Note:** Version bump only for package @bobbykim/mcl-tabs

## [0.10.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.10.0...@bobbykim/mcl-tabs@0.10.1) (2024-12-31)

**Note:** Version bump only for package @bobbykim/mcl-tabs

# [0.10.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.9.0...@bobbykim/mcl-tabs@0.10.0) (2024-12-13)

### Features

- **components/mcl-tabs:** update mcl-tabs component ([f8fb3f7](https://github.com/bobbykim89/manguito-component-library/commit/f8fb3f79efd19e9d9acf1aa3bbac71fca552fc03))
- **mcl-tabs:** add new prop: display-scroll-buttons ([8090a3d](https://github.com/bobbykim89/manguito-component-library/commit/8090a3d67401eda69e0ad18bf3e5fca14b38bd75))
- **mcl-tabs:** bug fix ([81db400](https://github.com/bobbykim89/manguito-component-library/commit/81db4001d5e99e57d1c3cd0cf5026fd69f73923e))
- **mcl-tabs:** mcl-tabs ui update ([0111f43](https://github.com/bobbykim89/manguito-component-library/commit/0111f43dfbea0865fc3037ca36e58d91a717376d))
- resolve build error fix ([5f9d3c8](https://github.com/bobbykim89/manguito-component-library/commit/5f9d3c83bb82404ff09795e847e62e2a6c49df27))

# [0.9.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.8.3...@bobbykim/mcl-tabs@0.9.0) (2024-09-12)

### Features

- **mcl-tabs:** refactor mcl-tabs using base component ([91450d1](https://github.com/bobbykim89/manguito-component-library/commit/91450d11141f389a3ad0a178656cb5a64f0c2fb1))

## [0.8.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.8.2...@bobbykim/mcl-tabs@0.8.3) (2024-08-15)

**Note:** Version bump only for package @bobbykim/mcl-tabs

## [0.8.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.8.1...@bobbykim/mcl-tabs@0.8.2) (2024-07-13)

**Note:** Version bump only for package @bobbykim/mcl-tabs

## [0.8.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.8.0...@bobbykim/mcl-tabs@0.8.1) (2024-07-12)

**Note:** Version bump only for package @bobbykim/mcl-tabs

# [0.8.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.7.0...@bobbykim/mcl-tabs@0.8.0) (2024-04-23)

### Features

- **.gitignore,mcl-tabs:** include .vscode folder, update accessibility of mcl-tabs ([a6f5b08](https://github.com/bobbykim89/manguito-component-library/commit/a6f5b08c1b5d0119e1e5f99232f5b3989c539459))
- **mcl-tabs:** minor type update ([9175233](https://github.com/bobbykim89/manguito-component-library/commit/9175233e50287661daa7c8e2faba27a37123235d))

# [0.7.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.6.0...@bobbykim/mcl-tabs@0.7.0) (2024-04-15)

### Features

- **components/\*:** add vite-plugin-dts ([765aec7](https://github.com/bobbykim89/manguito-component-library/commit/765aec738227b68b8483f8b3e02d1bd191b90f20))
- **src/components:** finish updating rest of components ([bfbd4b1](https://github.com/bobbykim89/manguito-component-library/commit/bfbd4b15dcae4a244de1ac15836fa74870d20818))

# [0.6.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.5.0...@bobbykim/mcl-tabs@0.6.0) (2024-04-01)

### Features

- ready for production ([4e2fc04](https://github.com/bobbykim89/manguito-component-library/commit/4e2fc048edd67791b4e917e0a764f301d4c610cb))

# [0.5.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.3.0...@bobbykim/mcl-tabs@0.5.0) (2024-03-24)

### Features

- build and release ([a372086](https://github.com/bobbykim89/manguito-component-library/commit/a3720861fb40dd6ec1d0e3dda1f06e2479967432))
- **components/\*:** prepublish build ([c8eb95a](https://github.com/bobbykim89/manguito-component-library/commit/c8eb95a0ede6727bf183d2e9ad634ae64af1411d))
- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.4.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.3.0...@bobbykim/mcl-tabs@0.4.0) (2024-03-21)

### Features

- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.3.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-tabs@0.2.0...@bobbykim/mcl-tabs@0.3.0) (2024-02-27)

### Features

- **/components/**/README.md,/deprecated:\*\* update readme files, move deprecated packages to deprecated folder ([c0f8f7d](https://github.com/bobbykim89/manguito-component-library/commit/c0f8f7df158b8fcd99b4e3d191e02e3c8a9c144d))

# 0.2.0 (2024-02-27)

### Features

- **mcl-tabs:** initialize mcl-tabs-a ([192d757](https://github.com/bobbykim89/manguito-component-library/commit/192d757c406b63214b01669cd3366f038093b63b))
- **stories/\*:** ran package:build to build type declaration, move deprecated story files into deprecated folder ([ffc487d](https://github.com/bobbykim89/manguito-component-library/commit/ffc487dbcc093be7a3ccfeae98c5e10e8372a0e3))
