---
'@bobbykim/mcl-container': patch
---

`MclContainerB`: an empty or whitespace-only `imageAlt` now marks the parallax image decorative (#138). The image is hidden from assistive tech (`aria-hidden="true"`) instead of being exposed as an unnamed `role="img"`. A non-empty description is trimmed and works as before.
