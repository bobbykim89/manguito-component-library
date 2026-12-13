<script setup lang="ts">
import type {
  BodyText,
  ColorPalette,
  HeadingLevel,
  HeadingSize,
} from '@bobbykim/manguito-theme'
import { generateClass } from '@bobbykim/manguito-theme'
import { useSanitizedHtml } from '@bobbykim/manguito-theme/composable'
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    title: string
    titleLevel?: HeadingLevel
    titleSize?: HeadingSize
    titleColor?: ColorPalette
    showTitleShadow?: boolean
    showHighlight?: boolean
    highlightColor?: ColorPalette
    imageSource: string
    /** Describes an informative image for screen readers. Unset: decorative. */
    imageAlt?: string
    showGradient?: boolean
    gradientColor?: ColorPalette
    showLabel?: boolean
    labelText?: string
    labelTextSize?: BodyText
    labelTextColor?: ColorPalette
    labelBgColor?: ColorPalette
  }>(),
  {
    titleLevel: 'h1',
    titleSize: 'md',
    titleColor: 'dark-3',
    showTitleShadow: true,
    showHighlight: true,
    showGradient: true,
    highlightColor: 'primary',
    gradientColor: 'primary',
    showLabel: true,
    labelTextSize: 'md',
    labelTextColor: 'light-1',
    labelBgColor: 'dark-3',
  },
)
const slots = defineSlots<{
  default: any
}>()

const safeTitle = useSanitizedHtml(() => props.title, 'inline')
const safeLabelText = useSanitizedHtml(() => props.labelText, 'inline')

// The image is a CSS background, so it is described by a hidden span (#134).
const imageAltText = computed<string>(() => props.imageAlt?.trim() ?? '')

const getBgImage = (img: string) => {
  /**
   * @img - bgImage
   */
  return {
    '--bg-image': `url('${img}')`,
  }
}
const titleClass = computed<string>(() => {
  /**
   * @param {HeadingLevel} titleLevel
   * @param {HeadingSize} titleSize
   * @param {ColorPalette} titleColor
   * @param {boolean} showTitleShadow
   */
  const { titleLevel, titleSize, titleColor, showTitleShadow } = props
  const headingVariants = {
    h1: generateClass.h1Variant,
    h2: generateClass.h2Variant,
    h3: generateClass.h3Variant,
    h4: generateClass.h4Variant,
  }
  const classArray: string[] = [
    headingVariants[titleLevel]({ size: titleSize }),
    generateClass.textColorVariant({ color: titleColor }),
  ]
  if (showTitleShadow) {
    classArray.push('drop-shadow-lg')
  }
  return classArray.join(' ')
})
const labelClass = computed<string>(() => {
  /**
   * @param {BodyText} labelTextSize
   * @param {ColorPalette} labelTextColor
   * @param {ColorPalette} labelBgColor
   */
  const { labelTextSize, labelTextColor, labelBgColor } = props
  const classArray: string[] = [
    generateClass.bodyTextVariant({ size: labelTextSize }),
    generateClass.textColorVariant({ color: labelTextColor }),
    generateClass.bgColorVariant({ color: labelBgColor }),
  ]
  return classArray.join(' ')
})
const gradientColorClass = computed<string>(() => {
  const { gradientColor } = props
  /**
   * @param {ColorPalette} gradientColor
   */
  switch (gradientColor) {
    case 'primary':
      return 'from-primary/80'
    case 'secondary':
      return 'from-secondary/80'
    case 'success':
      return 'from-success/80'
    case 'danger':
      return 'from-danger/80'
    case 'info':
      return 'from-info/80'
    case 'warning':
      return 'from-warning/80'
    case 'light-1':
      return 'from-light-1/80'
    case 'light-2':
      return 'from-light-2/80'
    case 'light-3':
      return 'from-light-3/80'
    case 'light-4':
      return 'from-light-4/80'
    case 'dark-1':
      return 'from-dark-1/80'
    case 'dark-2':
      return 'from-dark-2/80'
    case 'dark-3':
      return 'from-dark-3/80'
    case 'dark-4':
      return 'from-dark-4/80'
    case 'black':
      return 'from-black/80'
    case 'white':
      return 'from-white/80'
    default:
      return ''
  }
})
</script>

<template>
  <section
    class="section-bg relative flex flex-col items-center justify-evenly"
    :style="getBgImage(imageSource)"
  >
    <span
      v-if="imageAltText"
      role="img"
      :aria-label="imageAltText"
      class="sr-only"
    ></span>
    <div
      v-if="showGradient"
      class="absolute inset-0 top-1/3 bg-linear-to-t to-transparent"
      :class="gradientColorClass"
    ></div>
    <div class="relative px-sm py-md md:px-md md:py-lg">
      <div v-if="showLabel" class="mb-2xs">
        <span
          v-html="safeLabelText"
          class="px-2xs py-3xs"
          :class="labelClass"
        ></span>
      </div>
      <!-- Inner span: the server renderer drops v-html on <component :is> (#134). -->
      <component
        :is="titleLevel"
        class="mb-2xs tracking-wide"
        :class="titleClass"
        ><span v-html="safeTitle"></span
      ></component>
      <div
        v-if="showHighlight"
        class="mb-xs h-3xs w-md md:h-2xs"
        :class="generateClass.bgColorVariant({ color: highlightColor })"
      ></div>
    </div>
    <div
      v-if="slots.default"
      class="relative px-sm md:max-w-[60vw] lg:max-w-[50vw] xl:max-w-[40vw] 2xl:max-w-[35vw]"
    >
      <slot></slot>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.section-bg {
  min-height: 100vh;
  position: relative;
  -webkit-clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);

  &::before {
    content: '';
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    z-index: -1;
    position: fixed;
    background-position: center 5%;
    background-size: cover;
    background-repeat: no-repeat;
    will-change: transform;
    background-image: var(--bg-image);
  }
}
</style>
