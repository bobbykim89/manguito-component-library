<script setup lang="ts">
import type {
  BodyText,
  ColorPalette,
  CtaTarget,
  HeadingLevel,
  HeadingSize,
} from '@bobbykim/manguito-theme'
import {
  generateClass,
  AccordionGroup,
  HeaderHorizontal,
} from '@bobbykim/manguito-theme'
import { useSanitizedHtml } from '@bobbykim/manguito-theme/composable'
import { ref } from 'vue'
import type { MenuCollapseType, MenuItemType } from '../common/index.types'
import NavCollapse from './NavCollapse.vue'
import NavDropdown from './NavDropdown.vue'
import NavLink from './NavLink.vue'

const props = withDefaults(
  defineProps<{
    logo: string
    logoSmall?: string
    logoAlt?: string
    title: string
    titleSize?: HeadingSize
    /** Heading element for the title. Unset (default): a `<span>`, not a heading. */
    titleLevel?: HeadingLevel
    titleColor?: ColorPalette
    titleBlockAsLink?: boolean
    titleBlockLinkTarget?: CtaTarget
    titleBlockLink: string
    menuItems: Array<MenuItemType | MenuCollapseType>
    menuItemAsLink?: boolean
    menuTextSize?: BodyText
    menuTextColor?: ColorPalette
    menuTextBold?: boolean
    showHighlight?: boolean
    highlightColor?: ColorPalette
    bgColor?: ColorPalette
    /** aria-label of the nav landmark(s). Defaults to "Main". */
    navLabel?: string
    /** Accessible name of the mobile menu button. Defaults to "Menu". */
    menuLabel?: string
    mobileMenuBgColor?: ColorPalette
    drawerBtnColor?: ColorPalette
    showDrawerBorder?: boolean
    fadeInOnScroll?: boolean
    scrollDistance?: number
  }>(),
  {
    logoAlt: '',
    titleSize: 'md',
    titleColor: 'dark-3',
    titleBlockAsLink: false,
    titleBlockLinkTarget: '_self',
    menuItemAsLink: false,
    menuTextSize: 'md',
    menuTextColor: 'dark-3',
    menuTextBold: false,
    showHighlight: true,
    highlightColor: 'primary',
    bgColor: 'light-1',
    mobileMenuBgColor: 'light-2',
    drawerBtnColor: 'dark-1',
    showDrawerBorder: true,
    fadeInOnScroll: true,
    scrollDistance: 50,
  },
)

const componentRef = ref<InstanceType<typeof HeaderHorizontal>>()
const slots = defineSlots<{
  'content-right': any
  'mobile-bottom'(props: { headerClose: () => void }): any
}>()
const safeTitle = useSanitizedHtml(() => props.title, 'inline')

const emit = defineEmits<{
  (e: 'toggle-drawer', event: Event, open: boolean): void
  (e: 'title-click', event: Event, url: string, target: CtaTarget): void
  (e: 'menu-click', event: Event, item: MenuItemType): void
  (e: 'collapse-click', event: Event, title: string, visible: boolean): void
}>()

const closeNav = (): void => {
  componentRef.value?.headerClose()
}

const handleTitleClick = (e: Event): void => {
  const { titleBlockAsLink, titleBlockLink, titleBlockLinkTarget } = props
  if (!titleBlockAsLink) {
    e.preventDefault()
  }
  emit('title-click', e, titleBlockLink, titleBlockLinkTarget)
  closeNav()
}
const handleMenuItemClick = (e: Event, item: MenuItemType): void => {
  const { menuItemAsLink } = props
  if (!menuItemAsLink) {
    e.preventDefault()
  }
  emit('menu-click', e, item)
  closeNav()
}
const handleCollapsableMenuClick = (
  e: Event,
  title: string,
  visible: boolean,
) => {
  emit('collapse-click', e, title, visible)
}

const getTitleClass = (size: HeadingSize, color: ColorPalette): string => {
  /**
   * @param {HeadingSize} size - titleSize
   * @param {ColorPalette} color - titleColor
   */
  const classArray: string[] = [
    generateClass.h2Variant({ size: size }),
    generateClass.textColorVariant({ color: color }),
  ]
  return classArray.join(' ')
}

const hasChildren = (item: MenuItemType | MenuCollapseType) => {
  const NavCollapse = item as MenuCollapseType
  if (typeof NavCollapse.children === 'undefined') {
    return false
  }
  return NavCollapse.children.length > 0
}

