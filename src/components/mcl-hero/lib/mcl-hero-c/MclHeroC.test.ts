import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import MclHeroC from './MclHeroC.vue'

const base = { title: 'Hero', imageSource: '/hero.jpg' }
const XSS = 'Hi<img src=x onerror="alert(1)"><script>alert(2)</script>'
const SAFE = 'A<br><em>b</em>'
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

describe('MclHeroC HTML sanitizing', () => {
  it('removes scripts and handlers from title, keeps allowed markup', () => {
    const extra = {}
    const dirty = mount(MclHeroC, {
      props: { ...base, ...extra, title: XSS },
    }).html()
    expect(dirty).not.toContain('onerror')
    expect(dirty).not.toContain('<script')
    expect(dirty).not.toContain('<img src="x"')
    expect(dirty).toContain('Hi')
    const safe = mount(MclHeroC, {
      props: { ...base, ...extra, title: SAFE },
    }).html()
    expect(safe).toContain('A<br><em>b</em>')
  })

  it('removes scripts and handlers from labelText, keeps allowed markup', () => {
    const extra = { showLabel: true }
    const dirty = mount(MclHeroC, {
      props: { ...base, ...extra, labelText: XSS },
    }).html()
    expect(dirty).not.toContain('onerror')
    expect(dirty).not.toContain('<script')
    expect(dirty).not.toContain('<img src="x"')
    expect(dirty).toContain('Hi')
    const safe = mount(MclHeroC, {
      props: { ...base, ...extra, labelText: SAFE },
    }).html()
    expect(safe).toContain('A<br><em>b</em>')
  })
})
