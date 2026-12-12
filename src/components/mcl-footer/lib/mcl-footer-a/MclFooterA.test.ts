import { describe, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { h } from 'vue'
import { hydrate } from '@mcl/test-utils/ssr'
import MclFooterA from './MclFooterA.vue'

const props = {
  title: 'Footer',
  logo: '/logo.svg',
  logoLink: '/',
  socialIconColor: 'light-1' as const,
  menuItems: [{ title: 'Home', url: '/' }],
}
const menuLink = (wrapper: ReturnType<typeof mount>) =>
  wrapper.findAll('a.nav__text').find((a) => a.text() === 'Home')!

describe('MclFooterA', () => {
  describe('props', () => {
    it('makes menu items bold when menuTextBold is true', () => {
      const wrapper = mount(MclFooterA, {
        props: { ...props, menuTextBold: true },
      })
      expect(menuLink(wrapper).classes()).toContain('font-bold')
    })

    it('leaves menu items regular weight by default', () => {
      const wrapper = mount(MclFooterA, { props })
      expect(menuLink(wrapper).classes()).not.toContain('font-bold')
    })
  })
})

// #110 items 7 and 8: an unnamed footer nav, and social links announced as buttons.
describe('MclFooterA accessibility', () => {
  it('labels its nav "Footer" by default, and with navLabel when set', () => {
    expect(
      mount(MclFooterA, { props }).find('nav').attributes('aria-label'),
    ).toBe('Footer')
    expect(
      mount(MclFooterA, { props: { ...props, navLabel: 'Site links' } })
        .find('nav')
        .attributes('aria-label'),
    ).toBe('Site links')
  })

  it('renders social links as plain links that open safely in a new tab', () => {
    const wrapper = mount(MclFooterA, {
      props: {
        ...props,
        socialLinks: { github: 'https://github.com/example' },
      },
    })
    const link = wrapper.find('a[href="https://github.com/example"]')
    expect(link.exists()).toBe(true)
    expect(link.attributes('role')).toBeUndefined()
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toBe('noopener noreferrer')
    expect(link.attributes('aria-label')).toBe('GitHub (opens in new tab)')
  })
})

describe('MclFooterA accessibility (#136)', () => {
  const NEW_TAB = '(opens in a new tab)'
  const logoLink = (w: VueWrapper) => w.find('a[href="/"]:not(.nav__text)')
  const titleIdOf = (w: VueWrapper, tag = 'h2') => w.find(tag).attributes('id')!

  it('names the logo link by the title when logoAlt is unset', () => {
    const w = mount(MclFooterA, { props })
    const titleId = titleIdOf(w)
    expect(titleId).toBeTruthy()
    expect(logoLink(w).attributes('aria-labelledby')).toBe(titleId)
    expect(w.find('img').attributes('alt')).toBe('')
  })

  it('treats logoAlt "" like unset', () => {
    const w = mount(MclFooterA, { props: { ...props, logoAlt: '' } })
    expect(titleIdOf(w)).toBeTruthy()
    expect(logoLink(w).attributes('aria-labelledby')).toBe(titleIdOf(w))
    expect(w.find('img').attributes('alt')).toBe('')
  })

  it('treats a whitespace-only logoAlt like unset', () => {
    const w = mount(MclFooterA, { props: { ...props, logoAlt: '  ' } })
    expect(titleIdOf(w)).toBeTruthy()
    expect(logoLink(w).attributes('aria-labelledby')).toBe(titleIdOf(w))
    expect(w.find('img').attributes('alt')).toBe('')
  })

  it('names the logo link by logoAlt when set', () => {
    const w = mount(MclFooterA, { props: { ...props, logoAlt: 'MCL logo' } })
    expect(w.find('img').attributes('alt')).toBe('MCL logo')
    expect(logoLink(w).attributes('aria-labelledby')).toBeUndefined()
  })

  it('gives two footers on one page different title ids', () => {
    // useId() is unique per app, so both footers must share one app.
    const w = mount({
      render: () => [h(MclFooterA, props), h(MclFooterA, props)],
    })
    const ids = w.findAll('h2').map((t) => t.attributes('id'))
    expect(ids).toHaveLength(2)
    expect(ids[0]).toBeTruthy()
    expect(ids[0]).not.toBe(ids[1])
    const labelledBy = w
      .findAll('a[href="/"]:not(.nav__text)')
      .map((a) => a.attributes('aria-labelledby'))
    expect(labelledBy).toEqual(ids)
  })

  it('renders the title at titleLevel', () => {
    const w = mount(MclFooterA, { props: { ...props, titleLevel: 'h3' } })
    expect(w.find('h2').exists()).toBe(false)
    const h3 = w.find('h3')
    expect(h3.attributes('id')).toBeTruthy()
    expect(h3.find('span').text()).toBe('Footer')
    expect(logoLink(w).attributes('aria-labelledby')).toBe(h3.attributes('id'))
  })

  it('says a _blank menu link opens a new tab', () => {
    const items = [
      { title: 'Blog', url: '/b', target: '_blank' as const },
      { title: 'Home', url: '/' },
    ]
    const w = mount(MclFooterA, {
      props: { ...props, menuItems: items, secondaryMenuItems: items },
    })
    const links = w.findAll('a.nav__text')
    expect(links).toHaveLength(4)
    for (const link of links) {
      const blank = link.attributes('target') === '_blank'
      expect(link.find('.sr-only').exists()).toBe(blank)
      if (blank) {
        expect(link.find('.sr-only').text()).toBe(NEW_TAB)
        expect(link.text()).toContain('Blog')
      }
    }
  })

  it("keeps the highlight bar as the menu link's next sibling", () => {
    const w = mount(MclFooterA, { props })
    const link = w.find('a.nav__text').element
    expect(link.nextElementSibling?.classList.contains('nav__decorator')).toBe(
      true,
    )
  })

  it('gives menu links a focus-visible ring whatever showHighlight is', () => {
    for (const showHighlight of [true, false]) {
      const w = mount(MclFooterA, { props: { ...props, showHighlight } })
      const classes = w.find('a.nav__text').classes()
      expect(classes).toContain('focus-visible:mcl-focus-ring')
      expect(classes).not.toContain('outline-none')
    }
  })

  it('says a _blank logo link opens a new tab, without logoAlt', () => {
    const w = mount(MclFooterA, {
      props: { ...props, logoLinkTarget: '_blank' },
    })
    const span = logoLink(w).find('.sr-only')
    expect(span.text()).toBe(NEW_TAB)
    const spanId = span.attributes('id')!
    expect(spanId).toBeTruthy()
    expect(logoLink(w).attributes('aria-labelledby')).toBe(
      `${titleIdOf(w)} ${spanId}`,
    )
  })

  it('says a _blank logo link opens a new tab, with logoAlt', () => {
    const w = mount(MclFooterA, {
      props: { ...props, logoAlt: 'MCL logo', logoLinkTarget: '_blank' },
    })
    expect(logoLink(w).attributes('aria-labelledby')).toBeUndefined()
    expect(logoLink(w).find('.sr-only').text()).toBe(NEW_TAB)
  })
})

const XSS = 'Hi<img src=x onerror="alert(1)"><script>alert(2)</script>'
const SAFE = 'A<br><em>b</em>'

const expectClean = (html: string) => {
  expect(html).not.toContain('onerror')
  expect(html).not.toContain('<script')
  expect(html).not.toContain('<img src="x"')
  expect(html).toContain('Hi')
}

describe('MclFooterA HTML sanitizing', () => {
  it('removes scripts and handlers from title, keeps allowed markup', () => {
    expectClean(mount(MclFooterA, { props: { ...props, title: XSS } }).html())
    expect(
      mount(MclFooterA, { props: { ...props, title: SAFE } }).html(),
    ).toContain('A<br><em>b</em>')
  })

  it('removes scripts and handlers from menu item titles, keeps allowed markup', () => {
    expectClean(
      mount(MclFooterA, {
        props: { ...props, menuItems: [{ title: XSS, url: '/' }] },
      }).html(),
    )
    expect(
      mount(MclFooterA, {
        props: { ...props, menuItems: [{ title: SAFE, url: '/' }] },
      }).html(),
    ).toContain('A<br><em>b</em>')
  })

  it('removes scripts and handlers from secondary menu item titles, keeps allowed markup', () => {
    expectClean(
      mount(MclFooterA, {
        props: { ...props, secondaryMenuItems: [{ title: XSS, url: '/s' }] },
      }).html(),
    )
    expect(
      mount(MclFooterA, {
        props: { ...props, secondaryMenuItems: [{ title: SAFE, url: '/s' }] },
      }).html(),
    ).toContain('A<br><em>b</em>')
  })

  it('keeps the new-tab text on a sanitized _blank item', () => {
    const w = mount(MclFooterA, {
      props: {
        ...props,
        menuItems: [{ title: XSS, url: '/', target: '_blank' }],
        secondaryMenuItems: [{ title: XSS, url: '/s', target: '_blank' }],
      },
    })
    const links = w.findAll('a.nav__text')
    expect(links).toHaveLength(2)
    for (const a of links) {
      expect(a.find('.sr-only').text()).toBe('(opens in a new tab)')
    }
  })

  it('hydrates with no warnings with sanitized markup', async () => {
    const { warnings, unmount } = await hydrate(() =>
      h(MclFooterA, {
        ...props,
        menuItems: [{ title: SAFE, url: '/' }],
      }),
    )
    expect(warnings).toEqual([])
    unmount()
  })
})

describe('MclFooterA missing required props', () => {
  it('renders without throwing when menuItems is undefined', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const rest: Partial<typeof props> = { ...props }
    delete rest.menuItems
    // Vue reports render errors through console.error instead of throwing.
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mount(MclFooterA, { props: rest as never })
    expect(error).not.toHaveBeenCalled()
    expect(wrapper.find('nav').exists()).toBe(true)
    warn.mockRestore()
    error.mockRestore()
  })
})
