---
'@bobbykim/mcl-hero': patch
---

`MclHeroA` (`title`, `subTitle`), `MclHeroB` (`title`), `MclHeroC` (`labelText`, `title`): HTML in these props is now sanitized before rendering (`inline` profile). Scripts, event handlers and `javascript:` URLs are removed, as is markup outside the allowed list (its text is kept).
