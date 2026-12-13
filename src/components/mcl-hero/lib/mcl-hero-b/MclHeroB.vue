<script setup lang="ts">
import type {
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
    showHighlight?: boolean
    highlightColor?: ColorPalette
    fullWidth?: boolean
    imageSource: string
    /** Describes an informative image for screen readers. Unset: decorative. */
    imageAlt?: string
    showGradients?: boolean
    gradientColor?: ColorPalette
  }>(),
  {
    titleLevel: 'h1',
    titleSize: 'md',
    titleColor: 'white',
    showHighlight: false,
    highlightColor: 'dark-3',
    fullWidth: true,
    showGradients: true,
    gradientColor: 'dark-3',
  },
)
const slots = defineSlots<{
  default: any
}>()
const safeTitle = useSanitizedHtml(() => props.title, 'inline')

// The image is a CSS background, so it is described by a hidden span (#134).
const imageAltText = computed<string>(() => props.imageAlt?.trim() ?? '')
const getBgImage = (img: string) => {
  /**
   * @param {string} img - imageSource
   */
  return { 'background-image': `url('${img}')` }
}
const sectionWidthClass = computed<string>(() => {
  /**
   * @param {boolean} fullWidth
   */
  const { fullWidth } = props
  return fullWidth ? '' : 'xl:container'
})
const titleClass = computed<string>(() => {
  /**
   * @param {HeadingLevel} titleLevel
   * @param {HeadingSize} titleSize
   * @param {ColorPalette} titleColor
   */
  const { titleLevel, titleSize, titleColor } = props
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
  return classArray.join(' ')
})
const titleHighlightClass = computed<string>(() => {
  /**
   * @param {ColorPalette} highlightColor
   * @param {boolean} showHighlight
   */
  const { highlightColor, showHighlight } = props
  const classArray: string[] = [
    generateClass.bgColorVariant({ color: highlightColor }),
    'shadow-lg',
    'px-xs',
  ]
  return showHighlight ? classArray.join(' ') : ''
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
    class="bg-image-container relative flex flex-col justify-end"
    :class="sectionWidthClass"
    :style="getBgImage(imageSource)"
  >
    <span
      v-if="imageAltText"
      role="img"
      :aria-label="imageAltText"
      class="sr-only"
    ></span>
    <div
      v-if="showGradients"
      class="absolute inset-0 top-1/3 bg-linear-to-t to-transparent"
      :class="gradientColorClass"
    ></div>
    <div class="relative h-full px-xs">
      <div class="container">
        <div class="px-0 py-md lg:py-lg">
          <component :is="titleLevel" :class="titleClass">
            <span
              class="box-decoration-clone py-2xs"
              :class="titleHighlightClass"
              v-html="safeTitle"
            >
            </span>
          </component>
          <!-- Always rendered: without slot content it is the md:mt-sm spacer
               that has always sat below the title from md up. -->
          <div
            class="w-full md:mt-sm md:w-3/4"
            :class="{ 'mt-xs': slots.default }"
          >
            <slot />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.bg-image-container {
  background-repeat: no-repeat;
  background-size: cover;
  background-position: top;
  min-height: 256px;

  @media screen and (min-width: 768px) {
    min-height: 400px;
  }
  @media screen and (min-width: 1024px) {
    min-height: 512px;
  }
}
</style>
