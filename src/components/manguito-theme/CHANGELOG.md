# Change Log

## 2.0.0

### Major Changes

- a44c044: **Breaking:** `max-w-*`, `min-w-*` and `basis-*` with a named size (`3xs` to `3xl`) are Tailwind's container widths again (#126). The theme's spacing tokens used to replace them, so `max-w-md` was `2rem` instead of `28rem`.

  What to change:
  - If you relied on the small sizes, name the spacing variable: `max-w-md` becomes `max-w-(--spacing-md)`, and the same for `min-w-*` and `basis-*`.
  - Workarounds such as `max-w-[28rem]` keep working and can go back to `max-w-md`.

  Everything else stays on the theme's spacing scale, including `w-*`: `w-md` is still `2rem`. For Tailwind's width, use `w-(--container-md)`.

### Minor Changes

- 4d5b2d5: `TabContainer`: two accessibility fixes for tabs that bind `tabAttrs` (#146).
  - `tabAttrs(index, panelId?)` takes the `id` of the tab's `TabContent`. Pass it and `aria-controls` is in the server HTML. Without it nothing changes: the attribute is added once the panels have mounted.
  - Arrow Left/Right, Home and End are left to the browser while Alt, Ctrl or Meta is held, so shortcuts such as Alt+Left (Back) work while a tab has focus.

## 1.7.0

### Minor Changes

- 8263abd: Accessibility fixes for the base components (#128). Nothing is removed; the items marked "changes" alter output you may test against.
  - **Tabs:** the `tab-button` slot also passes `tabAttrs(index)`. Bind it on each tab (`v-bind="tabAttrs(i)"`) to get its id, `role="tab"`, `aria-selected`, `aria-controls`, a roving `tabindex` (one Tab stop for the set), click selection, and Arrow Left/Right (wrapping), Home and End. A `TabContent` is labelled by its tab only when that tab binds `tabAttrs`, so tab sets that render their own tabs get no dangling reference. Changes: `TabContent` has `tabindex="0"` (was `-1`), so a panel with nothing focusable in it is reachable with Tab.
  - **Dropdown:** the `toggler` slot also passes `attrs` (`aria-expanded`, and `aria-controls` pointing at the content, which now has an id). Escape, or an item calling `itemClick`, now returns focus to the toggler instead of dropping it on `<body>`; a click outside leaves focus where it went. Changes: Escape is handled on `keydown` (was `keyup`), only while the menu is open, and calls `preventDefault()`. `toggle()` may be called without an event.
  - **Escape order:** inside a Modal, a Sidebar or HeaderVertical's open menu, an Escape that a component inside already handled (an open Dropdown, a showing tooltip) no longer also closes the overlay; the next Escape does.
  - **Modal and Sidebar:** new `titleLevel` prop for the default title. Changes: the default is `h2` (was `h3`); the look is unchanged. A custom `header` that never renders the `titleId` heading no longer leaves a dangling `aria-labelledby`, and a dialog left with no accessible name logs a warning outside production.
  - **HeaderVertical:** while open, the mobile menu is a modal dialog (`role="dialog"`, `aria-modal`, labelled by `navLabel`): focus is trapped in it, Escape closes it, and closing it from inside (Escape, `headerClose`) returns focus to the menu button.
  - **HeaderHorizontal:** changes: one `<nav>` landmark now wraps both the bar and the mobile panel (the bar's former `<nav>` is a `<div>` with the same classes). Closing the panel from inside returns focus to the menu button. The `sticky` prop's docs explain setting `scroll-padding-top` so the header doesn't cover focused elements.
  - **NavDrawer (menu button):** `type="button"`, a new `controls` prop rendered as `aria-controls` (both headers fill it), and the shared `focus-visible:mcl-focus-ring`. Changes: the hidden checkbox inside the button is gone (the icon follows `toggle`), and the old `focus:ring-4` ring that also showed on mouse click is replaced.
  - **Alert:** dismissing it now moves focus to the new `returnFocus` prop (selector or element), else the next focusable element after the alert, else the one before, unless your `close` handler moved focus itself. New `live` prop: `'assertive'` (default, `role="alert"`) or `'polite'` (`role="status"`). Changes: the conflicting `aria-live="polite"` is gone.
  - **Card:** changes: `imageAlt` defaults to `''`, so the image is decorative unless you set it; the title heading renders only when `title` is set. New `titleLevel` prop (default `h3`).
  - **Carousel:** changes: `CarouselContainer` is a `role="region"` with `aria-roledescription="carousel"` and a new `ariaLabel` prop (default `'Carousel'`); the slide area is a polite live region. Each `CarouselContent` is `role="group"` with `aria-roledescription="slide"` and an "n of m" label (was `role="tabpanel"`).
  - **vTooltip:** changes: the tooltip's id is added to the host's existing `aria-describedby` instead of replacing it, and unmounting removes only that id. Escape hides a showing tooltip until the next hover or focus.
  - **`.mcl-list`:** the CSS notes that the list needs `role="list"` to keep its list semantics in WebKit/VoiceOver.

- 65eaf81: Add `sanitizeHtml(html, profile)` (`@bobbykim/manguito-theme/util`) and `useSanitizedHtml(source, profile)` (`@bobbykim/manguito-theme/composable`) to clean HTML strings before `v-html`. Two profiles: `inline` (formatting tags for titles and labels) and `rich` (paragraphs, lists, headings, links, images; no form controls or embeds). Tooltip content, including `vTooltip` text, now uses the `rich` profile, so SVG, MathML, form controls and `<style>` are removed from it. Tooltip links now keep the `target` attribute (default DOMPurify used to strip it).

## 1.6.0

### Minor Changes

- b54519d: New two-tone keyboard focus ring. A focused `.btn` now shows a 3px outline in `--mcl-focus-color` (default `dark-3`) with a 2px halo in `--mcl-focus-halo` (default `light-1`) instead of an outline in the button's own colour, so the ring contrasts with any background (the old ring was as low as 1.37:1 on light pages). It follows `:focus-visible`: clicking a button no longer leaves a ring, and the progress fill and button-group lift also react to keyboard focus only. The same ring is available as the `mcl-focus-ring` utility (`focus-visible:mcl-focus-ring`). `btn-no-ring` is deprecated and no longer hides keyboard focus; buttons that used it now show the ring when reached with Tab.

## 1.5.0

### Minor Changes

- 8a4d9d5: New `useCollapseTrigger` composable (from `@bobbykim/manguito-theme/composable`) gives a hand-built trigger for the base `Collapse` its `aria-expanded` and `aria-controls`. Pass it the Collapse's template ref and `id` (and `visible`, if it starts open); bind the returned `attrs` on the button and call `toggle` on click. `aria-expanded` follows the panel, including inside an `AccordionGroup`, and is already correct in server-rendered HTML.

### Patch Changes

- 54ca461: Decorative inline SVGs (chevrons, arrows, close icons, section dividers) now have `aria-hidden="true"` and `focusable="false"`, so screen readers skip them and they never take keyboard focus. Every one sits in a control that is already named, or is pure decoration, so no accessible name changes.
- fbb2d62: Animated components respect `prefers-reduced-motion: reduce`. `Modal`, `Sidebar`, `DropdownContent`, `CarouselContainer`, `TabContainer`, `HeaderVertical`'s mobile menu and `MclSelect`'s options fade in place instead of sliding. `Collapse` and `HeaderHorizontal`'s mobile menu open and close instantly. `MclCardD`'s spinning border gradient holds still. Nothing changes for users without the setting.

## 1.4.0

### Minor Changes

- 2a62c2b: Accessibility fixes from an axe and keyboard audit:
  - Buttons inside `.btn-group` show the standard focus ring again (`outline: none` had removed it), and the focused button is raised so its neighbours don't cover the ring.
  - `Alert`'s dismiss button is named (new `dismissLabel` prop, default "Dismiss"), hides its icon from screen readers, and no longer submits a surrounding form.
  - `HeaderHorizontal`, `HeaderVertical`, `MclHeaderA` and `MclHeaderB` take `navLabel` (default "Main") for their `<nav>` landmarks and `menuLabel` (default "Menu") for the mobile menu button. The button's name no longer flips between "Open" and "Close"; `aria-expanded` carries the state.
  - `MclFooterA` takes `navLabel` (default "Footer"). Its social links are plain links (no `role="button"`), get `rel="noopener noreferrer"`, and are named by site with "(opens in new tab)".

- 3a25bb5: `Modal` and `Sidebar` now close on Escape and return focus to the element that opened them. Before, Escape released the focus trap and left the dialog open. They also always get an accessible name: the `#header` slot receives a `titleId` to put on a custom heading, and a new `ariaLabel` prop names a dialog that has no visible title.

## 1.3.0

### Minor Changes

- c75a690: `Collapse`'s `visible` prop now works inside `AccordionGroup`: a panel that starts `visible` opens (if several do, the first one wins), and changing `visible` later opens or closes it. `Collapse` also exposes its read-only `isOpen` state through its template ref. `MclCollapseA` and `MclCollapseB` now read their header's `aria-expanded` and chevron from it, so the header no longer reports an item as expanded while its panel is closed.

### Patch Changes

- 33b310c: Fix `Sidebar` and `Modal` ignoring backdrop clicks after a prop change re-rendered them. `vClickOutside` no longer re-registers its listener on re-renders that pass the same handler, and the dialogs' focus trap now lets outside clicks through while still trapping Tab focus.
- 048e61e: `vCollapse` now logs a warning once per page when mounted: it no longer works with any collapse component, including the base `Collapse`. It stays exported until the next major release. The README now documents `Collapse`'s `custom-class` prop (it still said `class-name`) and the `v-collapse` migration.

## 1.2.0

### Minor Changes

- 8abf510: Make the components SSR safe without client-only wrappers. Collapse content is now always in the server HTML (closed panels are `display: none`), Modal and Sidebar no longer touch `document` during setup, HeaderVertical keeps its menu button in server HTML, and the active tab is visible before its height is measured. Built packages now import in plain Node. The theme no longer bundles its dependencies (`@vueuse/integrations`, `focus-trap`, `class-variance-authority`, `isomorphic-dompurify`); they are installed from its declared `dependencies`, and in Node `isomorphic-dompurify` now loads its server build. `mcl-forms` and `mcl-cards` no longer bundle theme subpaths (`directives`, `util`) and import them from `@bobbykim/manguito-theme` instead.

### Patch Changes

- 4555aee: HeaderHorizontal's mobile menu now opens and closes without a jump at the start of opening and the end of closing. The menu's margin, rounded corners and background moved from the animated element onto an inner panel, so only height changes during the transition.

## 1.1.0

### Minor Changes

- dfe8f35: Add peerCheckedBgColorVariant, peerFocusVisibleRingColorVariant and focusVisibleRingColorVariant; widen InputType with tel, url, search and number.

## 1.0.2

### Patch Changes

- de8957f: Update the documentation site URL to https://manguito-component-library.bobbykim.dev

  The `homepage` field and all README links now point at the new custom domain
  instead of the previous `manguito-component-library.vercel.app` address.

## 1.0.1

### Patch Changes

- f82364e: Formatting-only release: Prettier was reapplied across the repo after a
  misconfigured `tailwindStylesheet` was fixed, which sorted Tailwind class
  attributes and normalized wrapping in every package's source.

  No public API, prop, or behavior changes. Class order within a `class`
  attribute does not affect CSS resolution, so rendered output is identical —
  only the shipped bundle text differs.

## 1.0.0

### Major Changes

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

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.28.3](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.28.2...@bobbykim/manguito-theme@0.28.3) (2026-04-28)

### Bug Fixes

- **manguito-theme,tsconfig:** fix tsconfig notation error, fix bugs main theme css file ([68f326d](https://github.com/bobbykim89/manguito-component-library/commit/68f326d329894e885a7614249db21e98432fd6e0))

## [0.28.2](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.28.1...@bobbykim/manguito-theme@0.28.2) (2026-01-28)

### Bug Fixes

- manguito theme restructure, fix missing declarations error ([0bda691](https://github.com/bobbykim89/manguito-component-library/commit/0bda691d5625b3086f9f9d21ee2caa705ca31ac9))

## [0.28.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.28.0...@bobbykim/manguito-theme@0.28.1) (2025-12-08)

### Bug Fixes

- **manguito-theme:** clean up commented out lines ([e3d762b](https://github.com/bobbykim89/manguito-component-library/commit/e3d762bc5bafe8d415f32615a82b12a2b11e09a7))
- **manguito-theme:** export refactor ([77e12dd](https://github.com/bobbykim89/manguito-component-library/commit/77e12dd68b28d9ded43632926214dbc5dabf23d2))
- **manguito-theme:** minor color fix ([7f3ae71](https://github.com/bobbykim89/manguito-component-library/commit/7f3ae71cb4405cb387e413b1d30af28f3b52255f))
- **manguito-theme:** refactor and documentation ([02dec4b](https://github.com/bobbykim89/manguito-component-library/commit/02dec4b081b3657eb99864ca67ff03a6af46a240))
- **manguito-theme:** refactor tooltip ([8f32153](https://github.com/bobbykim89/manguito-component-library/commit/8f32153d007bd6efc259b0ca99f554f7732034a5))
- **manguito-theme:** refactor v-click-outside directive ([0503bdb](https://github.com/bobbykim89/manguito-component-library/commit/0503bdb0b0ee71bba0dcd01b8d4421b597a18b7d))
- **manguito-theme:** refactor v-collapse directive ([2d0d6ce](https://github.com/bobbykim89/manguito-component-library/commit/2d0d6ce06d9c5d1fe30d6908cb13fc1eadf8fedb))
- **manguito-theme:** wip on vTooltip ([7b50c87](https://github.com/bobbykim89/manguito-component-library/commit/7b50c8791dd1ff988f76c62efd3d88408db360a2))

# [0.28.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.27.0...@bobbykim/manguito-theme@0.28.0) (2025-09-07)

### Features

- **manguito-theme,mcl-cards:** add more glassmorphism config ([9d41706](https://github.com/bobbykim89/manguito-component-library/commit/9d417061b72cbe27a8a1269a49460ff46267dcc8))
- **manguito-theme,mcl-cards:** card image update, refactor, update story page ([734f6cd](https://github.com/bobbykim89/manguito-component-library/commit/734f6cd04d739467ef000a3a745318d94ef78d68))
- **manguito-theme,mcl-cards:** code refactor, code cleanup, add more example for mcl-card-a ([08a3508](https://github.com/bobbykim89/manguito-component-library/commit/08a3508bd73bb988ba8b475cdd9b92df938b54ad))
- **manguito-theme,mcl-cards:** fix variable inheritance issue, add glassmorphism ([8087f4c](https://github.com/bobbykim89/manguito-component-library/commit/8087f4ccc641b3698f943c002192276c9f73fd71))
- **manguito-theme:** add optional header and footer part for the base card component ([e774ba2](https://github.com/bobbykim89/manguito-component-library/commit/e774ba207d0dc8f40fd95655eea3d69aa80646a2))
- **manguito-theme:** init card base component ([808e04f](https://github.com/bobbykim89/manguito-component-library/commit/808e04fda5a75f86c7f08bcaf3f8e51dc56454d2))
- **manguito-theme:** wip on base card component ([6456bf3](https://github.com/bobbykim89/manguito-component-library/commit/6456bf3348cce5305bb4c229f8a2c053c53fb16d))
- **stories/base/base-component/:** add base card examples ([114a7ef](https://github.com/bobbykim89/manguito-component-library/commit/114a7ef96cd7d1ef19a7bd6202a99b97dc68ee23))

### BREAKING CHANGES

- **manguito-theme,mcl-cards:** mcl-76
- **manguito-theme,mcl-cards:** mcl-76
- **manguito-theme:** mcl-76
- **manguito-theme,mcl-cards:** mcl-76

# [0.27.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.26.0...@bobbykim/manguito-theme@0.27.0) (2025-08-13)

### Bug Fixes

- **manguito-theme:** circular import fix ([3422509](https://github.com/bobbykim89/manguito-component-library/commit/3422509f87a7c16956e0c2288b11c6afe342cd36))

### Features

- **manguito-theme,README.md,stories/introduction/:** update readme files ([3e84112](https://github.com/bobbykim89/manguito-component-library/commit/3e84112b421db970175e4233617d753441ce0d72))

### BREAKING CHANGES

- **manguito-theme:** mcl-74

# [0.26.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.25.0...@bobbykim/manguito-theme@0.26.0) (2025-08-06)

### Bug Fixes

- **mcl-cards:** update mcl-card-d ([06e95e0](https://github.com/bobbykim89/manguito-component-library/commit/06e95e060ea30bb446ec381a488747db275c0a49))

### Features

- **manguito-theme/,-mcl-tabs/:** add outline related options for mcl class, update mcl-tabs-a ([7f5f5eb](https://github.com/bobbykim89/manguito-component-library/commit/7f5f5eb32ea34105408ac6ce31c7bed690d99afb))
- **manguito-theme/:** add container class ([a651338](https://github.com/bobbykim89/manguito-component-library/commit/a651338365d9e3e83fab457715ea19ff254e698a))
- **manguito-theme:** refactor and bug fix ([6d4eb9a](https://github.com/bobbykim89/manguito-component-library/commit/6d4eb9a3da074dadcbcdef561c2574bf3f6f1d9e))
- **manguito-theme:** setup build script ([85598ce](https://github.com/bobbykim89/manguito-component-library/commit/85598ce8aa700ec293ec42456e4cb392758ff75a))
- **manguito-theme:** tailwind v4 migration wip ([66a288e](https://github.com/bobbykim89/manguito-component-library/commit/66a288eaf0fd86059a70a9d40a2801fd120a35f0))
- **manguito-theme:** wip on migrating to tailwindcss 4 ([c858ba1](https://github.com/bobbykim89/manguito-component-library/commit/c858ba1ab965f70fe063e4451edc205434cf16a3))
- **README,-manguito-theme,-stories/introduction/:** update readme files ([0ae82e9](https://github.com/bobbykim89/manguito-component-library/commit/0ae82e9c572feabd5508b9705cf470cdcefa608c))

# [0.25.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.24.0...@bobbykim/manguito-theme@0.25.0) (2025-05-06)

### Features

- **manguito-theme:** remove commented out lines ([7292bd0](https://github.com/bobbykim89/manguito-component-library/commit/7292bd062c4cc5215785f4f717503f2897c40583))
- **manguito-theme:** storybook version bump minor fix ([247e33d](https://github.com/bobbykim89/manguito-component-library/commit/247e33d94d684994705ec95ae8bc225151a99d47))

# [0.24.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.23.1...@bobbykim/manguito-theme@0.24.0) (2025-03-21)

### Bug Fixes

- **manguito-theme:** add modal base component to have option to choose width ([643c21f](https://github.com/bobbykim89/manguito-component-library/commit/643c21f213b8cfe7bb82863e47ad0cbacb1ea6fa))
- **manguito-theme:** refactor modal and sidebar components ([7360389](https://github.com/bobbykim89/manguito-component-library/commit/73603898f2074b62f1ddc7cc723de9dd0619566f))

### Features

- **manguito-theme,stories:** add custom class list to the safeList pattern in plugin settings ([1399be3](https://github.com/bobbykim89/manguito-component-library/commit/1399be30cd3a931c571762cfa9c5ff49d7393923))
- **manguito-theme/lib/mclTheme.ts:** refactor theme plugin ([d1d055e](https://github.com/bobbykim89/manguito-component-library/commit/d1d055e541c4d2124e188f70c44abc3203f61737))

## [0.23.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.23.0...@bobbykim/manguito-theme@0.23.1) (2024-12-31)

### Bug Fixes

- **manguito-theme:** accessibility improvement on nav-drawer ([2563ff9](https://github.com/bobbykim89/manguito-component-library/commit/2563ff92764bcde0e670f335d27292d10dc5cfea))
- **manguito-theme:** SSR incompatibility fix ([364be07](https://github.com/bobbykim89/manguito-component-library/commit/364be07ca1421f868a13f961bd63a83a8239b8c8))

# [0.23.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.22.1...@bobbykim/manguito-theme@0.23.0) (2024-12-13)

### Features

- **manguito-theme/:** update manguito-theme base components ([ccbf500](https://github.com/bobbykim89/manguito-component-library/commit/ccbf500f6f339d91d353939427b424341d8d9070))
- **manguito-theme:** code cleanup ([442ae40](https://github.com/bobbykim89/manguito-component-library/commit/442ae40adec137e2b9ed59c9363dcf8f7148839b))
- **manguito-theme:** update header-vertical component ([e3d43b0](https://github.com/bobbykim89/manguito-component-library/commit/e3d43b0664795a1dd665d8127f53a3f10e81d3ed))
- resolve build error fix ([5f9d3c8](https://github.com/bobbykim89/manguito-component-library/commit/5f9d3c83bb82404ff09795e847e62e2a6c49df27))

## [0.22.1](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.22.0...@bobbykim/manguito-theme@0.22.1) (2024-08-15)

**Note:** Version bump only for package @bobbykim/manguito-theme

# [0.22.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.21.0...@bobbykim/manguito-theme@0.22.0) (2024-07-13)

### Features

- **manguito-theme:** minor fix on sidebar component ([67cbc82](https://github.com/bobbykim89/manguito-component-library/commit/67cbc824f3088015957b569e503a11df7289515b))

# [0.21.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.20.0...@bobbykim/manguito-theme@0.21.0) (2024-07-12)

### Features

- **manguito-theme,stories/\*:** update type def for className props, add type def for exposes ([74a1145](https://github.com/bobbykim89/manguito-component-library/commit/74a11450aabe6607c5b7e0c8b90cccbea569fe42))
- **manguito-theme/mcl-theme:** add new button group class ([d614a01](https://github.com/bobbykim89/manguito-component-library/commit/d614a017b3518666f9510f142e085ff3366e1a6c))
- **manguito-theme:** finalize carousel component and its story page ([a2584de](https://github.com/bobbykim89/manguito-component-library/commit/a2584ded96c575c970773e62f62cfa2d6f5ed5c6))
- **manguito-theme:** update btn-group class ([1e53656](https://github.com/bobbykim89/manguito-component-library/commit/1e53656babaf67aafbac1440051cc6266da9374e))
- **manguito-theme:** wip) initiate carousel base component ([7e60409](https://github.com/bobbykim89/manguito-component-library/commit/7e6040992861a3b565b4b825f49a02ac68d6db78))

# [0.20.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.19.0...@bobbykim/manguito-theme@0.20.0) (2024-04-23)

### Features

- **manguito-theme,-mcl-carousel:** update type definition for dropdown components, code refactor on mcl-carousel ([6b36c73](https://github.com/bobbykim89/manguito-component-library/commit/6b36c73a70b188886a66416c14e50ed37826406a))
- **manguito-theme,stories:** finalize tab components, add stories ([4bbf9d0](https://github.com/bobbykim89/manguito-component-library/commit/4bbf9d05ae257c04ed06de52b80af21acec51704))
- **manguito-theme:** add transition property on tab-container ([b6e6c04](https://github.com/bobbykim89/manguito-component-library/commit/b6e6c046c837338a7516db4c24cda98b67e4a833))
- **manguito-theme:** init tabs component ([e1bb650](https://github.com/bobbykim89/manguito-component-library/commit/e1bb650be38304872f4d6e5fa6158764b4852198))

# [0.19.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.18.0...@bobbykim/manguito-theme@0.19.0) (2024-04-15)

### Features

- **components/\*:** add vite-plugin-dts ([765aec7](https://github.com/bobbykim89/manguito-component-library/commit/765aec738227b68b8483f8b3e02d1bd191b90f20))
- **manguito-theme,mcl-cards,mcl-carousel,mcl-collapse:** move index.ts file inside lib folder update mcl-cards,mcl-carousel,mcl-collapse components to be bundled on build process. update imports of story files accordingly ([d405a2e](https://github.com/bobbykim89/manguito-component-library/commit/d405a2e81deef1ea28e6fdb4fceb90398c56e467))
- **root,-manguito-theme:** update default package manager to pnpm, update manguito-theme to be bundled through vite ([94049c1](https://github.com/bobbykim89/manguito-component-library/commit/94049c1d25aada802cceb9f2b3e124d14d6d6d7d))
- **scripts,components/**/tsconfig.json:\*\* update scripts ([3ca588d](https://github.com/bobbykim89/manguito-component-library/commit/3ca588d692a2b9b685a1804696b1722d5f9fd874))
- **src/components:** finish updating rest of components ([bfbd4b1](https://github.com/bobbykim89/manguito-component-library/commit/bfbd4b15dcae4a244de1ac15836fa74870d20818))
- **src/stories:** update to storybook 8, update story pages accordingly ([f8a1502](https://github.com/bobbykim89/manguito-component-library/commit/f8a1502b83c056cef9e141c4e0c3821c992e9720))

# [0.18.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.17.0...@bobbykim/manguito-theme@0.18.0) (2024-04-01)

### Features

- **manguito-theme:** update alert component event, update readme files, update story files ([99d4a7e](https://github.com/bobbykim89/manguito-component-library/commit/99d4a7ef192dfb628cf5b37b1cce34bb33aeb4c1))
- **manguito-theme:** update observeVisibleAttr composable, add alert component ([1629762](https://github.com/bobbykim89/manguito-component-library/commit/16297624b667066bd7076b02001f0ca8db65630d))
- ready for production ([4e2fc04](https://github.com/bobbykim89/manguito-component-library/commit/4e2fc048edd67791b4e917e0a764f301d4c610cb))

# [0.17.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.15.0...@bobbykim/manguito-theme@0.17.0) (2024-03-24)

### Features

- build and release ([a372086](https://github.com/bobbykim89/manguito-component-library/commit/a3720861fb40dd6ec1d0e3dda1f06e2479967432))
- code refactor ([8a025e7](https://github.com/bobbykim89/manguito-component-library/commit/8a025e7cf870ff3dd0cb35878a08793e99ec5cef))
- **components/\*:** prepublish build ([c8eb95a](https://github.com/bobbykim89/manguito-component-library/commit/c8eb95a0ede6727bf183d2e9ad634ae64af1411d))
- **manguito-theme:** add header-vertical component ([05c339d](https://github.com/bobbykim89/manguito-component-library/commit/05c339d77cdded35d2e45a5c22c3833329e41532))
- **manguito-theme:** add new base component header-horizontal ([d3826ee](https://github.com/bobbykim89/manguito-component-library/commit/d3826ee1da15ea0edd2fa7f959269704f22008b3))
- **manguito-theme:** code refactor ([d310131](https://github.com/bobbykim89/manguito-component-library/commit/d31013189fa5e1c4f8085de63a08ee2932652f55))
- **mcl-header-a:** wip) update mcl-header-a ([344a13f](https://github.com/bobbykim89/manguito-component-library/commit/344a13f3cd25c6b02fc99866f19ae65bc89d9ec5))
- **mcl-header-b:** add mobile layout for mcl-header-b ([ca961ec](https://github.com/bobbykim89/manguito-component-library/commit/ca961ecbaecab1d2e879cb62e905e713878539c0))
- **mcl-header-b:** add more layouts for desktop screen ([bfd1c7e](https://github.com/bobbykim89/manguito-component-library/commit/bfd1c7e8ed3d9b839bea0dd1a7c3b5740a345c41))
- **mcl-header-b:** fix minor issues with mcl closing collapses in menu item click, update text color of menu items ([1ecfcf3](https://github.com/bobbykim89/manguito-component-library/commit/1ecfcf3ec474e6a6097a34bb9861cbb680280530))
- **mcl-header-b:** wip) adding story file for mcl-header-b ([2a80675](https://github.com/bobbykim89/manguito-component-library/commit/2a8067553df9a138398aef2a898ebdf3b4a9a268))
- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.16.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.15.0...@bobbykim/manguito-theme@0.16.0) (2024-03-21)

### Features

- code refactor ([8a025e7](https://github.com/bobbykim89/manguito-component-library/commit/8a025e7cf870ff3dd0cb35878a08793e99ec5cef))
- **manguito-theme:** add header-vertical component ([05c339d](https://github.com/bobbykim89/manguito-component-library/commit/05c339d77cdded35d2e45a5c22c3833329e41532))
- **manguito-theme:** add new base component header-horizontal ([d3826ee](https://github.com/bobbykim89/manguito-component-library/commit/d3826ee1da15ea0edd2fa7f959269704f22008b3))
- **mcl-header-a:** wip) update mcl-header-a ([344a13f](https://github.com/bobbykim89/manguito-component-library/commit/344a13f3cd25c6b02fc99866f19ae65bc89d9ec5))
- **mcl-header-b:** add mobile layout for mcl-header-b ([ca961ec](https://github.com/bobbykim89/manguito-component-library/commit/ca961ecbaecab1d2e879cb62e905e713878539c0))
- **mcl-header-b:** add more layouts for desktop screen ([bfd1c7e](https://github.com/bobbykim89/manguito-component-library/commit/bfd1c7e8ed3d9b839bea0dd1a7c3b5740a345c41))
- **mcl-header-b:** fix minor issues with mcl closing collapses in menu item click, update text color of menu items ([1ecfcf3](https://github.com/bobbykim89/manguito-component-library/commit/1ecfcf3ec474e6a6097a34bb9861cbb680280530))
- **mcl-header-b:** wip) adding story file for mcl-header-b ([2a80675](https://github.com/bobbykim89/manguito-component-library/commit/2a8067553df9a138398aef2a898ebdf3b4a9a268))
- **mcl-header:** move deprecated items to deprecated folder in root dir, update configs, init mcl-header-b component ([19aa842](https://github.com/bobbykim89/manguito-component-library/commit/19aa842faa7f1594f7be030b97d5093014efe7cb))
- tsconfig update, slots and emits update ([c30ff80](https://github.com/bobbykim89/manguito-component-library/commit/c30ff804c961d205ac097e20cd51285a15ca8966))

# [0.15.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.14.0...@bobbykim/manguito-theme@0.15.0) (2024-02-27)

### Features

- **/components/**/README.md,/deprecated:\*\* update readme files, move deprecated packages to deprecated folder ([c0f8f7d](https://github.com/bobbykim89/manguito-component-library/commit/c0f8f7df158b8fcd99b4e3d191e02e3c8a9c144d))

# [0.14.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.13.0...@bobbykim/manguito-theme@0.14.0) (2024-02-27)

### Features

- **components/\*:** run package:build ([fcc2d09](https://github.com/bobbykim89/manguito-component-library/commit/fcc2d0953d77ecaa317be27eb212c927dec33b17))
- **manguito-theme,mcl-cards,mcl-header,mcl-footer,mcl-carousel:** add vueuse as one of dependencies, update code to make them ssr friendly ([119a327](https://github.com/bobbykim89/manguito-component-library/commit/119a327adf1ca9866e6ac063bce5acd4790db612))
- **mcl-collapse:** add mcl-collapse component library and add story for mcl-collapse-a ([397b63e](https://github.com/bobbykim89/manguito-component-library/commit/397b63e00b83801bdf1cd2c6710d0ba876c6bf87))
- **stories/\*:** ran package:build to build type declaration, move deprecated story files into deprecated folder ([ffc487d](https://github.com/bobbykim89/manguito-component-library/commit/ffc487dbcc093be7a3ccfeae98c5e10e8372a0e3))
- **stories:** add basic addons, add stories for theme and base component ([841d8db](https://github.com/bobbykim89/manguito-component-library/commit/841d8db015d3d861f567ae3d19cf0033b28bac7c))

# [0.13.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.12.0...@bobbykim/manguito-theme@0.13.0) (2023-12-06)

### Features

- **tsconfig,-card-delta:** card-delta bug fix, update tsconfig ([4c469b9](https://github.com/bobbykim89/manguito-component-library/commit/4c469b933632e3e729f6b75f7e808c89c090d463))
- **tsconfig:** install dependencies and update tsconfig to not generate source map ([0bd4d4c](https://github.com/bobbykim89/manguito-component-library/commit/0bd4d4c78503ef156dbb3d49aa3e67e7e0e68289))

# [0.12.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.11.0...@bobbykim/manguito-theme@0.12.0) (2023-12-02)

### Features

- **manguito-theme,accordion-alpha,accordion-beta,nav-alpha:** change tsconfig settings ([055e6d8](https://github.com/bobbykim89/manguito-component-library/commit/055e6d8781705fcc144769da90470eb0d5e36612))

# [0.11.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.10.0...@bobbykim/manguito-theme@0.11.0) (2023-12-02)

### Features

- **manguito-theme:** update import path ([c6c69fa](https://github.com/bobbykim89/manguito-component-library/commit/c6c69fa416e6ff7f388d97f8663a8e77b2e806d3))

# [0.10.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.9.0...@bobbykim/manguito-theme@0.10.0) (2023-12-01)

### Features

- **tsconfig:** update tsconfig file and some of import paths ([c7caaa3](https://github.com/bobbykim89/manguito-component-library/commit/c7caaa3101a5d57d0e799568f1c4f5cbebececc3))

# [0.9.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.8.0...@bobbykim/manguito-theme@0.9.0) (2023-12-01)

### Features

- **components:** target version update ([fe78575](https://github.com/bobbykim89/manguito-component-library/commit/fe78575f5e82bb854333672c3853956e9e930044))

# [0.8.0](https://github.com/bobbykim89/manguito-component-library/compare/@bobbykim/manguito-theme@0.7.0...@bobbykim/manguito-theme@0.8.0) (2023-12-01)

### Features

- prerelease run build ([f7a852c](https://github.com/bobbykim89/manguito-component-library/commit/f7a852c9bf12b77481bf5d2f1602e50367d834f8))
- **tsconfig.json,tsconfig.vue.json:** update tsconfig ([0f21861](https://github.com/bobbykim89/manguito-component-library/commit/0f2186167342314f5d218e789a68c03cf6faa8ff))
