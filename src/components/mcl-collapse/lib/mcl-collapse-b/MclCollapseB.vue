<script setup lang="ts">
import type {
  ColorPalette,
  HeadingLevel,
  HeadingSize,
} from '@bobbykim/manguito-theme'
import { generateClass, Collapse } from '@bobbykim/manguito-theme'
import { computed, h, ref, type FunctionalComponent } from 'vue'

const props = withDefaults(
  defineProps<{
    collapseId: string
    title: string
    /** Heading element that wraps the trigger. Unset (default): no heading. */
    titleLevel?: HeadingLevel
    titleColor?: ColorPalette
    titleSize?: HeadingSize
    borderColor?: ColorPalette
    bgColor?: ColorPalette
    triggerBgColor?: ColorPalette
    iconColor?: ColorPalette
    rounded?: boolean
    showShadow?: boolean
    visible?: boolean
  }>(),
  {
    titleColor: 'light-1',
    titleSize: 'md',
    borderColor: 'light-3',
    bgColor: 'light-1',
    triggerBgColor: 'primary',
    iconColor: 'light-1',
    rounded: true,
    showShadow: true,
    visible: false,
  },
)

defineSlots<{
  default: any
}>()
const emit = defineEmits<{
  (e: 'collapse-open', visible: boolean, title: string): void
  (e: 'collapse-close', visible: boolean, title: string): void
}>()

// Wraps the trigger in a heading only when a level is set. Unset, it returns
// the button vnode itself (not an array, which Vue would wrap in a fragment),
// so the default DOM and server HTML are unchanged (#137).
const HeadingWrap: FunctionalComponent<{ level?: HeadingLevel }> = (
  { level },
  { slots },
) => {
  const children = slots.default?.() ?? []
  if (level) return h(level, { class: 'w-full' }, children)
  return children.length === 1 ? children[0] : children
}
HeadingWrap.props = ['level']

const collapseRef = ref<InstanceType<typeof Collapse>>()
// Read the panel's own state: inside an AccordionGroup, `visible` can lose to
// an earlier item (#107). Before the panel mounts, fall back to the prop so the
// server render and the first client render agree.
const isOpen = computed(() => collapseRef.value?.isOpen ?? props.visible)

const handleOpen = (): void => {
  emit('collapse-open', true, props.title)
}
const handleClose = (): void => {
  emit('collapse-close', false, props.title)
}

const getBorderClass = (
  bColor: ColorPalette,
  bgColor: ColorPalette,
  rounded: boolean,
  dShadow: boolean,
): string => {
  const borderInfo: string[] = [
    'border',
    generateClass.borderColorVariant({ color: bColor }),
    generateClass.bgColorVariant({ color: bgColor }),
  ]

  if (dShadow) {
    borderInfo.push('shadow-md')
  }
  if (rounded) {
    borderInfo.push('rounded-2xl')
  } else {
    borderInfo.push('rounded-sm')
  }

  return borderInfo.join(' ')
}

const getTitleClass = (size: HeadingSize, color: ColorPalette): string => {
  const classArray: string[] = [
    generateClass.h3Variant({ size: size }),
    generateClass.textColorVariant({ color: color }),
  ]
  return classArray.join(' ')
}
</script>

<template>
  <div
    class="w-full overflow-hidden p-2xs"
    :class="getBorderClass(borderColor, bgColor, rounded, showShadow)"
  >
    <HeadingWrap :level="titleLevel">
      <button
        type="button"
        :id="`${collapseId}-trigger`"
        :aria-expanded="isOpen"
        :aria-controls="collapseId"
        @click="collapseRef?.toggle()"
        class="flex w-full cursor-pointer items-center justify-between px-4 py-2 transition duration-200 ease-in hover:bg-opacity-70"
        :class="[
          rounded ? 'rounded-lg' : 'rounded-sm',
          generateClass.bgColorVariant({ color: triggerBgColor }),
        ]"
      >
        <span :class="getTitleClass(titleSize, titleColor)">{{ title }}</span>
        <div
          aria-hidden="true"
          class="ml-xs flex items-center justify-center md:ml-sm lg:ml-md"
        >
          <svg
            aria-hidden="true"
            focusable="false"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
            class="h-xs transition-transform duration-300 ease-in"
            :class="[
              !isOpen ? 'rotate-0' : 'rotate-180',
              generateClass.svgFillColorVariant({ color: iconColor }),
            ]"
          >
            <!--! Font Awesome Pro 6.1.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2022 Fonticons, Inc. -->
            <path
              d="M224 416c-8.188 0-16.38-3.125-22.62-9.375l-192-192c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0L224 338.8l169.4-169.4c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25l-192 192C240.4 412.9 232.2 416 224 416z"
            />
          </svg>
        </div>
      </button>
    </HeadingWrap>
    <div class="overflow-hidden">
      <Collapse
        ref="collapseRef"
        :id="collapseId"
        :visible="visible"
        custom-class="px-xs pt-xs pb-2xs"
        role="region"
        :aria-labelledby="`${collapseId}-trigger`"
        @open="handleOpen"
        @close="handleClose"
      >
        <slot></slot>
      </Collapse>
    </div>
  </div>
</template>
