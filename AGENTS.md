# AGENTS.md

This file provides guidance to AI coding agents working with code in this repository.

## Commands

### Development

```bash
pnpm run story:dev          # Storybook dev server on port 6006
pnpm run story:build        # Build all packages via Turborepo, then build Storybook to dist/
```

### Package management

```bash
pnpm run package:build      # Build all packages via Turborepo (parallel, topology-aware)
pnpm run package:create     # Interactive CLI to scaffold a new component package
pnpm run package:install    # pnpm install across all workspaces
```

### Testing

```bash
pnpm test                   # Run all tests once except the browser story project (root vitest config: test-utils, manguito-theme, mcl-forms, mcl-collapse, mcl-header, mcl-tabs, mcl-dropdown, mcl-footer, mcl-cards, mcl-carousel, mcl-hero, mcl-container)
pnpm test --watch           # Watch mode
pnpm test:dist              # turbo build, then check-dist-ssr.mjs: imports every built theme entry in plain Node and server-renders each component from dist
pnpm test:storybook         # every Storybook story as a Vitest browser test (headless Chromium) with an axe check; once: pnpm exec playwright install chromium
pnpm test:storybook --reporter=json --outputFile=<file>   # full axe results per story are in assertionResults[].meta.reports

# Per-package (from inside src/components/<package>/)
pnpm test                   # vitest run
pnpm run test:watch         # vitest watch
```

Tests live alongside source as `lib/**/*.test.ts`. The root `vitest.config.ts` uses Vitest's `projects` API — add new packages there when they gain tests.

Story tests use their own config, `vitest.storybook.config.ts` (it merges `vite.config.ts`). It is also listed in the root `vitest.config.ts` projects so Storybook's sidebar test runner finds it; `pnpm test` runs `vitest run --project '!storybook*'`, so it never starts a browser (a bare `vitest run` would). axe levels are set by `parameters.a11y.test`: `'todo'` globally in `.storybook/preview.ts` (violations recorded, test passes; colour contrast is off because consumers choose colours), `'error'` in a story file's `meta` once that package is fixed, `'off'` for demo and deprecated-directive stories.

SSR test convention: `*.server.test.ts` runs in the node environment (`// @vitest-environment node`, so `document` is undefined) and `*.test.ts` runs in jsdom (the theme default; happy-dom breaks `@vueuse` `useScrollLock(document)`). The harness is `src/utils/test/ssr.ts` (`renderOnServer`, `hydrate`), a private workspace package; packages import it as `'@mcl/test-utils/ssr'` after adding `"@mcl/test-utils": "workspace:*"` to their devDependencies.

### Quality checks

```bash
pnpm lint                   # ESLint
pnpm format                 # Prettier, write
pnpm format:check           # Prettier, check only (CI runs this)
pnpm typecheck              # turbo run typecheck (turbo builds the theme first)
```

`master` is protected: every change goes through a pull request with a passing `ci` check; never push to it directly.

### Releases

The `/release-pr` skill (`scripts/release-pr.sh`) opens the version-packages pull request. Publishing is manual from `master`; see `RELEASING.md`.

```bash
pnpm commit                 # Commitizen prompt (use this instead of git commit)
pnpm changeset              # Describe a change and create a changeset file
pnpm run package:version    # Consume changesets and bump versions (changeset version)
pnpm run package:publish    # Build + publish all changed packages (turbo build + changeset publish)
```