defineExpose({
  headerClose: closeNav,
})
</script>

<template>
  <HeaderHorizontal
    :nav-label="navLabel"
    :menu-label="menuLabel"
    ref="componentRef"
    :bg-color="bgColor"
    :show-drawer-border="showDrawerBorder"
    :drawer-btn-color="drawerBtnColor"
    :fade-in-on-scroll="fadeInOnScroll"
    :scroll-distance="scrollDistance"
    :mobile-menu-bg-color="mobileMenuBgColor"
  >
    <template #content>
      <div class="flex flex-shrink-0 items-center self-center">
        <div class="mr-2xs h-md align-middle md:mr-sm md:h-lg lg:h-xl">
          <a
            :href="titleBlockLink"
            :target="titleBlockLinkTarget"
            tabindex="-1"
            aria-hidden="true"
            @click="handleTitleClick"
          >
            <img
              :src="logo"
              :alt="logoAlt"
              class="h-full"
              :class="[logoSmall ? 'hidden lg:inline-block' : 'inline-block']"
            />
            <img
              v-if="logoSmall"
              :src="logoSmall"
              :alt="logoAlt"
              class="inline-block h-full lg:hidden"
            />
          </a>
        </div>
        <div class="ml-2 flex flex-col justify-center">
          <a
            :href="titleBlockLink"
            :target="titleBlockLinkTarget"
            @click="handleTitleClick"
          >
            <component
              :is="titleLevel ?? 'span'"
              class="inline-block align-middle tracking-wider"
              :class="getTitleClass(titleSize, titleColor)"
              ><span v-html="safeTitle"></span></component
            ><span v-if="titleBlockLinkTarget === '_blank'" class="sr-only">
              (opens in a new tab)</span
            >
          </a>
          <!-- desktop nav menu -->
          <ul class="hidden flex-wrap lg:flex">
            <li
              class="mr-xs last:mr-0"
              v-for="(item, index) in menuItems"
              :key="`menu-${index}`"
            >
              <nav-link
                v-if="!hasChildren(item)"
                :nav-item="item as MenuItemType"
                :menu-text-color="menuTextColor"
                :menu-text-size="menuTextSize"
                :menu-text-bold="menuTextBold"
                :show-highlight="showHighlight"
                :highlight-color="highlightColor"
                :as-link="menuItemAsLink"
                @nav-link="handleMenuItemClick"
              ></nav-link>
              <nav-dropdown
                v-else
                :nav-item="item as MenuCollapseType"
                :menu-text-color="menuTextColor"
                :menu-text-size="menuTextSize"
                :menu-text-bold="menuTextBold"
                :show-highlight="showHighlight"
                :highlight-color="highlightColor"
                :bg-color="bgColor"
                :as-link="menuItemAsLink"
                @child-click="handleMenuItemClick"
                @label-click="handleCollapsableMenuClick"
              ></nav-dropdown>
            </li>
          </ul>
        </div>
      </div>
    </template>
    <template #content-right>
      <div v-if="slots['content-right']" class="hidden lg:block">
        <slot name="content-right"></slot>
      </div>
    </template>
    <template #mobile-content>
      <div>
        <AccordionGroup>
          <ul class="flex flex-col items-center justify-center p-xs">
            <li
              class="mb-2xs last:mb-0"
              v-for="(item, index) in menuItems"
              :key="`mobile-${index}`"
            >
              <nav-link
                v-if="!hasChildren(item)"
                :nav-item="item as MenuItemType"
                :menu-text-color="menuTextColor"
                :menu-text-size="menuTextSize"
                :menu-text-bold="menuTextBold"
                :show-highlight="showHighlight"
                :highlight-color="highlightColor"
                :as-link="menuItemAsLink"
                @nav-link="handleMenuItemClick"
              ></nav-link>
              <nav-collapse
                v-else
                :nav-item="item as MenuCollapseType"
                :menu-text-color="menuTextColor"
                :menu-text-size="menuTextSize"
                :menu-text-bold="menuTextBold"
                :show-highlight="showHighlight"
                :highlight-color="highlightColor"
                :as-link="menuItemAsLink"
                @child-click="handleMenuItemClick"
                @label-click="handleCollapsableMenuClick"
              ></nav-collapse>
            </li>
          </ul>
        </AccordionGroup>
        <div v-if="slots['mobile-bottom']">
          <slot name="mobile-bottom" :header-close="closeNav"></slot>
        </div>
      </div>
    </template>
  </HeaderHorizontal>
</template>
