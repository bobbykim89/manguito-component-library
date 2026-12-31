# Change Log

## 0.14.1

### Patch Changes

- acff41b: `MclDropdownA`: browser shortcuts that use Alt, Ctrl or Meta with Arrow Up or Down, such as Cmd+Down (scroll to the end of the page), now work while its list is open instead of moving focus (#160).
- Updated dependencies [4d5b2d5]
- Updated dependencies [a44c044]
  - @bobbykim/manguito-theme@2.0.0

## 0.14.0

### Minor Changes

- 9885ec7: Keyboard and screen-reader fixes for `MclDropdownA` (#135).
  - **The toggle button announces its state.** It has `aria-expanded` and `aria-controls` (pointing at the list).
  - **Choosing an item returns focus to the toggle button**, instead of dropping it on `<body>` when the list closes.
  - **The toggle and the items are `type="button"`**, so they no longer submit an enclosing `<form>`.
  - **Arrow keys.** Changes: Up and Down are handled on `keydown` (was `keyup`), only while the list is open and focus is on the toggle or an item.
    - They call `preventDefault()`, so the page no longer scrolls.
    - They no longer throw (Arrow Up before any item was focused, or any arrow while the list was closed).
    - They move from whichever item has focus, so they agree with Tab.
    - Down from the toggle focuses the first item. Up and Down stop at the first and last item.

  Needs the `@bobbykim/manguito-theme` minor release from the pending #128 changeset (the toggle attributes and focus return come from its dropdown). The two publish together.

### Patch Changes

- Updated dependencies [8263abd]
- Updated dependencies [65eaf81]
  - @bobbykim/manguito-theme@1.7.0

## 0.13.8

### Patch Changes

- Updated dependencies [b54519d]
  - @bobbykim/manguito-theme@1.6.0

## 0.13.7

### Patch Changes

- 54ca461: Decorative inline SVGs (chevrons, arrows, close icons, section dividers) now have `aria-hidden="true"` and `focusable="false"`, so screen readers skip them and they never take keyboard focus. Every one sits in a control that is already named, or is pure decoration, so no accessible name changes.
- Updated dependencies [8a4d9d5]
- Updated dependencies [54ca461]
- Updated dependencies [fbb2d62]
  - @bobbykim/manguito-theme@1.5.0

## 0.13.6

### Patch Changes

- Updated dependencies [2a62c2b]
- Updated dependencies [3a25bb5]
  - @bobbykim/manguito-theme@1.4.0

## 0.13.5

### Patch Changes

- Updated dependencies [c75a690]
- Updated dependencies [33b310c]
- Updated dependencies [048e61e]
  - @bobbykim/manguito-theme@1.3.0

## 0.13.4

### Patch Changes

- Updated dependencies [4555aee]
- Updated dependencies [8abf510]
  - @bobbykim/manguito-theme@1.2.0

## 0.13.3

### Patch Changes

- Updated dependencies [dfe8f35]
  - @bobbykim/manguito-theme@1.1.0

## 0.13.2

### Patch Changes

- de8957f: Update the documentation site URL to https://manguito-component-library.bobbykim.dev

  The `homepage` field and all README links now point at the new custom domain
  instead of the previous `manguito-component-library.vercel.app` address.

- Updated dependencies [de8957f]
  - @bobbykim/manguito-theme@1.0.2

## 0.13.1

### Patch Changes

- f82364e: Formatting-only release: Prettier was reapplied across the repo after a
  misconfigured `tailwindStylesheet` was fixed, which sorted Tailwind class
  attributes and normalized wrapping in every package's source.

  No public API, prop, or behavior changes. Class order within a `class`
  attribute does not affect CSS resolution, so rendered output is identical —
  only the shipped bundle text differs.

- Updated dependencies [f82364e]
  - @bobbykim/manguito-theme@1.0.1

## 0.13.0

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

## [0.12.9](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.12.8...@bobbykim/mcl-dropdown@0.12.9) (2026-04-28)

### Bug Fixes

- **manguito-theme,tsconfig:** fix tsconfig notation error, fix bugs main theme css file ([68f326d](https://github.com/bobbykim89/manguito-component-library/commit/68f326d329894e885a7614249db21e98432fd6e0))

## [0.12.8](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.12.7...@bobbykim/mcl-dropdown@0.12.8) (2026-01-28)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

## [0.12.7](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.12.6...@bobbykim/mcl-dropdown@0.12.7) (2025-12-08)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

## [0.12.6](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.12.5...@bobbykim/mcl-dropdown@0.12.6) (2025-09-07)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

## [0.12.5](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.12.4...@bobbykim/mcl-dropdown@0.12.5) (2025-08-13)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

## [0.12.4](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.12.3...@bobbykim/mcl-dropdown@0.12.4) (2025-08-06)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

## [0.12.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.12.2...@bobbykim/mcl-dropdown@0.12.3) (2025-05-06)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

## [0.12.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.12.1...@bobbykim/mcl-dropdown@0.12.2) (2025-03-21)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

## [0.12.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.12.0...@bobbykim/mcl-dropdown@0.12.1) (2024-12-31)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

# [0.12.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.11.4...@bobbykim/mcl-dropdown@0.12.0) (2024-12-13)

### Features

- resolve build error fix ([5f9d3c8](https://github.com/bobbykim89/manguito-component-library/commit/5f9d3c83bb82404ff09795e847e62e2a6c49df27))

## [0.11.4](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.11.3...@bobbykim/mcl-dropdown@0.11.4) (2024-08-15)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

## [0.11.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.11.2...@bobbykim/mcl-dropdown@0.11.3) (2024-07-13)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

## [0.11.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.11.1...@bobbykim/mcl-dropdown@0.11.2) (2024-07-12)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

## [0.11.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.11.0...@bobbykim/mcl-dropdown@0.11.1) (2024-04-23)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

# [0.11.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.10.0...@bobbykim/mcl-dropdown@0.11.0) (2024-04-15)

### Features

- **components/\*:** add vite-plugin-dts ([765aec7](https://github.com/bobbykim89/manguito-component-library/commit/765aec738227b68b8483f8b3e02d1bd191b90f20))
- **scripts,components/**/tsconfig.json:\*\* update scripts ([3ca588d](https://github.com/bobbykim89/manguito-component-library/commit/3ca588d692a2b9b685a1804696b1722d5f9fd874))
- **src/components:** finish updating rest of components ([bfbd4b1](https://github.com/bobbykim89/manguito-component-library/commit/bfbd4b15dcae4a244de1ac15836fa74870d20818))

# [0.10.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.9.0...@bobbykim/mcl-dropdown@0.10.0) (2024-04-01)

### Features

- ready for production ([4e2fc04](https://github.com/bobbykim89/manguito-component-library/commit/4e2fc048edd67791b4e917e0a764f301d4c610cb))

# [0.9.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.7.0...@bobbykim/mcl-dropdown@0.9.0) (2024-03-24)

### Features

- build and release ([a372086](https://github.com/bobbykim89/manguito-component-library/commit/a3720861fb40dd6ec1d0e3dda1f06e2479967432))
- **components/\*:** prepublish build ([c8eb95a](https://github.com/bobbykim89/manguito-component-library/commit/c8eb95a0ede6727bf183d2e9ad634ae64af1411d))
- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.8.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.7.0...@bobbykim/mcl-dropdown@0.8.0) (2024-03-21)

### Features

- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.7.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.6.0...@bobbykim/mcl-dropdown@0.7.0) (2024-02-27)

### Features

- **/components/**/README.md,/deprecated:\*\* update readme files, move deprecated packages to deprecated folder ([c0f8f7d](https://github.com/bobbykim89/manguito-component-library/commit/c0f8f7df158b8fcd99b4e3d191e02e3c8a9c144d))

# [0.6.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.5.0...@bobbykim/mcl-dropdown@0.6.0) (2024-02-27)

### Features

- **components/\*:** run package:build ([fcc2d09](https://github.com/bobbykim89/manguito-component-library/commit/fcc2d0953d77ecaa317be27eb212c927dec33b17))
- **mcl-dropdown:** restructure mcl-dropdown ([fb9f5b9](https://github.com/bobbykim89/manguito-component-library/commit/fb9f5b9e8598f3e8903524a67ab52ab02f430edb))
- **stories/\*:** ran package:build to build type declaration, move deprecated story files into deprecated folder ([ffc487d](https://github.com/bobbykim89/manguito-component-library/commit/ffc487dbcc093be7a3ccfeae98c5e10e8372a0e3))

# [0.5.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.4.2...@bobbykim/mcl-dropdown@0.5.0) (2023-12-06)

### Features

- **tsconfig,-card-delta:** card-delta bug fix, update tsconfig ([4c469b9](https://github.com/bobbykim89/manguito-component-library/commit/4c469b933632e3e729f6b75f7e808c89c090d463))
- **tsconfig:** install dependencies and update tsconfig to not generate source map ([0bd4d4c](https://github.com/bobbykim89/manguito-component-library/commit/0bd4d4c78503ef156dbb3d49aa3e67e7e0e68289))

## [0.4.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.4.1...@bobbykim/mcl-dropdown@0.4.2) (2023-12-02)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

## [0.4.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.4.0...@bobbykim/mcl-dropdown@0.4.1) (2023-12-02)

**Note:** Version bump only for package @bobbykim/mcl-dropdown

# [0.4.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.3.0...@bobbykim/mcl-dropdown@0.4.0) (2023-12-01)

### Features

- **tsconfig:** update tsconfig file and some of import paths ([c7caaa3](https://github.com/bobbykim89/manguito-component-library/commit/c7caaa3101a5d57d0e799568f1c4f5cbebececc3))

# [0.3.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.2.0...@bobbykim/mcl-dropdown@0.3.0) (2023-12-01)

### Features

- **components:** target version update ([fe78575](https://github.com/bobbykim89/manguito-component-library/commit/fe78575f5e82bb854333672c3853956e9e930044))

# [0.2.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-dropdown@0.1.4...@bobbykim/mcl-dropdown@0.2.0) (2023-12-01)

### Features

- prerelease run build ([f7a852c](https://github.com/bobbykim89/manguito-component-library/commit/f7a852c9bf12b77481bf5d2f1602e50367d834f8))
- **tsconfig.json,tsconfig.vue.json:** update tsconfig ([0f21861](https://github.com/bobbykim89/manguito-component-library/commit/0f2186167342314f5d218e789a68c03cf6faa8ff))
