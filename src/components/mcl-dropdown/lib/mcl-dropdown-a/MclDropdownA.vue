<script setup lang="ts">
import type {
  BodyText,
  ColorPalette,
  FontWeight,
} from '@bobbykim/manguito-theme'
import {
  generateClass,
  DropdownContainer,
  DropdownContent,
} from '@bobbykim/manguito-theme'
import { computed, ref } from 'vue'
import type { DropdownItem } from './index.types'

const props = withDefaults(
  defineProps<{
    title: string
    buttonColor?: ColorPalette
    buttonRounded?: boolean
    buttonTextColor?: ColorPalette
    buttonInvert?: boolean
    dropdownItems: DropdownItem[]
    dropdownColor?: ColorPalette
    showBorder?: boolean
    rounded?: boolean
    showShadow?: boolean
    hoverBgColor?: ColorPalette
    dropdownTextSize?: BodyText
    dropdownFontWeight?: FontWeight
    dropdownTextColor?: ColorPalette
    showSeparator?: boolean
  }>(),
  {
    buttonColor: 'warning',
    buttonRounded: false,
    buttonTextColor: 'black',
    buttonInvert: false,
    dropdownColor: 'white',
    showBorder: true,
    rounded: true,
    showShadow: true,
    hoverBgColor: 'light-4',
    dropdownTextSize: 'md',
    dropdownFontWeight: 'normal',
    dropdownTextColor: 'dark-3',
    showSeparator: false,
  },
)

const emit = defineEmits<{
  (e: 'button-click', event: Event): void
  (e: 'item-click', event: Event, item: DropdownItem): void
}>()
const togglerRef = ref<HTMLButtonElement>()

const dropdownButtonClass = computed(() => {
  /**
   * @param {ColorPalette} buttonColor - color of dropdown button
   * @param {boolean} buttonRounded - whether to have rounded border of button
   * @param {ColorPalette} buttonTextColor - font color for dropdown button
   * @param {boolean} buttonInvert - whether to have button inverted
   */
  const { buttonColor, buttonRounded, buttonTextColor, buttonInvert } = props
  const classArray: string[] = [
    generateClass.btnColorVariant({ color: buttonColor }),
  ]
  if (buttonRounded) {
    classArray.push('btn-round')
  }
  if (buttonInvert) {
    classArray.push('btn-invert')
  } else {
    classArray.push(generateClass.textColorVariant({ color: buttonTextColor }))
  }
  return classArray.join(' ')
})
const dropdownContentClass = computed<string>(() => {
  /**
   * @param {ColorPalette} dropdownColor - Background color of dropdown
   * @param {boolean} showBorder - whether to display border
   * @param {boolean} rounded - whether to have rounded border
   * @param {boolean} showShadow - whether to have drop shadow
   */
  const { dropdownColor, rounded, showBorder, showShadow } = props
  const classArray: string[] = [
    generateClass.bgColorVariant({ color: dropdownColor }),
  ]
  if (showBorder) {
    classArray.push('border')
  }
  if (rounded) {
    classArray.push('rounded-md')
  }
  if (showShadow) {
    classArray.push('drop-shadow-lg')
  }
  return classArray.join(' ')
})
const dropDownItemClass = computed<string>(() => {
  /**
   * TODO: set class for bg color on hover, font size, font weight, text color, and whether to display separating line between dropdown items
   * @param {ColorPalette} hoverBgColor - background color on hover
   * @param {BodyText} dropdownTextSize - font size of dropdown text
   * @param {FontWeight} dropdownFontWeight - font weight of dropdown text
   * @param {ColorPalette} dropdownTextColor - font color of dropdown text
   * @param {boolean} showSeparator - whether to display separator between dropdown items
   */
  const {
    hoverBgColor,
    dropdownTextSize,
    dropdownFontWeight,
    dropdownTextColor,
    showSeparator,
  } = props
  const classArray: string[] = [
    generateClass.hoverBgColorVariant({ color: hoverBgColor }),
    generateClass.focusBgColorVariant({ color: hoverBgColor }),
    generateClass.bodyTextVariant({ size: dropdownTextSize }),
    generateClass.fontWeightVariant({ weight: dropdownFontWeight }),
    generateClass.textColorVariant({ color: dropdownTextColor }),
  ]
  if (showSeparator) {
    classArray.push('border-b last:border-b-0')
  }
  return classArray.join(' ')
})
const dropdownButtonClick = (e: Event): void => {
  emit('button-click', e)
}
const dropdownItemClick = (e: Event, item: DropdownItem): void => {
  emit('item-click', e, item)
}
// Up/Down while the list is open and focus is on the toggle or an item (#135):
// the position comes from the focused item, so Tab and the arrows agree.
// Moves one item, stops at the ends, never scrolls the page.
const onArrowKey = (e: KeyboardEvent): void => {
  // Browser and OS shortcuts, e.g. Cmd+ArrowDown scrolls to the end (#160).
  if (e.altKey || e.ctrlKey || e.metaKey) return
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
  const toggler = togglerRef.value
  if (!toggler || toggler.getAttribute('aria-expanded') !== 'true') return
  const contentId = toggler.getAttribute('aria-controls')
  const content = contentId ? document.getElementById(contentId) : null
  const items = content
    ? Array.from(content.querySelectorAll<HTMLButtonElement>(':scope > button'))
    : []
  const active = document.activeElement
  const index = items.indexOf(active as HTMLButtonElement)
  if (active !== toggler && index === -1) return
  e.preventDefault()
  const last = items.length - 1
  let target: HTMLButtonElement | undefined
  if (e.key === 'ArrowDown') {
    target = index === -1 ? items[0] : items[Math.min(index + 1, last)]
  } else if (index !== -1) {
    target = items[Math.max(index - 1, 0)]
  }
  target?.focus()
}
</script>

<template>
  <div @keydown="onArrowKey">
    <dropdown-container>
      <template #toggler="{ toggle, dropdownState, attrs }">
        <button
          ref="togglerRef"
          type="button"
          v-bind="attrs"
          @click="(toggle($event), dropdownButtonClick($event))"
          class="btn flex items-center justify-between gap-2xs"
          :class="dropdownButtonClass"
        >
          <span>
            {{ title }}
          </span>
          <svg
            aria-hidden="true"
            focusable="false"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
            class="h-xs fill-current"
            :class="[
              dropdownState ? 'rotate-180' : 'rotate-0',
              'transition-transform duration-300 ease-in',
            ]"
          >
            <!--! Font Awesome Pro 6.1.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2022 Fonticons, Inc. -->
            <path
              d="M224 416c-8.188 0-16.38-3.125-22.62-9.375l-192-192c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0L224 338.8l169.4-169.4c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25l-192 192C240.4 412.9 232.2 416 224 416z"
            />
          </svg>
        </button>
      </template>
      <dropdown-content
        v-slot="{ itemClick }"
        :custom-class="dropdownContentClass"
      >
        <button
          v-for="(item, idx) in dropdownItems"
          :key="idx"
          type="button"
          class="block w-full px-xs py-2xs text-left first:pt-xs last:pb-xs"
          :class="dropDownItemClass"
          @click="(itemClick(), dropdownItemClick($event, item))"
        >
          {{ item.title }}
        </button>
      </dropdown-content>
    </dropdown-container>
  </div>
</template>
