import type { PropType } from 'vue'
import { computed, defineComponent, h } from 'vue'
import { generateClass } from '../theme'
import { sanitizeHtml } from '../util/sanitizeHtml'
import type { ColorPalette, Direction } from '../theme/static/theme.types'

const DIRECTION_CLASS_MAP: Record<Direction, string> = {
  left: 'tooltip-left',
  top: 'tooltip-top',
  bottom: 'tooltip-bottom',
  right: 'tooltip-right',
}

export default defineComponent({
  // eslint-disable-next-line vue/multi-word-component-names -- exported component; renaming it would change its public name
  name: 'Tooltip',
  props: {
    id: {
      type: String,
      default: undefined,
    },
    direction: {
      type: String as PropType<Direction>,
      default: 'right' as Direction,
    },
    color: {
      type: String as PropType<ColorPalette>,
      default: 'dark-3' as ColorPalette,
    },
    textColor: {
      type: String as PropType<ColorPalette>,
      default: 'white' as ColorPalette,
    },
    width: {
      type: [Number, String],
      default: 80,
    },
    customClass: {
      type: String,
      default: '',
    },
    content: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const defaultClassList: string =
      // `!`: hidden after Escape (#128) whatever the order of the variants
      'invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus:visible group-focus:opacity-100 group-data-[mcl-tooltip-dismissed]:invisible! group-data-[mcl-tooltip-dismissed]:opacity-0! z-[100] tooltip'
    const colorClass = computed<string>(() => {
      return [
        generateClass.bgColorVariant({ color: props.color }),
        generateClass.textColorVariant({ color: props.textColor }),
      ].join(' ')
    })
    const tooltipWidth = computed(() => {
      return { width: `${props.width}px` }
    })

    const tooltipDirection = computed<string>(() => {
      return DIRECTION_CLASS_MAP[props.direction] || DIRECTION_CLASS_MAP.right
    })

    const classList = computed<string[]>(() => [
      defaultClassList,
      tooltipDirection.value,
      colorClass.value,
      props.customClass,
    ])
    return () =>
      h('div', {
        id: props.id,
        class: classList.value,
        role: 'tooltip',
        innerHTML: sanitizeHtml(props.content, 'rich'),
        style: [tooltipWidth.value],
      })
  },
})
