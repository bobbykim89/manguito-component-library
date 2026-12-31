import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick, ref } from 'vue'
import { hydrate } from '@mcl/test-utils/ssr'
import Sidebar from './Sidebar.vue'
import DropdownContainer from '../dropdown/DropdownContainer.vue'
import DropdownContent from '../dropdown/DropdownContent.vue'

const slots = { body: () => 'Body text' }
const settle = () => new Promise((r) => setTimeout(r, 50))
const overflow = () => document.documentElement.style.overflow

describe('Sidebar (client)', () => {
  afterEach(() => {
    document.documentElement.style.overflow = ''
  })

  it('hydrates closed with no warnings', async () => {
    const r = await hydrate(() => h(Sidebar, null, slots))
    expect(r.warnings).toEqual([])
    r.unmount()
  })

  it('hydrates open with no warnings', async () => {
    const r = await hydrate(() => h(Sidebar, { visible: true }, slots))
    expect(r.warnings).toEqual([])
    r.unmount()
  })

  it('locks scroll after mount when open, unlocks on close', async () => {
    const visible = ref(true)
    const r = await hydrate(() => h(Sidebar, { visible: visible.value }, slots))
    await settle()
    expect(overflow()).toBe('hidden')
    visible.value = false
    await settle()
    expect(overflow()).toBe('')
    r.unmount()
  })

  it('releases the scroll lock when unmounted while open', async () => {
    const r = await hydrate(() => h(Sidebar, { visible: true }, slots))
    await settle()
    expect(overflow()).toBe('hidden')
    r.unmount()
    expect(overflow()).toBe('')
  })

  it('a dialog server-rendered open can be closed after hydration', async () => {
    const sidebar = ref<InstanceType<typeof Sidebar> | null>(null)
    const r = await hydrate(() =>
      h(Sidebar, { visible: true, ref: sidebar }, slots),
    )
    await settle()
    expect(document.querySelector('[role="dialog"]')).not.toBeNull()
    sidebar.value!.close()
    await vi.waitFor(() =>
      expect(document.querySelector('[role="dialog"]')).toBeNull(),
    )
    r.unmount()
  })

  it('open/toggle show the dialog and emit open', async () => {
    const w = mount(Sidebar, { slots, attachTo: document.body })
    expect(w.find('[role="dialog"]').exists()).toBe(false)
    ;(w.vm as any).open()
    await nextTick()
    expect(w.find('[role="dialog"]').exists()).toBe(true)
    expect(w.emitted('open')![0]).toEqual([true])
    w.unmount()

    const w2 = mount(Sidebar, { slots, attachTo: document.body })
    ;(w2.vm as any).toggle()
    await nextTick()
    expect(w2.find('[role="dialog"]').exists()).toBe(true)
    expect(w2.emitted('open')![0]).toEqual([true])
    w2.unmount()
  })

  it('aria-labelledby equals the title heading id when title is set', () => {
    const w = mount(Sidebar, {
      props: { visible: true, title: 'Hello' },
      slots,
      attachTo: document.body,
    })
    const id = w.find('h2').attributes('id')
    expect(id).toBeTruthy()
    expect(w.find('[role="dialog"]').attributes('aria-labelledby')).toBe(id)
    w.unmount()
  })
})

