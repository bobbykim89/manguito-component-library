# mcl-collapse accessibility fixes (#137)

A short design: a small change, approved by the maintainer.

## Intent

The audit (#128–#138) filed 3 findings against `mcl-collapse` in #137: `MclCollapseA`'s title heading sits inside its trigger button, `MclCollapseB` has no heading, and the tab-slot story uses a clickable `<div>` with an unnamed icon. This change fixes all 3 so an accordion of either component has real heading structure and every story control works with a keyboard and a screen reader. The look and mouse behaviour stay the same.

Verified fine by the audit and not touched: `aria-expanded` / `aria-controls` on both triggers, `role="region"` panels labelled by their trigger, ids from `collapseId`, `aria-hidden` chevrons, and `aria-expanded` read from the panel's own `isOpen`.

## Goals

Every checkbox in #137 gets resolved; the issue body is the checklist.

1. **`MclCollapseA`: the heading wraps the button (APG accordion).**
   - New prop `titleLevel?: HeadingLevel`, default **`'h3'`**, the level the title has today (my call).
   - Markup: `<component :is="titleLevel" class="flex flex-1"><button …>…<span :class="titleClass">{{ title }}</span></button></component>`. The button keeps its id, `type`, `aria-expanded`, `aria-controls`, click handler and classes, and fills the heading.
   - The size and colour classes (`h3Variant` + `textColorVariant`) move from the old `<h3>` onto the inner `<span>`, so the look doesn't change.
   - The `tab` slot stays outside the heading, beside it, as today.
2. **`MclCollapseB`: optional heading (my call: opt-in).**
   - New prop `titleLevel?: HeadingLevel`, **no default**.
   - Unset: the DOM is exactly as today: no heading and no wrapper element around the button.
   - Set: the button is wrapped in that heading element. The heading takes the button's full width; the look doesn't change.
   - How the conditional wrapper is rendered is left to the builder (for example a small functional component that renders `h(level, slot)` or just the slot).
3. **The tab-slot story toggle is a real button.**
   - `CollapseATabSlotExample.vue`: the `<div @click>` becomes `<button type="button" :aria-pressed="headSlotToggle" aria-label="Mark as done">`, keeping its classes; the SVG gets `aria-hidden="true"` and `focusable="false"`.
4. **#137 is closed off.**
   - Both collapse story files set `parameters: { a11y: { test: 'error' } }` in `meta` and get a `titleLevel` control (A: default `h3`; B: no default, "unset: no heading"). `pnpm test:storybook` passes.
   - Play tests in Chromium:
     - `MclCollapseA`: the trigger button is inside an `h3`, the heading has the title as its name, and Enter toggles the panel.
     - The tab-slot story: Tab reaches the toggle, it is named "Mark as done", Space flips `aria-pressed`, and the panel does not toggle.
     - `MclCollapseB` with `titleLevel: 'h2'`: the trigger is inside an `h2`.
5. **Docs and release.** Both MDX files get an Accessibility note (heading wraps the trigger; `titleLevel`; for B, opt-in). A changeset bumps `@bobbykim/mcl-collapse` **minor** (0.x convention for DOM changes): A's heading now wraps the button and the title text moves into a `<span>`; B's new opt-in `titleLevel`.

## Non-goals

- The `aria-hidden` chevron bar at the bottom of `MclCollapseA` (a mouse-only duplicate of the trigger; keyboard users have the button).
- Any change to `Collapse`, `AccordionGroup` or the collapse state composables.

## Anti-goals

- A changed look or mouse behaviour in either component.
- Any DOM change to `MclCollapseB` when `titleLevel` is unset.
- Content other than the trigger button inside the heading.

## Constraints

- `HeadingLevel` already shipped in `manguito-theme`, so no publish-together note. The builder confirms this.
- Unit tests (jsdom, `*.test.ts`) and server tests (`*.server.test.ts`) exist for both components; new tests go alongside. They cover: heading element and level, button inside the heading, `aria-*` unchanged, title classes on the span, B unset renders no heading and the button is still the root's first child.
- `pnpm lint`, `pnpm format:check`, `pnpm typecheck` pass.

## Approaches (MclCollapseA's default level)

|       | Approach                                     | Trade-off                                                                                                     |
| ----- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **A** | **`titleLevel` defaults to `'h3'`.**         | **Same level as today, now actually exposed. Consumers in a different outline set the prop.**                 |
| B     | `titleLevel` has no default; heading opt-in. | Removes the heading consumers already have (even if it was hidden), and accordions lose structure by default. |

**Chosen: A (approved by the maintainer).** `MclCollapseB` stays opt-in because it had no heading and is often a plain disclosure.

## Left to the builder

- The conditional wrapper in `MclCollapseB`.
- Test names and story layout.
