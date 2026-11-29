import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import MclHeroC from './MclHeroC.vue'

const base = { title: 'Hero', imageSource: '/hero.jpg' }
const ALT = 'A lovebird on a branch'

describe('MclHeroC accessibility (#134)', () => {
  it('renders a hidden image description first in the section when imageAlt is set', () => {
    const w = mount(MclHeroC, { props: { ...base, imageAlt: ALT } })
    const first = w.find('section').element.firstElementChild!
    expect(first.getAttribute('role')).toBe('img')
    expect(first.getAttribute('aria-label')).toBe(ALT)
    expect(first.classList.contains('sr-only')).toBe(true)
    expect(first.childNodes).toHaveLength(0)
    expect(w.find('h1').text()).toBe('Hero')
  })

  it('renders no image description when imageAlt is unset, empty or whitespace', () => {
    for (const imageAlt of [undefined, '', '  ']) {
      const w = mount(MclHeroC, { props: { ...base, imageAlt } })
      expect(w.find('[role="img"]').exists()).toBe(false)
    }
  })
})
