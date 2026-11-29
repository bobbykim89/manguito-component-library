import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import MclHeroA from './MclHeroA.vue'

const base = { title: 'Hero', imageSource: '/hero.jpg' }
const ALT = 'A lovebird on a branch'

describe('MclHeroA accessibility (#134)', () => {
  it('renders a hidden image description first in the section when imageAlt is set', () => {
    const w = mount(MclHeroA, { props: { ...base, imageAlt: ALT } })
    const first = w.find('section').element.firstElementChild!
    expect(first.getAttribute('role')).toBe('img')
    expect(first.getAttribute('aria-label')).toBe(ALT)
    expect(first.classList.contains('sr-only')).toBe(true)
    expect(first.childNodes).toHaveLength(0)
    expect(w.find('h1').text()).toBe('Hero')
  })

  it('renders no image description when imageAlt is unset, empty or whitespace', () => {
    for (const imageAlt of [undefined, '', '  ']) {
      const w = mount(MclHeroA, { props: { ...base, imageAlt } })
      expect(w.find('[role="img"]').exists()).toBe(false)
    }
  })

  it('renders the subtitle as a <p> by default, with the old h3 classes', () => {
    const sub = { ...base, showSubTitle: true, subTitle: 'Sub' }
    const w = mount(MclHeroA, { props: sub })
    expect(w.find('h3').exists()).toBe(false)
    const p = w.find('p')
    expect(p.exists()).toBe(true)
    expect(p.text()).toBe('Sub')
    const old = mount(MclHeroA, { props: { ...sub, subTitleLevel: 'h3' } })
    expect(p.classes()).toEqual(old.find('h3').classes())
  })

  it('renders the subtitle as a heading when subTitleLevel is set', () => {
    const w = mount(MclHeroA, {
      props: {
        ...base,
        showSubTitle: true,
        subTitle: 'Sub',
        subTitleLevel: 'h2',
      },
    })
    expect(w.find('h1').text()).toBe('Hero')
    expect(w.find('h2').text()).toBe('Sub')
  })
})
