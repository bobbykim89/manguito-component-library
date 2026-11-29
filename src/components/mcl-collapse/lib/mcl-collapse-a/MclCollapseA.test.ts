import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { AccordionGroup, generateClass } from '@bobbykim/manguito-theme'
import { mount } from '@vue/test-utils'
import { hydrate } from '@mcl/test-utils/ssr'
import MclCollapseA from './MclCollapseA.vue'

const settle = () => new Promise((r) => setTimeout(r, 50))
const render = () =>
  h(
    MclCollapseA,
    { collapseId: 'c1', title: 'TITLE-TEXT' },
    { content: () => h('span', 'BODY-TEXT') },
  )
const panel = () =>
  document.getElementById('c1')!.firstElementChild as HTMLElement

describe('MclCollapseA (client)', () => {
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
        MclCollapseA,
        { collapseId: id, title: id, visible: true },
        { content: () => h('span', text) },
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

describe('MclCollapseA accessibility (#137)', () => {
  const props = { collapseId: 'c1', title: 'TITLE-TEXT' }

  it('wraps the trigger button in an h3 by default', () => {
    const w = mount(MclCollapseA, { props })
    const button = w.find('h3 > button#c1-trigger')
    expect(button.exists()).toBe(true)
    expect(button.attributes('aria-expanded')).toBe('false')
    expect(button.attributes('aria-controls')).toBe('c1')
    expect(w.find('button h3').exists()).toBe(false)
  })

  it('renders the heading at titleLevel', () => {
    const w = mount(MclCollapseA, { props: { ...props, titleLevel: 'h2' } })
    expect(w.find('h2 > button#c1-trigger').exists()).toBe(true)
    expect(w.find('h3').exists()).toBe(false)
  })

  it('keeps the title classes on a span inside the button', () => {
    const w = mount(MclCollapseA, { props })
    const span = w.find('button#c1-trigger > span')
    expect(span.text()).toBe('TITLE-TEXT')
    const expected = [
      generateClass.h3Variant({ size: 'sm' }),
      generateClass.textColorVariant({ color: 'dark-3' }),
    ]
      .join(' ')
      .split(/\s+/)
      .filter(Boolean)
    for (const c of expected) expect(span.classes()).toContain(c)
  })

  it('keeps the tab slot outside the heading', () => {
    const w = mount(MclCollapseA, {
      props,
      slots: { tab: '<button id="tab-btn">x</button>' },
    })
    expect(w.find('#tab-btn').exists()).toBe(true)
    expect(w.find('h3 #tab-btn').exists()).toBe(false)
  })

  it('hydrates with a custom titleLevel with no warnings', async () => {
    const r = await hydrate(() =>
      h(
        MclCollapseA,
        { ...props, titleLevel: 'h4' },
        { content: () => h('span', 'BODY-TEXT') },
      ),
    )
    expect(r.warnings).toEqual([])
    expect(document.querySelector('h4 > button#c1-trigger')).not.toBeNull()
    r.unmount()
  })
})