// #104: a re-render re-added v-click-outside's document listener behind the
// focus trap's, and the trap then swallowed every backdrop click.
describe('Sidebar backdrop click with an active focus trap', () => {
  beforeEach(() => {
    // jsdom has no layout, so tabbable treats every node as hidden and
    // focus-trap refuses to activate. Report a box so the trap really runs.
    vi.spyOn(Element.prototype, 'getClientRects').mockReturnValue([
      {},
    ] as unknown as DOMRectList)
  })
  afterEach(() => {
    vi.restoreAllMocks()
    document.documentElement.style.overflow = ''
  })

  const openWithTrap = async (props: Record<string, unknown> = {}) => {
    const w = mount(Sidebar, {
      props: { title: 'Hello', ...props },
      slots,
      attachTo: document.body,
      global: { stubs: { transition: false } },
    })
    ;(w.vm as any).open()
    // The trap activates after the enter transition; wait for it to take focus
    // instead of a fixed delay, which is too short under a loaded test run.
    await vi.waitFor(
      () => {
        const dialog = document.querySelector('[role="dialog"]')
        if (!dialog?.contains(document.activeElement)) {
          throw new Error('focus trap not active yet')
        }
      },
      { timeout: 2000 },
    )
    return w
  }
  const clickBackdrop = (w: Awaited<ReturnType<typeof openWithTrap>>) =>
    w
      .find('section[aria-hidden="true"]')
      .element.dispatchEvent(
        new MouseEvent('click', { bubbles: true, cancelable: true }),
      )

  it('closes on backdrop click', async () => {
    const w = await openWithTrap()
    clickBackdrop(w)
    await settle()
    expect(w.emitted('close')).toEqual([[false]])
    w.unmount()
  })

  it('still closes on backdrop click after a prop change re-renders it', async () => {
    const w = await openWithTrap()
    await w.setProps({ color: 'dark-1' })
    await settle()
    clickBackdrop(w)
    await settle()
    expect(w.emitted('close')).toEqual([[false]])
    w.unmount()
  })

  it('lets a click on an element outside the dialog reach that element', async () => {
    const outside = document.createElement('button')
    const onOutsideClick = vi.fn()
    outside.addEventListener('click', onOutsideClick)
    document.body.appendChild(outside)
    const w = await openWithTrap({ showBackdrop: false })
    outside.click()
    await settle()
    expect(onOutsideClick).toHaveBeenCalledTimes(1)
    w.unmount()
    outside.remove()
  })

  // #110: Escape used to release the focus trap and leave the dialog open.
  it('Escape closes the dialog and returns focus to the opener', async () => {
    const opener = document.createElement('button')
    document.body.appendChild(opener)
    opener.focus()
    const w = await openWithTrap()
    expect(
      w.find('[role="dialog"]').element.contains(document.activeElement),
    ).toBe(true)
    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Escape',
        bubbles: true,
        cancelable: true,
      }),
    )
    await settle()
    expect(w.emitted('close')).toEqual([[false]])
    expect(document.activeElement).toBe(opener)
    w.unmount()
    opener.remove()
  })
})

// #110: a dialog must have an accessible name whichever header it uses.
describe('Sidebar accessible name', () => {
  const dialogOf = (props: Record<string, unknown>, header?: (p: any) => any) =>
    mount(Sidebar, {
      props: { visible: true, ...props },
      slots: header ? { ...slots, header } : slots,
      attachTo: document.body,
    })

  it('a custom header names the dialog through the titleId slot prop', () => {
    const w = dialogOf({}, ({ titleId }) => h('h2', { id: titleId }, 'Custom'))
    const id = w.find('h2').attributes('id')
    expect(id).toBeTruthy()
    expect(w.find('[role="dialog"]').attributes('aria-labelledby')).toBe(id)
    expect(w.find('[role="dialog"]').attributes('aria-label')).toBeUndefined()
    w.unmount()
  })

  it('ariaLabel names a dialog that has no title', () => {
    const w = dialogOf({ ariaLabel: 'Settings' })
    const dialog = w.find('[role="dialog"]')
    expect(dialog.attributes('aria-label')).toBe('Settings')
    expect(dialog.attributes('aria-labelledby')).toBeUndefined()
    w.unmount()
  })

  it('ariaLabel names a dialog whose custom header does not use titleId', () => {
    const w = dialogOf({ ariaLabel: 'Settings' }, () => h('div', 'Custom'))
    const dialog = w.find('[role="dialog"]')
    expect(dialog.attributes('aria-label')).toBe('Settings')
    expect(dialog.attributes('aria-labelledby')).toBeUndefined()
    w.unmount()
  })

  it('ariaLabel names a dialog without a header', () => {
    const w = dialogOf({
      ariaLabel: 'Settings',
      showHeader: false,
      title: 'Ignored',
    })
    const dialog = w.find('[role="dialog"]')
    expect(dialog.attributes('aria-label')).toBe('Settings')
    expect(dialog.attributes('aria-labelledby')).toBeUndefined()
    w.unmount()
  })

  it('a visible title names the dialog even when ariaLabel is set', () => {
    const w = dialogOf({ title: 'Hello', ariaLabel: 'Settings' })
    const id = w.find('h2').attributes('id')
    expect(w.find('[role="dialog"]').attributes('aria-labelledby')).toBe(id)
    w.unmount()
  })
})

