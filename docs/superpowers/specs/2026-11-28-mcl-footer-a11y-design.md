# mcl-footer accessibility fixes (#136)

A short design: a small change, approved by the maintainer.

## Intent

The audit (#128–#138) filed 4 findings against `MclFooterA` in #136. This change fixes all 4, so the footer works with a keyboard and a screen reader. The look and mouse behaviour stay the same. `SocialIcons`, the `<footer>` landmark and the labelled `<nav>` were found correct and are not touched.

## Goals

Every checkbox in #136 gets resolved; the issue body is the checklist.

1. **The logo link always has a name (my call).**
   - When `logoAlt` is set (any non-empty string), the image keeps `alt="<logoAlt>"`, which names the link, as today.
   - When `logoAlt` is unset or `''`, the image gets `alt=""` (decorative), and the link gets `aria-labelledby` pointing at the footer title. The title gets an id from `useId()`.
   - `title` is required, so the link always has a name.
   - The MDX recommends setting `logoAlt`, because a title that is a tagline makes a poor link name.
2. **Menu links always show focus.**
   - Primary and secondary menu links drop `outline-none` and get `focus-visible:mcl-focus-ring`, the same ring as the header's `NavLink`.
   - The ring shows whether `showHighlight` is on or off. The highlight bar still animates on focus and hover when it's on.
3. **`titleLevel` prop.**
   - Type `HeadingLevel`, default `'h2'`, so the output is unchanged by default.
   - The title renders as `<component :is="titleLevel">` with an inner `<span v-html="title">`, because Vue's server renderer drops `v-html` on a dynamic component (learned in #131).
   - It keeps its classes and gets the id from Goal 1.
4. **New-tab links say so.**
   - Menu links whose `target` is `'_blank'` get a visually hidden `(opens in a new tab)` after the title, the header's wording.
   - The menu title moves from `v-html` on the `<a>` into an inner `<span v-html>`, as in the header's `NavLink`.
   - The logo link with `logoLinkTarget === '_blank'` says the same.
     - With `logoAlt` set: a hidden span inside the link.
     - Without it: the hidden span gets an id and joins `aria-labelledby` after the title id.
   - `SocialIcons` keeps its existing "(opens in new tab)" names (out of scope; the audit passed them).
5. **#136 is closed off.**
   - `footerA.stories.ts` sets `parameters: { a11y: { test: 'error' } }` in `meta`, and `pnpm test:storybook` passes.
   - Play tests in Chromium:
     - with `showHighlight: false`, Tab to a menu link shows a visible outline;
     - without `logoAlt`, the logo link's accessible name is the title.
6. **Docs and release.** The MDX gets the usage fix (required props), an Accessibility section (logo name, `titleLevel`, new-tab text, focus) and a Keyboard note. A changeset bumps `@bobbykim/mcl-footer` **minor** (0.x convention for DOM changes).

## Non-goals

- Restyling the logo link's focus ring (it already has a visible `focus:ring-2`).
- Changing `SocialIcons`.
- `rel="noopener"` on menu links (browsers imply it for `_blank`).

## Anti-goals

- A changed look or mouse behaviour.
- A logo link with no name, or a name made of raw HTML.

## Constraints

- `mcl-focus-ring` (#122) and `HeadingLevel` already shipped in `manguito-theme`, so no publish-together note. The builder confirms this.
- Unit tests in jsdom (`MclFooterA.test.ts`), server HTML in `MclFooterA.server.test.ts` (title tag and id, `aria-labelledby`, new-tab text).
- `pnpm lint`, `pnpm format:check`, `pnpm typecheck` pass.

## Approaches (logo name)

|       | Approach                                                 | Trade-off                                                                                     |
| ----- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| **A** | **`aria-labelledby` the title when `logoAlt` is unset.** | **Always named; entities and markup resolve correctly. A tagline title is a weak link name.** |
| B     | Default `logoAlt` to `title` with tags stripped.         | `title` is HTML: entities like `&amp;` would be escaped again, and tag-stripping is fragile.  |
| C     | Make `logoAlt` required.                                 | Only TypeScript users see it; `''` and plain-JS consumers still get an unnamed link.          |

**Chosen: A (approved by the maintainer).**

## Left to the builder

- Test names and story layout.
- How the play test checks "visible outline" (for example `getComputedStyle(link).outlineStyle !== 'none'`).
