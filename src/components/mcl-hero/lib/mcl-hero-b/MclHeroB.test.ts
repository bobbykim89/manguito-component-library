import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import MclHeroB from './MclHeroB.vue'

const base = { title: 'Hero', imageSource: '/hero.jpg' }
const ALT = 'A lovebird on a branch'

describe('MclHeroB accessibility (#134)', () => {
  it('renders a hidden image description first in the section when imageAlt is set', () => {
    const w = mount(MclHeroB, { props: { ...base, imageAlt: ALT } })
    const first = w.find('section').element.firstElementChild!
    expect(first.getAttribute('role')).toBe('img')
    expect(first.getAttribute('aria-label')).toBe(ALT)
    expect(first.classList.contains('sr-only')).toBe(true)
    expect(first.childNodes).toHaveLength(0)
    expect(w.find('h1').text()).toBe('Hero')
  })

  it('renders no image description when imageAlt is unset, empty or whitespace', () => {
    for (const imageAlt of [undefined, '', '  ']) {
      const w = mount(MclHeroB, { props: { ...base, imageAlt } })
      expect(w.find('[role="img"]').exists()).toBe(false)
    }
  })

  it('shows the slot at every width', () => {
    const w = mount(MclHeroB, {
      props: base,
      slots: { default: '<a href="/go">Go</a>' },
    })
    const wrapper = w.find('a[href="/go"]').element.parentElement!
    expect(wrapper.classList.contains('hidden')).toBe(false)
    for (const c of ['w-full', 'md:w-3/4', 'md:mt-sm']) {
      expect(wrapper.classList.contains(c)).toBe(true)
    }
  })

  it('renders no slot wrapper without slot content', () => {
    const w = mount(MclHeroB, { props: base })
    const block = w.find('.container > div').element
    expect(block.children).toHaveLength(1)
    expect(block.firstElementChild!.tagName).toBe('H1')
  })
})
