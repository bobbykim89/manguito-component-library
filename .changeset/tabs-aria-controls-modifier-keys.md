---
'@bobbykim/manguito-theme': minor
---

`TabContainer`: two accessibility fixes for tabs that bind `tabAttrs` (#146).

- `tabAttrs(index, panelId?)` takes the `id` of the tab's `TabContent`. Pass it and `aria-controls` is in the server HTML. Without it nothing changes: the attribute is added once the panels have mounted.
- Arrow Left/Right, Home and End are left to the browser while Alt, Ctrl or Meta is held, so shortcuts such as Alt+Left (Back) work while a tab has focus.
