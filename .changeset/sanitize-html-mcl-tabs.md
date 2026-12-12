---
'@bobbykim/mcl-tabs': patch
---

`MclTabsA` (tab `content`): HTML in `content` is now sanitized before rendering (`rich` profile). Scripts, event handlers and `javascript:` URLs are removed, as is markup outside the allowed list (its text is kept). Content that disappears from tabs: `<iframe>` (for example video embeds), `<object>` and `<embed>`, form controls, `<style>`, SVG and MathML.
