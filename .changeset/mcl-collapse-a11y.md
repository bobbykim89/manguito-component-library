---
'@bobbykim/mcl-collapse': minor
---

Heading structure for `MclCollapseA` and `MclCollapseB` (#137).

- **`MclCollapseA`'s heading now wraps its trigger.** Changes: the title was an `<h3>` inside the `<button>`, where screen readers don't expose it as a heading. It is now `<h3><button><span>title</span></button></h3>` (the WAI-ARIA accordion pattern). The size and colour classes moved from the `<h3>` to the inner `<span>`, so the look is unchanged. The `tab` slot stays beside the heading.
- **New `titleLevel` prop on `MclCollapseA`** (`'h1'`–`'h4'`, default `'h3'`, the level it had before).
- **New opt-in `titleLevel` prop on `MclCollapseB`.** Unset (default), the output is unchanged. Set, the trigger button is wrapped in that heading.