Versioning is managed by [Changesets](https://github.com/changesets/changesets) in independent mode. Each releasable change needs a `pnpm changeset` entry before `package:version` will bump it. See `CONTRIBUTING.md` for the full workflow.

## Architecture

### Monorepo layout

```
src/components/             # 11 publishable packages (pnpm workspace)
  manguito-theme/           # Base package — all others depend on this
  mcl-collapse/
  mcl-forms/
  mcl-header/
  mcl-cards/
  mcl-carousel/
  mcl-container/
  mcl-dropdown/
  mcl-footer/
  mcl-hero/
  mcl-tabs/
src/utils/                  # Private workspace packages (`"private": true`, never published)
  test/                     # @mcl/test-utils — SSR test harness (`@mcl/test-utils/ssr`)
src/stories/                # Storybook stories (not part of any package)
scripts/                    # Package scaffolding CLI (index.mjs)
```

Each package under `src/components/` is independently versioned and published to npm as `@bobbykim/<package-name>`. `manguito-theme` must build before all others (Turborepo enforces this via `"dependsOn": ["^build"]`).

### `manguito-theme` — the core package

This is the only package with multiple Vite entry points:

| Entry                      | Export path  | What it contains                                                                                     |
| -------------------------- | ------------ | ---------------------------------------------------------------------------------------------------- |
| `lib/index.ts`             | `core`       | Base Vue components + `generateClass` named export + `generateClassLegacy` default export            |
| `lib/directives/index.ts`  | `directives` | `vToggle` (deprecated), `vCollapse` (deprecated), `vClickOutside`, `vTooltip`                        |
| `lib/composables/index.ts` | `composable` | `useModalScrollLock`, `useCollapseState`, `useCollapseTrigger`, `observeVisible`, `useSanitizedHtml` |
| `lib/util/index.ts`        | `util`       | `clientSideRender`, `getGlassmorphismClass`, `sanitizeHtml`                                          |

The CSS theme is shipped separately as `mcl-theme-v4.css` (Tailwind v4 custom utilities and tokens). It is not injected into the JS bundle.

### Class resolution system (`generateClass`)

Every component uses `generateClass` from `manguito-theme/lib/theme/` to map semantic prop values (color names, spacing tokens, heading sizes) to Tailwind class strings.

`generateClass` is a **named export** and a namespace object backed by `class-variance-authority` (cva) variant functions defined in `lib/theme/index.ts`. Use it as:

```ts
import { generateClass } from '@bobbykim/manguito-theme'

const bgClass = generateClass.bgColor({ color: props.bgColor })
const textClass = generateClass.textColor({ color: props.textColor })
```

A `generateClassLegacy` function is exported as the **default export** for backward compatibility with the old `generateClass(type, value)` call signature — it is deprecated and should not be used in new code.

Shared types (`ColorPalette`, `SpacingLevel`, `HeadingSize`, etc.) are still re-exported from `lib/theme/static/theme.types.ts` and available via `@bobbykim/manguito-theme`.

### Directive architecture

`vClickOutside` and `vTooltip` are the only directives actively recommended for use. They follow standard Vue 3 directive patterns.

`vToggle` and `vCollapse` are **deprecated**. They manipulate DOM attributes directly, bypassing Vue's reactivity system. Do not use them in new components. The preferred patterns are:

- **Collapse / accordion state:** Use the `useCollapseState` composable and wrap groups in `AccordionGroup`. See `mcl-collapse` and `mcl-header` for examples.
- **Modal / sidebar open state:** Use a template ref and call the component's exposed `open()` / `close()` / `toggle()` methods directly (e.g. `modalRef.value?.open()`).

`observeVisibleAttr` (composable) is still used internally by `Modal`, `Sidebar`, and `Collapse` base components — do not remove it, but do not add new usages.

### Prop naming conventions

These conventions apply across all packages:

- **Boolean display flags** use `show*` prefix: `showBorder`, `showShadow`, `showHighlight`.
- **Color props** are camelCase: `bgColor`, `textColor`, `borderColor`, `titleColor`, `optionHoverColor`.
- **Custom CSS class injection** uses `className` on `manguito-theme` base components.
- **Slot-based overrides** are always preferred over imperative configuration.

### Consumer import pattern

```ts
import { ComponentName } from '@bobbykim/<package-name>'
// Consumers must also import the CSS separately:
import '@bobbykim/manguito-theme/mcl-theme-v4.css'
```

### Storybook

Stories live in `src/stories/` (not co-located with packages). The `.storybook/` config uses `@storybook/vue3-vite`. Stories import directly from package source via workspace resolution — no pre-build required for story development.

## Code Review Rules

These rules apply when reviewing a pull request. Flag a finding only when it would matter to someone using the published `@bobbykim/*` packages or maintaining this repo. CI already runs lint, Prettier, typecheck, unit tests, SSR tests on `dist/` and the Storybook story tests, so don't repeat what those catch.

### Flag

- **Server rendering breaks.** `window`, `document` or another browser global reached during `setup` or at module top level instead of in `onMounted` or behind a client check, or markup that differs between the server and the browser (a hydration mismatch).
- **Unsanitized HTML.** A `v-html` binding, an `innerHTML` prop in a render function, or a DOM `innerHTML`/`insertAdjacentHTML` write whose value doesn't come from `sanitizeHtml` (`@bobbykim/manguito-theme/util`) or `useSanitizedHtml` (`@bobbykim/manguito-theme/composable`). The only exception is markup the library writes itself, such as the SVG icons in `SocialIcons`.
- **Accessibility regressions.** Removed or wrong ARIA attributes, lost keyboard support, or broken focus management in overlays, collapses, tabs, dropdowns and forms.
- **Missing or wrong changesets.** A change to a published package (`src/components/*`) with no `.changeset/*.md` entry for it, including bug fixes. Changes that don't reach users, such as `*.test.ts` files, need none. Or a bump that doesn't match `CONTRIBUTING.md`: breaking changes (removed or renamed props, emits, slots or exports, changed defaults) are `major` for `@bobbykim/manguito-theme` and `minor` for the 0.x `mcl-*` packages, and the changeset summary must say the change is breaking.
- **New uses of deprecated APIs.** `vToggle`, `vCollapse`, `generateClassLegacy`, or a new call to `observeVisibleAttr`.
- **Convention breaks.** Prop names that break the rules under "Prop naming conventions" above.
- **Untested behaviour changes.** Changed component or utility behaviour with no test that would fail without the change.

### Don't flag

- Formatting, import order or lint-style issues.
- Code quality in stories and demos under `src/stories/`.
- Wording in docs, MDX pages and comments.
- Colour contrast: consumers choose the colours.
- Generated files: `CHANGELOG.md`, `dist/`, `pnpm-lock.yaml`.
