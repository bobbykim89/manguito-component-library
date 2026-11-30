# mcl-container accessibility fix (#138)

A short design: a small change, approved by the maintainer.

## Intent

The audit (#128–#138) filed 1 finding against `mcl-container` in #138. `MclContainerB`'s background image `<div>` always has `role="img"` and `aria-label="imageAlt"`, so a decorative image (`image-alt=""`) becomes an unnamed image (axe `role-img-alt`) with no way to hide it. This change lets consumers mark the image decorative. `MclContainerA` passed the audit and is not touched. #138 is also part of #50; this change is accessibility only (maintainer's call).

## Goals

1. **Decorative image.** In `MclContainerB`, when `imageAlt` is empty or whitespace only (my call, as in #136 and #134), the image `<div>` has no `role` and no `aria-label`, and has `aria-hidden="true"`. With a non-empty `imageAlt`, it keeps `role="img"` and `aria-label` set to the trimmed value.
2. **`imageAlt` stays required.** `image-alt=""` is the documented way to mark the image decorative, as with `<img alt="">`.
3. **Tests for `mcl-container`.** The package has none yet. It gets a `vitest.config.ts` (`name: 'mcl-container'`, same shape as `mcl-hero`'s), `test` / `test:watch` scripts, an entry in the root `vitest.config.ts` projects, and `mcl-container` in CLAUDE.md's `pnpm test` list. Unit (jsdom) and server tests cover: described image, `''`, whitespace only.
4. **#138 is closed off.**
   - Both container story files set `parameters: { a11y: { test: 'error' } }` in `meta`, and `pnpm test:storybook` passes.
   - A new `MclContainerB Decorative Image` story with `imageAlt: ''`. Its axe check fails against the current component (`role-img-alt`) and passes after the fix.
5. **Docs and release.** `MclContainerB.mdx` gets an Accessibility note: describe an informative image in `imageAlt`; pass `""` for a decorative one. A changeset bumps `@bobbykim/mcl-container` **patch** (my call: a fix, no new API).

## Non-goals

- `MclContainerA`.
- Any change to the image's look, the parallax or the layout.

## Anti-goals

- An image element exposed with an empty or whitespace name.
- A changed look.

## Constraints

- `pnpm lint`, `pnpm format:check`, `pnpm typecheck` pass.

## Approaches

|       | Approach                                                                   | Trade-off                                                                                          |
| ----- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **A** | **Empty `imageAlt` hides the image (`aria-hidden`), prop stays required.** | **Matches `<img alt="">`; no API change. Consumers must know `""` means decorative (documented).** |
| B     | Make `imageAlt` optional; unset means decorative.                          | Easier to forget the description for an informative image; a looser API for no gain.               |

**Chosen: A (approved by the maintainer).**

## Left to the builder

- Test names and story layout.
