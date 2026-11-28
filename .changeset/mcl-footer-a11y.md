---
'@bobbykim/mcl-footer': minor
---

Keyboard and screen-reader fixes for `MclFooterA` (#136).

- **The logo link always has a name.** Changes: when `logoAlt` is unset or `''`, the logo image gets `alt=""` and the link is named by the footer title (`aria-labelledby`). Before, the image had no `alt`, so screen readers read its file name. Setting `logoAlt` names the link as before; a whitespace-only `logoAlt` counts as unset.
- **New `titleLevel` prop** (`'h1'`–`'h4'`, default `'h2'`) sets the title's heading element; the output is unchanged by default. The title text now sits in an inner `<span>`.
- **New-tab links say so.** Menu items with `target: '_blank'` and the logo link with `logoLinkTarget: '_blank'` get hidden text "(opens in a new tab)". Changes: menu link titles now sit in an inner `<span>` inside the `<a>`, so in a `menu-click` handler a click on the text gives the `<span>` as `event.target`. Read the link from the `item` argument (`item.url`) or from `event.currentTarget`, not from `event.target`.
- **Menu links always show keyboard focus.** They use the theme focus ring instead of `outline-none`, so focus stays visible with `showHighlight: false`. The look for mouse users is unchanged.
