<script setup lang="ts">
import type {
  ColorPalette,
  HeadingLevel,
  HeadingSize,
} from '@bobbykim/manguito-theme'
import { generateClass } from '@bobbykim/manguito-theme'
import { useElementSize } from '@vueuse/core'
import { computed, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    sectionBgColor?: ColorPalette
    containerBgColor?: ColorPalette
    imageSource: string
    /** Describes the image. `''` (or whitespace) marks it decorative. */
    imageAlt: string
    title: string
    titleLevel?: HeadingLevel
    titleSize?: HeadingSize
    titleColor?: ColorPalette
  }>(),
  {
    sectionBgColor: 'transparent',
    containerBgColor: 'light-2',
    titleLevel: 'h2',
    titleSize: 'md',
    titleColor: 'dark-3',
  },
)

defineSlots<{
  content: any
}>()
const mainContentElem = ref<HTMLDivElement>()
const { height } = useElementSize(mainContentElem)

const titleClass = computed<string>(() => {
  const { titleLevel, titleSize, titleColor } = props

  const headingOptions: Record<HeadingLevel, string> = {
    h1: generateClass.h1Variant({ size: titleSize }),
    h2: generateClass.h2Variant({ size: titleSize }),
    h3: generateClass.h3Variant({ size: titleSize }),
    h4: generateClass.h4Variant({ size: titleSize }),
  }
  const classArray: string[] = [
    generateClass.textColorVariant({ color: titleColor }),
    headingOptions[titleLevel],
  ]
  return classArray.join(' ')
})

// An empty description marks the image decorative: hidden, not an unnamed
// role="img" (#138).
const imageAltText = computed<string>(() => props.imageAlt?.trim() ?? '')

const parallaxImage = computed(() => {
  return {
    '--bg-image': `url('${props.imageSource}')`,
    '--space-height': `${height.value / 2}px`,
  }
})
</script>

<template>
  <section class="relative" :style="parallaxImage">
    <div
      :class="[
        generateClass.bgColorVariant({ color: sectionBgColor }),
        'space-hts',
      ]"
    ></div>
    <div class="relative">
      <div
        class="bg-image absolute inset-0 bg-cover bg-fixed bg-top bg-no-repeat"
        :role="imageAltText ? 'img' : undefined"
        :aria-label="imageAltText || undefined"
        :aria-hidden="imageAltText ? undefined : 'true'"
      ></div>
      <div
        class="relative z-10 container max-w-285 -translate-y-1/2 px-xs"
        ref="mainContentElem"
      >
        <div
          :class="generateClass.bgColorVariant({ color: containerBgColor })"
          class="px-xs py-md md:px-md md:py-lg lg:p-xl"
        >
          <div class="w-full">
            <component :is="titleLevel">
              <span :class="titleClass">{{ title }}</span>
            </component>
            <div class="mt-sm">
              <slot name="content" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.space-hts {
  height: calc(var(--space-height) + 36px);

  @media screen and (min-width: 768px) {
    height: calc(var(--space-height) + 48px);
  }
  @media screen and (min-width: 1024px) {
    height: calc(var(--space-height) + 64px);
  }
}
.bg-image {
  background-image: var(--bg-image);
}
</style>
