import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { AccordionGroup } from '@bobbykim/manguito-theme'
import { hydrate } from '@mcl/test-utils/ssr'
import { mount } from '@vue/test-utils'
import MclCollapseB from './MclCollapseB.vue'

const settle = () => new Promise((r) => setTimeout(r, 50))
const render = () =>
  h(
    MclCollapseB,
    { collapseId: 'c1', title: 'TITLE-TEXT' },
    { default: () => h('span', 'BODY-TEXT') },
  )
const panel = () =>
  document.getElementById('c1')!.firstElementChild as HTMLElement

describe('MclCollapseB (client)', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('hydrates with no warnings', async () => {
    const r = await hydrate(render)
    expect(r.warnings).toEqual([])
    r.unmount()
  })

  it('toggling after hydration opens a closed panel', async () => {
    const r = await hydrate(render)
    expect(panel().style.display).toBe('none')
    ;(document.getElementById('c1-trigger') as HTMLElement).click()
    await nextTick()
    await settle()
    expect(panel().style.display).not.toBe('none')
    expect(
      document.getElementById('c1-trigger')!.getAttribute('aria-expanded'),
    ).toBe('true')
    r.unmount()
  })

  // #107: inside an AccordionGroup only the first item that starts `visible`
  // opens, and each header's aria-expanded has to match its own panel.
  it('in an AccordionGroup, only the first visible item opens and headers match their panels', async () => {
    const item = (id: string, text: string) =>
      h(
        MclCollapseB,
        { collapseId: id, title: id, visible: true },
        { default: () => h('span', text) },
      )
    const r = await hydrate(() =>
      h(AccordionGroup, null, {
        default: () => [item('g1', 'ONE'), item('g2', 'TWO')],
      }),
    )
    await settle()
    const state = (id: string) => ({
      panelOpen:
        (document.getElementById(id)!.firstElementChild as HTMLElement).style
          .display !== 'none',
      ariaExpanded: document
        .getElementById(`${id}-trigger`)!
        .getAttribute('aria-expanded'),
    })
    expect(state('g1')).toEqual({ panelOpen: true, ariaExpanded: 'true' })
    expect(state('g2')).toEqual({ panelOpen: false, ariaExpanded: 'false' })
    expect(r.warnings).toEqual([])
    r.unmount()
  })
})

describe('MclCollapseB accessibility (#137)', () => {
  const props = { collapseId: 'c1', title: 'TITLE-TEXT' }
  const headings = 'h1, h2, h3, h4, h5, h6'

  it('renders no heading and no wrapper when titleLevel is unset', () => {
    const w = mount(MclCollapseB, { props })
    expect(w.find(headings).exists()).toBe(false)
    const first = w.element.firstElementChild!
    expect(first.tagName).toBe('BUTTON')
    expect(first.id).toBe('c1-trigger')
  })

  it('wraps the trigger button in the heading when titleLevel is set', () => {
    const w = mount(MclCollapseB, { props: { ...props, titleLevel: 'h2' } })
    expect(w.element.firstElementChild!.tagName).toBe('H2')
    const button = w.find('h2 > button#c1-trigger')
    expect(button.exists()).toBe(true)
    expect(button.attributes('aria-expanded')).toBe('false')
    expect(button.attributes('aria-controls')).toBe('c1')
    expect(button.text()).toContain('TITLE-TEXT')
  })

  it('hydrates with titleLevel set with no warnings', async () => {
    const r = await hydrate(() =>
      h(
        MclCollapseB,
        { ...props, titleLevel: 'h3' },
        { default: () => h('span', 'BODY-TEXT') },
      ),
    )
    expect(r.warnings).toEqual([])
    expect(document.querySelector('h3 > button#c1-trigger')).not.toBeNull()
    r.unmount()
  })
})
