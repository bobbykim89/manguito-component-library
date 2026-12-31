# @bobbykim/manguito-theme

manguito-theme includes basic config for MCL, including type definitions for theme and base components, and generateClass function that returns tailwindCSS style classes.

## Demo

[MCL Storybook Page](https://manguito-component-library.bobbykim.dev/)

- [Installation](https://manguito-component-library.bobbykim.dev/?path=/docs/introduction-installation--docs)
- Base Components
  - [Alert](https://manguito-component-library.bobbykim.dev/?path=/docs/base-base-component-alert-component--alert)
  - [Card](https://manguito-component-library.bobbykim.dev/?path=/docs/base-base-component-card-component--card)
  - [Carousel](https://manguito-component-library.bobbykim.dev/?path=/docs/base-base-component-carousel-component--carousel)
  - [Collapse](https://manguito-component-library.bobbykim.dev/?path=/docs/base-base-component-collapse-component--collapse)
  - [Dropdown](https://manguito-component-library.bobbykim.dev/?path=/docs/base-base-component-dropdown-component--dropdown)
  - [Modal](https://manguito-component-library.bobbykim.dev/?path=/docs/base-base-component-modal-component--modal)
  - [Sidebar](https://manguito-component-library.bobbykim.dev/?path=/docs/base-base-component-sidebar-component--sidebar)
  - [Tabs](https://manguito-component-library.bobbykim.dev/?path=/docs/base-base-component-tab-component--tabs)
  - [Tooltip](https://manguito-component-library.bobbykim.dev/?path=/docs/base-base-component-directives-tooltip--tooltip)
  - [Click Outside](https://manguito-component-library.bobbykim.dev/?path=/docs/base-base-component-directives-click-outside--clickoutside)
  - [Header (Horizontal)](https://manguito-component-library.bobbykim.dev/?path=/docs/base-base-component-header-horizontal--headerhorizontal)
  - [Header (Vertical)](https://manguito-component-library.bobbykim.dev/?path=/docs/base-base-component-header-vertical--headervertical)
- Utility Class
  - [Button Class](https://manguito-component-library.bobbykim.dev/?path=/docs/base-utility-class-button-class--button)
  - [Link Class](https://manguito-component-library.bobbykim.dev/?path=/docs/base-utility-class-link-class--link)
  - [List Class](https://manguito-component-library.bobbykim.dev/?path=/docs/base-utility-class-list-class--list)

## Install

```sh
npm i -D tailwindcss postcss @tailwindcss/postcss sass @vueuse/core
npm i @bobbykim/manguito-theme
```

## Setup

in postcss.config.js file:

```js
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

in you main css file

```css
@import 'tailwindcss';
@import '@bobbykim/manguito-theme/mcl-theme-v4.css';
@source '...<relative path from css file>/node_modules/@bobbykim';
```

## Theme color configuration

You can change theme configurations through few different methods.

Method 1: CSS Variable Override

```css
@import 'tailwindcss';

/* User's custom theme overrides */
:root {
  /* Custom color palette */
  --mcl-primary: #3b82f6; /* Custom blue */
  --mcl-secondary: #10b981; /* Custom green */
  --mcl-danger: #ef4444; /* Custom red */
  --mcl-warning: #f59e0b; /* Custom amber */

  /* Custom spacing */
  --mcl-spacing-xs: 12px; /* Instead of default 16px */
  --mcl-spacing-md: 24px; /* Instead of default 32px */

  /* Custom font sizes */
  --mcl-text-size-lg: 20px; /* Instead of default 18px */
}

/* Import MCL theme after defining overrides */
@import '@bobbykim/manguito-theme/mcl-theme-v4.css';
```

Method 2: CSS Layer Override

```css
@import 'tailwindcss';
@import '@bobbykim/manguito-theme/mcl-theme-v4.css';

@layer theme {
  @theme {
    /* Override specific colors */
    --color-primary: #8b5cf6;
    --color-secondary: #06b6d4;

    /* Add new custom colors */
    --color-brand: #ff6b35;
    --color-accent: #4ade80;

    /* Override spacing */
    --spacing-lg: 56px;
    --spacing-xl: 80px;
  }
}
```

Method 3: Dynamic Theme Switching
Users can implement theme switching by changing CSS variables dynamically:

```css
@import 'tailwindcss';

/* Light theme */
[data-theme='light'] {
  --mcl-primary: #2563eb;
  --mcl-secondary: #059669;
  --mcl-dark-3: #374151;
}

/* Dark theme */
[data-theme='dark'] {
  --mcl-primary: #3b82f6;
  --mcl-secondary: #10b981;
  --mcl-dark-3: #111827;
}

/* Import theme after defining theme variants */
@import '@bobbykim/manguito-theme/mcl-theme-v4.css';
```

### Named sizes

The theme's spacing names (`3xs` to `3xl`) are also Tailwind's names for container widths. They resolve like this:

| Class                                               | Scale                      | `md`    |
| --------------------------------------------------- | -------------------------- | ------- |
| `max-w-*`, `min-w-*`, `basis-*`                     | Tailwind's container width | `28rem` |
| `w-*`, `h-*`, `size-*`, `p-*`, `m-*`, `gap-*`, etc. | The theme's spacing        | `2rem`  |

`w-*` is the one that differs from plain Tailwind, where `w-md` is `28rem`. To use the other scale, name the variable: `w-(--container-md)` is `28rem` and `max-w-(--spacing-md)` is `2rem`.

### Keyboard focus ring

Buttons, form controls and carousel arrows share one keyboard focus ring: a
3px outline in `--mcl-focus-color` (default `dark-3`) with a 2px halo in
`--mcl-focus-halo` (default `light-1`) between it and the control. One of the
two always contrasts with the background. It follows `:focus-visible`, so
buttons show it for keyboard focus only. Override the variables like any
other, for example per theme:

```css
[data-theme='dark'] {
  --mcl-focus-color: #f1ac18;
}
```

Use it on your own controls with the `mcl-focus-ring` utility and a variant,
e.g. `focus-visible:mcl-focus-ring`. `btn-no-ring` is deprecated and no longer
hides it.

## Usage

`import generateClass from '@bobbykim/manguito-theme'`

in Vue component file.

```vue
<script setup lang="ts">
...
import generateClass, { <Base component you need> } from '@bobbykim/manguito-theme'
import type { <Type you need> } from '@bobbykim/manguito-theme'
...
</script>

<template>...</template>
```

### Collapse

The base `Collapse` component provides an animated height/opacity transition for collapsible content. It is controlled entirely from the outside — via the `:visible` prop or the `open()` / `close()` / `toggle()` methods exposed through a template ref.

**Props**

| Prop           | Type                 | Default        | Description                                                                                               |
| -------------- | -------------------- | -------------- | --------------------------------------------------------------------------------------------------------- |
| `id`           | `string`             | auto-generated | ID used to identify the panel within an `AccordionGroup`; also rendered as the element's `id` attribute   |
| `visible`      | `boolean`            | `false`        | Initial open state; reactive — updating it opens or closes the panel. See the `AccordionGroup` note below |
| `custom-class` | `string \| string[]` | `''`           | CSS class(es) applied to the inner content wrapper                                                        |

**Exposed methods:** `open()`, `close()`, `toggle()`

**Exposed state:** `isOpen` (read-only `boolean`)

Inside an `AccordionGroup`, `visible` works the same way, but only one panel can be open: if several start `visible`, the first one opens. Setting `visible` to `true` later opens that panel and closes the open one.

**Events:** `open(visible: boolean)`, `close(visible: boolean)`

---

#### Standalone collapse

A single panel triggered by a button. Hold a template `ref` to the component instance and call `toggle()`.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Collapse } from '@bobbykim/manguito-theme'

const collapseRef = ref<InstanceType<typeof Collapse>>()
</script>

<template>
  <button @click="collapseRef?.toggle()">Toggle</button>
  <Collapse ref="collapseRef" id="panel-1" custom-class="p-4">
    Collapsible content here.
  </Collapse>
</template>
```

---

#### Accordion with `AccordionGroup`

Wrap `Collapse` panels in `AccordionGroup` — each panel's `id` prop is how the group tracks which one is open. Triggers call `toggle()` via a template ref on each panel. To start with a panel open, set `visible` on it; if several are `visible`, the first one opens.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { AccordionGroup, Collapse } from '@bobbykim/manguito-theme'

const panel1 = ref<InstanceType<typeof Collapse>>()
const panel2 = ref<InstanceType<typeof Collapse>>()
</script>

<template>
  <AccordionGroup>
    <div>
      <button @click="panel1?.toggle()">Panel 1</button>
      <Collapse ref="panel1" id="panel-1" custom-class="p-4">
        Content for panel 1.
      </Collapse>
    </div>
    <div>
      <button @click="panel2?.toggle()">Panel 2</button>
      <Collapse ref="panel2" id="panel-2" custom-class="p-4">
        Content for panel 2.
      </Collapse>
    </div>
  </AccordionGroup>
</template>
```

---

#### Accordion with `v-for`

When panels are generated from an array, store refs in an array and call `toggle()` on the matching ref.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { AccordionGroup, Collapse } from '@bobbykim/manguito-theme'

const items = [
  { id: 'panel-1', title: 'Section 1', content: 'Content for section 1.' },
  { id: 'panel-2', title: 'Section 2', content: 'Content for section 2.' },
  { id: 'panel-3', title: 'Section 3', content: 'Content for section 3.' },
]

const panelRefs = ref<InstanceType<typeof Collapse>[]>([])
</script>

<template>
  <AccordionGroup>
    <div v-for="(item, index) in items" :key="item.id">
      <button @click="panelRefs[index]?.toggle()">{{ item.title }}</button>
      <Collapse
        :ref="
          (el) => {
            if (el) panelRefs[index] = el as InstanceType<typeof Collapse>
          }
        "
        :id="item.id"
        custom-class="p-4"
      >
        {{ item.content }}
      </Collapse>
    </div>
  </AccordionGroup>
</template>
```

---

### AccordionGroup

`AccordionGroup` is a wrapper component that ensures only one collapse item is open at a time. Use it with `MclCollapseA` or `MclCollapseB` from `@bobbykim/mcl-collapse`.

```vue
<script setup lang="ts">
import { AccordionGroup } from '@bobbykim/manguito-theme'
import { MclCollapseA } from '@bobbykim/mcl-collapse'
</script>

<template>
  <AccordionGroup>
    <MclCollapseA collapse-id="a1" title="Item 1">
      <template #content>...</template>
    </MclCollapseA>
    <MclCollapseA collapse-id="a2" title="Item 2">
      <template #content>...</template>
    </MclCollapseA>
  </AccordionGroup>
</template>
```

### Modal and Sidebar — preferred usage patterns

**Accessibility.** Both trap Tab focus while open, close on Escape, and return focus to the element that opened them. Each needs an accessible name: pass `title` for the built-in header, put the `titleId` slot prop on your own heading in a custom `#header`, or pass `aria-label`.

```vue
<Modal ref="modalRef">
  <template #header="{ close, titleId }">
    <h2 :id="titleId">Edit plan</h2>
    <button aria-label="Close" @click="close">✕</button>
  </template>
</Modal>

<Sidebar
  ref="sidebarRef"
  aria-label="Site menu"
  :show-header="false"
>...</Sidebar>
```

**Imperative control via `defineExpose`:**

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Modal } from '@bobbykim/manguito-theme'

const modalRef = ref()
</script>

<template>
  <button @click="modalRef.open()">Open</button>
  <Modal ref="modalRef" title="My Modal">...</Modal>
</template>
```

**Reactive control via `:visible` prop:**

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Modal } from '@bobbykim/manguito-theme'

const isOpen = ref(false)
</script>

<template>
  <button @click="isOpen = true">Open</button>
  <Modal :visible="isOpen" title="My Modal">...</Modal>
</template>
```

### Deprecated and sunsetted directives

Both directives are still exported from `@bobbykim/manguito-theme/directives` and will be removed in the next major release.

| Directive    | Status                                                                                                                                | Replacement                                                                            |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `v-toggle`   | Deprecated. Still works on `Modal` and `Sidebar`.                                                                                     | `defineExpose` ref or `:visible` prop                                                  |
| `v-collapse` | **Sunsetted.** No longer works with any collapse component, including the base `Collapse`. Logs a warning once per page when mounted. | `toggle()` on a `Collapse` template ref or `:visible`; `AccordionGroup` for accordions |

**Migrating from `v-collapse`**

| Old                                       | New                                                          |
| ----------------------------------------- | ------------------------------------------------------------ |
| `v-collapse:<id>` on a trigger            | `collapseRef.toggle()` on a template ref, or bind `:visible` |
| `accordion="<name>"` on `Collapse` panels | wrap the panels in `<AccordionGroup>`                        |

See [Standalone collapse](#standalone-collapse) and [Accordion with `AccordionGroup`](#accordion-with-accordiongroup) above for full examples.

## Dependencies

- @vueuse/core
- vue

## Dev Dependencies

- autoprefixer
- postcss
- sass
- tailwindcss

## Maintainers

- **Bobby Kim** - _Initial work_

## License

This project is licensed under the MIT License - see the [LICENSE.md](./LICENSE.md) file for details
