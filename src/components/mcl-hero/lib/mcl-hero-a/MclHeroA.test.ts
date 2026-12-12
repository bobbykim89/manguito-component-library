import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { h } from 'vue'
import { hydrate } from '@mcl/test-utils/ssr'
import MclHeroA from './MclHeroA.vue'

const base = { title: 'Hero', imageSource: '/hero.jpg' }
const XSS = 'Hi<img src=x onerror="alert(1)"><script>alert(2)</script>'
const SAFE = 'A<br><em>b</em>'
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

describe('MclHeroA HTML sanitizing', () => {
  it('removes scripts and handlers from title, keeps allowed markup', () => {
    const extra = {}
    const dirty = mount(MclHeroA, {
      props: { ...base, ...extra, title: XSS },
    }).html()
    expect(dirty).not.toContain('onerror')
    expect(dirty).not.toContain('<script')
    expect(dirty).not.toContain('<img src="x"')
    expect(dirty).toContain('Hi')
    const safe = mount(MclHeroA, {
      props: { ...base, ...extra, title: SAFE },
    }).html()
    expect(safe).toContain('A<br><em>b</em>')
  })

  it('removes scripts and handlers from subTitle, keeps allowed markup', () => {
    const extra = { showSubTitle: true }
    const dirty = mount(MclHeroA, {
      props: { ...base, ...extra, subTitle: XSS },
    }).html()
    expect(dirty).not.toContain('onerror')
    expect(dirty).not.toContain('<script')
    expect(dirty).not.toContain('<img src="x"')
    expect(dirty).toContain('Hi')
    const safe = mount(MclHeroA, {
      props: { ...base, ...extra, subTitle: SAFE },
    }).html()
    expect(safe).toContain('A<br><em>b</em>')
  })

  it('re-sanitizes when title changes', async () => {
    const w = mount(MclHeroA, { props: { ...base, title: 'Old' } })
    await w.setProps({ title: XSS })
    expect(w.html()).not.toContain('onerror')
    expect(w.html()).toContain('Hi')
  })

  it('renders an empty subtitle when subTitle is unset', () => {
    const w = mount(MclHeroA, { props: { ...base, showSubTitle: true } })
    const sub = w.find('p span')
    expect(sub.text()).toBe('')
    expect(w.html()).not.toContain('undefined')
    expect(w.html()).not.toContain('null')
  })

  it('hydrates with no warnings', async () => {
    const r = await hydrate(() => h(MclHeroA, { ...base, title: SAFE }))
    expect(r.warnings).toEqual([])
    r.unmount()
  })
})
