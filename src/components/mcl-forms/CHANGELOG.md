# Change Log

## 0.14.1

### Patch Changes

- Updated dependencies [4d5b2d5]
- Updated dependencies [a44c044]
  - @bobbykim/manguito-theme@2.0.0

## 0.14.0

### Minor Changes

- c7832d2: Labelling, naming and announcement fixes for every form control (#130).
  - **A control's own `id` inside `MclFormGroup` is now labelled.** Before, `<mcl-form-group label="Email"><mcl-input-text id="email"/></mcl-form-group>` rendered a label whose `for` pointed at the group's id, so the input had no label and `field-id` was needed as a workaround. The label's `for` now follows the control's id after mount. Text inputs, textareas, selects and file inputs also take the group label as `aria-labelledby`, so they're named in server-rendered HTML too. Checkboxes, radios and switches keep the name from their own `<label>`.
  - **Attributes reach the focusable element.** Every control now sets `inheritAttrs: false`. `class` and `style` stay on the wrapper as before. Everything else moves to the `<input>`, `<textarea>`, or the combobox input: `aria-label`, `aria-labelledby`, `title`, `data-*`, `autofocus` and event listeners. So `@focus` and `@blur` now fire, and selectors like `[data-testid]` now match the input instead of the wrapper. The component owns `id`, `name`, `type`, `role`, `required`, `disabled`, `aria-invalid`, `aria-describedby`, `aria-expanded`, `aria-controls`, `aria-activedescendant` and `aria-required`: if you pass one of those as an attribute, it is now dropped (before, it landed on the wrapper); use the props instead. An `aria-label` or `aria-labelledby` you pass wins over the group label.
  - **Required groups show it.** When `MclFormGroup` has `required`, its label or legend shows a ` *` (hidden from screen readers). In fieldset mode (`group-label`), the legend also says "(required)" to screen readers.
  - **Required checkbox and switch sets** no longer pass `required` to every box, which made native validation demand that all of them be checked. A checkbox's or switch's own `required` prop still works, and radios still inherit it.
  - **`MclInputFile`'s Browse button** is no longer a separate tab stop or announced to screen readers; the labelled native file input is the control. Clicking the button still opens the picker.
  - **`MclSelect`** opens on the chosen option, as a native select does: it is highlighted, named by `aria-activedescendant`, and the arrow keys start from it. `aria-selected` now follows the highlighted option; a custom `dropdown` slot should set `aria-selected` from its `activeIndex`. The listbox takes the combobox's name, and "No match." is announced. For that, the select now always renders an empty `<div role="status">` (one more child of its root), and the no-match box sits inside it without a role of its own, so tests that look for `role="status"` to detect no-match should check its text instead. Moving the highlight into view now scrolls only the list, never the page.
  - **Reduced motion:** the focus highlight bar, `MclSelect`'s highlight and caret, and `MclInputSwitch`'s slider no longer animate under `prefers-reduced-motion`.

### Patch Changes

- Updated dependencies [8263abd]
- Updated dependencies [65eaf81]
  - @bobbykim/manguito-theme@1.7.0

## 0.13.0

### Minor Changes

- b54519d: Breaking: requires `@bobbykim/manguito-theme` 1.6.0 or later CSS (`mcl-theme-v4.css`); with an older theme CSS, focus rings on these components do not compile. Every focused field and toggle except `MclInputFile` (which keeps the browser's own focus outlines) now shows the shared two-tone focus ring instead of a ring in its border colour: checkboxes, radios and switches for keyboard focus, text inputs, textareas and the select on any focus (browsers treat a clicked text field as keyboard-focused). The highlight bar is now decoration shown alongside the ring. `MclSelect` no longer shows a border-coloured ring while open. The textarea's highlight bar now sits flush with its bottom edge at any font size (it drifted by a few pixels when the surrounding text size or line height differed from the default).

### Patch Changes

- Updated dependencies [b54519d]
  - @bobbykim/manguito-theme@1.6.0

## 0.12.4

### Patch Changes

- fbb2d62: Animated components respect `prefers-reduced-motion: reduce`. `Modal`, `Sidebar`, `DropdownContent`, `CarouselContainer`, `TabContainer`, `HeaderVertical`'s mobile menu and `MclSelect`'s options fade in place instead of sliding. `Collapse` and `HeaderHorizontal`'s mobile menu open and close instantly. `MclCardD`'s spinning border gradient holds still. Nothing changes for users without the setting.
- Updated dependencies [8a4d9d5]
- Updated dependencies [54ca461]
- Updated dependencies [fbb2d62]
  - @bobbykim/manguito-theme@1.5.0

## 0.12.3

### Patch Changes

- Updated dependencies [2a62c2b]
- Updated dependencies [3a25bb5]
  - @bobbykim/manguito-theme@1.4.0

## 0.12.2

### Patch Changes

- Updated dependencies [c75a690]
- Updated dependencies [33b310c]
- Updated dependencies [048e61e]
  - @bobbykim/manguito-theme@1.3.0

## 0.12.1

### Patch Changes

- 8abf510: Make the components SSR safe without client-only wrappers. Collapse content is now always in the server HTML (closed panels are `display: none`), Modal and Sidebar no longer touch `document` during setup, HeaderVertical keeps its menu button in server HTML, and the active tab is visible before its height is measured. Built packages now import in plain Node. The theme no longer bundles its dependencies (`@vueuse/integrations`, `focus-trap`, `class-variance-authority`, `isomorphic-dompurify`); they are installed from its declared `dependencies`, and in Node `isomorphic-dompurify` now loads its server build. `mcl-forms` and `mcl-cards` no longer bundle theme subpaths (`directives`, `util`) and import them from `@bobbykim/manguito-theme` instead.
- Updated dependencies [4555aee]
- Updated dependencies [8abf510]
  - @bobbykim/manguito-theme@1.2.0

## 0.12.0

### Minor Changes

- bff637b: Rewrite all eight components onto the shared composable foundation.

  Accessibility: the three toggle controls gain a visible focus indicator (they had none); MclTextArea, MclSelect and MclInputFile gain error regions; error regions are now inserted rather than CSS-hidden, so `role="alert"` actually announces; MclSelect follows the ARIA combobox pattern with keydown handling, Home/End/Tab/Alt+ArrowDown, real buttons for its clear and caret controls, and a `role="status"` no-match region; every control gains `disabled`.

  Fixes: MclInputFile's clear button no longer submits a surrounding form and no longer fires twice per click; MclInputSwitch no longer double-toggles; MclSelect's option filter no longer throws on a regex metacharacter; MclSelect's `required` prop is bound for the first time; the `dark-4` colour typo in the checkbox and switch maps is gone.

  BREAKING CHANGES:
  - `MclFormGroup`: `labelFor` renamed to `fieldId` and now optional.
  - Toggles: `inputSize`/`radioSize`/`switchSize` renamed to `size`; `checkColor`/`checkedColor`/`sliderColor` renamed to `indicatorColor`; `onColor` to `checkedBgColor`; `offColor` to `bgColor`.
  - `MclCheckbox`/`MclInputRadio`: the `checked` prop is removed in favour of `v-model`; `checkbox-click` becomes `change(event)` and `change` now carries only the native Event.
  - `MclInputRadio`: `bgColor` changed meaning, not just its default. It was the box's only, always-visible colour, defaulting to `success`; it is now the **unchecked** colour, defaulting to `light-1`, and the always-on look moved to the new `checkedBgColor` (default `success`). The prop still exists and still takes the same values, so nothing errors and no rename catches it — `bgColor="primary"` simply renders differently: primary is now what an _unselected_ radio shows, while a selected one shows `checkedBgColor`. Pass `checkedBgColor` to restore the old appearance.
  - All controls: `id` is optional, and `invalid`/`required`/`disabled` no longer default to `false` — `undefined` means "inherit from `MclFormGroup`".
  - `MclInputText`: the `peer-invalid` CSS that displayed errors from native validity is removed; bind `:invalid` instead.
  - `MclSelect`: Escape closes the listbox and keeps the value; a second Escape clears it.
  - Fixing the `dark-4` typo changes the rendered colour for anyone passing `dark-4`.
  - `MclSelect`'s `dropdown` slot: the `optionClick` handler's signature changed from `(event, option)` to `(option)`.
  - `MclSelect`'s `no-match` slot moved out of the `<ul>` into a sibling `role="status"` region; a consumer overriding it with an `<li>` will now render an orphaned list item.
  - `MclSelect`: the clear action and Escape now write `null` where they previously wrote `''`.
  - `MclSelect`'s active-option background now uses `optionHoverColor` where it previously used `highlightColor`; a consumer who set only `highlightColor` loses their highlight colour.

  Additive:
  - All seven controls (everything except `MclFormGroup`) newly declare a `name` prop, so they can be posted by a plain form without a wrapper.
  - `MclSelect` carries its `name` on a hidden input holding the model value, not on the combobox text input, whose value is the display label — `name="colour"` with a model of `2` posts `2`, not `Green`.
  - `MclInputText` gains an `autocomplete` prop.
  - `MclTextArea`, `MclSelect` and `MclInputFile` gain an `invalidFeedback` prop and an `invalid-feedback` slot, none of which they had before; `MclInputFile` also gains `invalid`, which it previously had no way to express.
  - `MclInputRadio` gains a `borderColor` prop, colouring the border and the focus ring.
  - `MclSelect` gains `data-mcl` attributes on its clear and caret buttons.

## 0.11.1

### Patch Changes

- d20c2b9: Fix a TS2305 build error in MclCheckbox and MclInputSwitch, which still imported the ColorMap type after it was removed. Both now annotate their local maps with the equivalent Record<ColorPalette, string>. No behaviour or API change.

## 0.11.0

### Minor Changes

- 35124e4: Add shared field-context, input-surface and toggle-control composables, a FieldFeedback error region, and reusable icon components. Internal foundation; components are unchanged in this release.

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

## [0.9.10](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.9.9...@bobbykim/mcl-forms@0.9.10) (2026-04-28)

### Bug Fixes

- **manguito-theme,tsconfig:** fix tsconfig notation error, fix bugs main theme css file ([68f326d](https://github.com/bobbykim89/manguito-component-library/commit/68f326d329894e885a7614249db21e98432fd6e0))

## [0.9.9](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.9.8...@bobbykim/mcl-forms@0.9.9) (2026-01-28)

### Bug Fixes

- manguito theme restructure, fix missing declarations error ([0bda691](https://github.com/bobbykim89/manguito-component-library/commit/0bda691d5625b3086f9f9d21ee2caa705ca31ac9))

## [0.9.8](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.9.7...@bobbykim/mcl-forms@0.9.8) (2025-12-08)

**Note:** Version bump only for package @bobbykim/mcl-forms

## [0.9.7](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.9.6...@bobbykim/mcl-forms@0.9.7) (2025-09-07)

**Note:** Version bump only for package @bobbykim/mcl-forms

## [0.9.6](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.9.5...@bobbykim/mcl-forms@0.9.6) (2025-08-13)

**Note:** Version bump only for package @bobbykim/mcl-forms

## [0.9.5](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.9.4...@bobbykim/mcl-forms@0.9.5) (2025-08-06)

**Note:** Version bump only for package @bobbykim/mcl-forms

## [0.9.4](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.9.3...@bobbykim/mcl-forms@0.9.4) (2025-07-11)

### Bug Fixes

- **mcl-forms:** mcl-checkbox fix ([c55aa57](https://github.com/bobbykim89/manguito-component-library/commit/c55aa57626f0c4bdf0d3a2363866d95dc7cb27b4))

## [0.9.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.9.2...@bobbykim/mcl-forms@0.9.3) (2025-05-06)

**Note:** Version bump only for package @bobbykim/mcl-forms

## [0.9.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.9.1...@bobbykim/mcl-forms@0.9.2) (2025-03-21)

**Note:** Version bump only for package @bobbykim/mcl-forms

## [0.9.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.9.0...@bobbykim/mcl-forms@0.9.1) (2024-12-31)

**Note:** Version bump only for package @bobbykim/mcl-forms

# [0.9.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.8.2...@bobbykim/mcl-forms@0.9.0) (2024-12-13)

### Features

- **mcl-forms/:** update mcl-select component documentation ([8e5652d](https://github.com/bobbykim89/manguito-component-library/commit/8e5652dd7f82947402ec309bba49744eccf5646d))
- **mcl-forms/:** wip) update on mcl-select component ([5b01068](https://github.com/bobbykim89/manguito-component-library/commit/5b01068729caf7cd2e3c4c038b0aa44af2b09454))
- **mcl-forms:** mcl-select component keyboard interactions update ([813abbd](https://github.com/bobbykim89/manguito-component-library/commit/813abbd60cc47b2270754c781c4fc38ce4275b6a))
- **mcl-forms:** mcl-select descriptive comments ([53e2119](https://github.com/bobbykim89/manguito-component-library/commit/53e2119c1c4614ddddffcecc0381252f4096c68b))
- **mcl-tabs:** mcl-tabs ui update ([0111f43](https://github.com/bobbykim89/manguito-component-library/commit/0111f43dfbea0865fc3037ca36e58d91a717376d))
- resolve build error fix ([5f9d3c8](https://github.com/bobbykim89/manguito-component-library/commit/5f9d3c83bb82404ff09795e847e62e2a6c49df27))

## [0.8.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.8.1...@bobbykim/mcl-forms@0.8.2) (2024-08-15)

**Note:** Version bump only for package @bobbykim/mcl-forms

## [0.8.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.8.0...@bobbykim/mcl-forms@0.8.1) (2024-07-13)

**Note:** Version bump only for package @bobbykim/mcl-forms

# [0.8.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.7.1...@bobbykim/mcl-forms@0.8.0) (2024-07-12)

### Features

- **\*,-mcl-forms:** dependency version bump, mcl-checkbox component (wip) ([132dee2](https://github.com/bobbykim89/manguito-component-library/commit/132dee276932c01930f48556ac6df2daf431f8da))
- **mcl-forms:** bump dependency versions, wip on mcl-checkbox component ([85df289](https://github.com/bobbykim89/manguito-component-library/commit/85df289e7b3cf5b6396b711ed5d642ec95e402fc))
- **mcl-forms:** init mcl-checkbox component ([6f06e49](https://github.com/bobbykim89/manguito-component-library/commit/6f06e4951da88f365f7064bfc6276b2ce43d3e80))
- **mcl-forms:** update readme file ([17b2c89](https://github.com/bobbykim89/manguito-component-library/commit/17b2c89f5dcedbab063ae19d0e8354f18b14c928))

## [0.7.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.7.0...@bobbykim/mcl-forms@0.7.1) (2024-04-23)

**Note:** Version bump only for package @bobbykim/mcl-forms

# [0.7.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.6.0...@bobbykim/mcl-forms@0.7.0) (2024-04-15)

### Features

- **components/\*:** add vite-plugin-dts ([765aec7](https://github.com/bobbykim89/manguito-component-library/commit/765aec738227b68b8483f8b3e02d1bd191b90f20))
- **scripts,components/**/tsconfig.json:\*\* update scripts ([3ca588d](https://github.com/bobbykim89/manguito-component-library/commit/3ca588d692a2b9b685a1804696b1722d5f9fd874))
- **src/components:** finish updating rest of components ([bfbd4b1](https://github.com/bobbykim89/manguito-component-library/commit/bfbd4b15dcae4a244de1ac15836fa74870d20818))
- **src/stories:** update to storybook 8, update story pages accordingly ([f8a1502](https://github.com/bobbykim89/manguito-component-library/commit/f8a1502b83c056cef9e141c4e0c3821c992e9720))

# [0.6.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.5.0...@bobbykim/mcl-forms@0.6.0) (2024-04-01)

### Features

- ready for production ([4e2fc04](https://github.com/bobbykim89/manguito-component-library/commit/4e2fc048edd67791b4e917e0a764f301d4c610cb))

# [0.5.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.3.0...@bobbykim/mcl-forms@0.5.0) (2024-03-24)

### Features

- build and release ([a372086](https://github.com/bobbykim89/manguito-component-library/commit/a3720861fb40dd6ec1d0e3dda1f06e2479967432))
- **components/\*:** prepublish build ([c8eb95a](https://github.com/bobbykim89/manguito-component-library/commit/c8eb95a0ede6727bf183d2e9ad634ae64af1411d))
- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.4.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.3.0...@bobbykim/mcl-forms@0.4.0) (2024-03-21)

### Features

- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.3.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/mcl-forms@0.2.0...@bobbykim/mcl-forms@0.3.0) (2024-02-27)

### Features

- **/components/**/README.md,/deprecated:\*\* update readme files, move deprecated packages to deprecated folder ([c0f8f7d](https://github.com/bobbykim89/manguito-component-library/commit/c0f8f7df158b8fcd99b4e3d191e02e3c8a9c144d))

# 0.2.0 (2024-02-27)

### Features

- **components/\*:** run package:build ([fcc2d09](https://github.com/bobbykim89/manguito-component-library/commit/fcc2d0953d77ecaa317be27eb212c927dec33b17))
- **manguito-theme,mcl-cards,mcl-header,mcl-footer,mcl-carousel:** add vueuse as one of dependencies, update code to make them ssr friendly ([119a327](https://github.com/bobbykim89/manguito-component-library/commit/119a327adf1ca9866e6ac063bce5acd4790db612))
- **mcl-forms:** add mcl-form-group and mcl-text-area ([aa3f412](https://github.com/bobbykim89/manguito-component-library/commit/aa3f412334acc3793ad12303cad955b15ca79831))
- **mcl-forms:** add mcl-input-file component inside mcl-forms package ([98e1464](https://github.com/bobbykim89/manguito-component-library/commit/98e14641061bd54c43d1d62dc5d80d66c02c5f90))
- **mcl-forms:** add mcl-input-radio ([de8d9a7](https://github.com/bobbykim89/manguito-component-library/commit/de8d9a7a2e66a7c8abe7702adfad21f68d0767f6))
- **mcl-forms:** add text-color props for mcl-input-text and mcl-text-area, fix glitch on mcl-select ([3381b10](https://github.com/bobbykim89/manguito-component-library/commit/3381b10babeed892717b4e4b21c218c7027d9a1a))
- **mcl-forms:** init mcl-forms package ([c2512ac](https://github.com/bobbykim89/manguito-component-library/commit/c2512ac7c89c71f287fcd4cd12f8dc84150a5239))
- **mcl-input-switch:** add mcl-input-switch component in mcl-forms library ([b3a9edf](https://github.com/bobbykim89/manguito-component-library/commit/b3a9edf8fcfecb0ab9f2f82aa79618133f6dd4fc))
- **mcl-select:** finalize mcl-select component ([3521482](https://github.com/bobbykim89/manguito-component-library/commit/3521482a782313e0f3d8b83de10839097757e7eb))
- **mcl-select:** wip) update mcl-select component to have combobox format ([cdce2ef](https://github.com/bobbykim89/manguito-component-library/commit/cdce2ef401d22c4f822633e996c3bcd4e06c3636))
- **stories/\*:** ran package:build to build type declaration, move deprecated story files into deprecated folder ([ffc487d](https://github.com/bobbykim89/manguito-component-library/commit/ffc487dbcc093be7a3ccfeae98c5e10e8372a0e3))
