---
'@bobbykim/mcl-hero': minor
---

Accessibility fixes for `MclHeroA`, `MclHeroB` and `MclHeroC` (#134).

- **New `imageAlt` prop on all three heroes.** The hero image is a CSS background, so screen readers couldn't describe it. With `imageAlt` set, the hero renders a visually hidden image element with that description before the title. Unset, `''` or whitespace only: nothing is rendered and the image stays decorative.
- **`MclHeroA` subtitle is a `<p>` by default.** Changes: `subTitleLevel` no longer defaults to `'h3'`, so a subtitle no longer adds a heading that skips a level. Set `subTitleLevel` to keep a heading. The look is unchanged.
- **`MclHeroB` shows its slot at every width.** Changes: slot content now appears below `md` (phones, and desktops at 200% zoom), full width there and three quarters from `md` as before. Without slot content the layout is unchanged at every width.
- **`MclHeroC` grows with its content.** It uses `min-height: 100vh` instead of `height: 100vh`, so content taller than the screen is no longer clipped. The look is unchanged when the content fits.
- **`MclHeroC`'s title is in the server-rendered HTML.** Before, server rendering produced an empty heading.
