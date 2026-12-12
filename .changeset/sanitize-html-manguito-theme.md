---
'@bobbykim/manguito-theme': minor
---

Add `sanitizeHtml(html, profile)` (`@bobbykim/manguito-theme/util`) and `useSanitizedHtml(source, profile)` (`@bobbykim/manguito-theme/composable`) to clean HTML strings before `v-html`. Two profiles: `inline` (formatting tags for titles and labels) and `rich` (paragraphs, lists, headings, links, images; no form controls or embeds). Tooltip content, including `vTooltip` text, now uses the `rich` profile, so SVG, MathML, form controls and `<style>` are removed from it.
