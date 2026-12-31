---
'@bobbykim/manguito-theme': major
---

**Breaking:** `max-w-*`, `min-w-*` and `basis-*` with a named size (`3xs` to `3xl`) are Tailwind's container widths again (#126). The theme's spacing tokens used to replace them, so `max-w-md` was `2rem` instead of `28rem`.

What to change:

- If you relied on the small sizes, name the spacing variable: `max-w-md` becomes `max-w-(--spacing-md)`, and the same for `min-w-*` and `basis-*`.
- Workarounds such as `max-w-[28rem]` keep working and can go back to `max-w-md`.

Everything else stays on the theme's spacing scale, including `w-*`: `w-md` is still `2rem`. For Tailwind's width, use `w-(--container-md)`.