// #128: a component inside the dialog that acts on Escape marks it handled
// (preventDefault); the dialog then leaves it alone.
describe('Sidebar Escape order (#128)', () => {
  beforeEach(() => {
    vi.spyOn(Element.prototype, 'getClientRects').mockReturnValue([
      {},
    ] as unknown as DOMRectList)
  })
  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
    document.documentElement.style.overflow = ''
  })

  const escape = (el: Element) =>
    el.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Escape',
        bubbles: true,
        cancelable: true,
      }),
    )

  const openWith = async (body: () => unknown) => {
    const w = mount(Sidebar, {
      props: { title: 'Hello' },
      slots: { body },
      attachTo: document.body,
      global: { stubs: { transition: false } },
    })
    ;(w.vm as any).open()
    await vi.waitFor(
      () => {
        const dialog = document.querySelector('[role="dialog"]')
        if (!dialog?.contains(document.activeElement)) {
          throw new Error('focus trap not active yet')
        }
      },
      { timeout: 2000 },
    )
    return w
  }

  it('a bare Escape closes the dialog', async () => {
    const w = await openWith(() => h('button', 'inside'))
    escape(document.activeElement!)
    await settle()
    expect(w.emitted('close')).toEqual([[false]])
    w.unmount()
  })

  it('Escape inside an open dropdown closes the dropdown first', async () => {
    const w = await openWith(() =>
      h(DropdownContainer, null, {
        toggler: (p: any) =>
          h('button', { id: 'dd-trigger', ...p.attrs, onClick: p.toggle }, 'T'),
        default: () =>
          h(DropdownContent, null, {
            default: () => h('button', { id: 'dd-item' }, 'ITEM'),
          }),
      }),
    )
    document.querySelector<HTMLElement>('#dd-trigger')!.click()
    await nextTick()
    document.querySelector<HTMLElement>('#dd-item')!.focus()
    escape(document.activeElement!)
    await vi.waitFor(() =>
      expect(document.querySelector('#dd-item')).toBeNull(),
    )
    expect(document.activeElement?.id).toBe('dd-trigger')
    expect(w.emitted('close')).toBeUndefined()
    escape(document.activeElement!)
    await settle()
    expect(w.emitted('close')).toEqual([[false]])
    w.unmount()
  })

  it('an Escape already handled by a child is ignored', async () => {
    const w = await openWith(() =>
      h('button', {
        id: 'eats-escape',
        onKeydown: (e: KeyboardEvent) => e.preventDefault(),
      }),
    )
    document.querySelector<HTMLElement>('#eats-escape')!.focus()
    escape(document.activeElement!)
    await settle()
    expect(w.emitted('close')).toBeUndefined()
    w.unmount()
  })
})

describe('Sidebar title level and naming fallback (#128)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
    document.documentElement.style.overflow = ''
  })
  const dialogOf = (props: Record<string, unknown>, header?: (p: any) => any) =>
    mount(Sidebar, {
      props: { visible: true, ...props },
      slots: header ? { ...slots, header } : slots,
      attachTo: document.body,
    })

  it('default title renders at titleLevel, h2 by default', () => {
    const a = dialogOf({ title: 'T' })
    const h2 = a.find('h2')
    expect(h2.exists()).toBe(true)
    expect(a.find('[role="dialog"]').attributes('aria-labelledby')).toBe(
      h2.attributes('id'),
    )
    const cls = h2.attributes('class')
    a.unmount()
    const b = dialogOf({ title: 'T', titleLevel: 'h4' })
    expect(b.find('h4').exists()).toBe(true)
    expect(b.find('h4').attributes('class')).toBe(cls)
    b.unmount()
  })

  it('custom header without a titleId heading falls back to ariaLabel', async () => {
    const w = dialogOf({ ariaLabel: 'Settings' }, () => h('p', 'Hi'))
    await nextTick()
    const dialog = w.find('[role="dialog"]')
    expect(dialog.attributes('aria-label')).toBe('Settings')
    expect(dialog.attributes('aria-labelledby')).toBeUndefined()
    w.unmount()
  })

  it('custom header that renders the titleId heading keeps aria-labelledby', async () => {
    const w = dialogOf({}, ({ titleId }) => h('h2', { id: titleId }, 'Mine'))
    await nextTick()
    expect(w.find('[role="dialog"]').attributes('aria-labelledby')).toBe(
      w.find('h2').attributes('id'),
    )
    w.unmount()
  })

  it('drops a dangling aria-labelledby and warns when the dialog has no name', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const w = dialogOf({}, () => h('p', 'Hi'))
    await nextTick()
    await nextTick()
    expect(
      w.find('[role="dialog"]').attributes('aria-labelledby'),
    ).toBeUndefined()
    const calls = warn.mock.calls.map((c) => String(c[0]))
    expect(
      calls.filter((m) => m.includes('Sidebar') && m.includes('ariaLabel')),
    ).toHaveLength(1)
    w.unmount()
  })

  it('warns for a dialog with no title and no ariaLabel', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const w = dialogOf({})
    await nextTick()
    await nextTick()
    expect(warn.mock.calls.some((c) => String(c[0]).includes('Sidebar'))).toBe(
      true,
    )
    w.unmount()
  })

  it('does not warn for a named dialog', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const w = dialogOf({ title: 'T' })
    await nextTick()
    await nextTick()
    expect(warn).not.toHaveBeenCalled()
    w.unmount()
  })
})
