// @vitest-environment node
import { renderOnServer } from '@mcl/test-utils/ssr'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import MclFooterA from './MclFooterA.vue'

const render =
  (props: Record<string, unknown> = {}) =>
  () =>
    h(MclFooterA, {
      title: 'Site',
      logo: '/logo.svg',
      logoLink: '/',
      socialIconColor: 'light-1',
      menuItems: [{ title: 'Blog', url: '/b', target: '_blank' }],
      ...props,
    })

describe('MclFooterA (server) accessibility (#136)', () => {
  it('server html names the logo link by the title', async () => {
    const { html } = await renderOnServer(render())
    const titleId = /<h2[^>]*id="([^"]+)"/.exec(html)![1]
    expect(html).toMatch(new RegExp(`<h2[^>]*>\\s*<span[^>]*>Site</span>`))
    expect(html).toMatch(
      new RegExp(`<a[^>]*href="/"[^>]*aria-labelledby="${titleId}"`),
    )
    expect(html).toMatch(/<img[^>]*alt=""/)
  })

  it('server html renders the title at titleLevel', async () => {
    const { html } = await renderOnServer(render({ titleLevel: 'h4' }))
    expect(html).toMatch(/<h4[^>]*id="[^"]+"/)
    expect(html).not.toContain('<h2')
  })

  it('server html says a _blank menu link opens a new tab', async () => {
    const { html } = await renderOnServer(render())
    const link = /<a[^>]*href="\/b"[^>]*>[\s\S]*?<\/a>/.exec(html)![0]
    expect(link).toContain('Blog')
    expect(link).toContain('(opens in a new tab)')
  })
})

const XSS = 'Hi<img src=x onerror="alert(1)"><script>alert(2)</script>'
const SAFE = 'A<br><em>b</em>'

describe('MclFooterA (server) sanitizing', () => {
  const cases: [string, (v: string) => Record<string, unknown>][] = [
    ['title', (v) => ({ title: v })],
    ['menu item titles', (v) => ({ menuItems: [{ title: v, url: '/' }] })],
    [
      'secondary menu item titles',
      (v) => ({ secondaryMenuItems: [{ title: v, url: '/s' }] }),
    ],
  ]
  for (const [name, make] of cases) {
    it(`server html sanitizes ${name}`, async () => {
      const { html } = await renderOnServer(render(make(XSS)))
      expect(html).not.toContain('onerror')
      expect(html).not.toContain('<script')
      expect(html).not.toContain('<img src="x"')
      expect(html).toContain('Hi')
      const safe = await renderOnServer(render(make(SAFE)))
      expect(safe.html).toContain('A<br><em>b</em>')
    })
  }
})
