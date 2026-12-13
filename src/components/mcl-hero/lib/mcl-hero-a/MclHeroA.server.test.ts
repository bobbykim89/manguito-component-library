// @vitest-environment node
import { renderOnServer } from '@mcl/test-utils/ssr'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import MclHeroA from './MclHeroA.vue'

const render =
  (props: Record<string, unknown> = {}) =>
  () =>
    h(MclHeroA, { title: 'Hero', imageSource: '/hero.jpg', ...props })

const XSS = 'Hi<img src=x onerror="alert(1)"><script>alert(2)</script>'
const SAFE = 'A<br><em>b</em>'

describe('MclHeroA (server) accessibility (#134)', () => {
  it('server html starts the section with the hidden image description', async () => {
    const { html } = await renderOnServer(
      render({ imageAlt: 'A lovebird on a branch' }),
    )
    const first = /<section[^>]*>\s*(<[^>]+>)/.exec(html)![1]
    expect(first).toMatch(/^<span /)
    expect(first).toContain('role="img"')
    expect(first).toContain('aria-label="A lovebird on a branch"')
    expect(first).toContain('sr-only')
  })

  it('server html renders the default subtitle as a paragraph', async () => {
    const { html } = await renderOnServer(
      render({ showSubTitle: true, subTitle: 'Sub' }),
    )
    expect(html).toMatch(/<p[^>]*>\s*<span[^>]*>Sub<\/span>\s*<\/p>/)
  })
})

describe('MclHeroA (server) title sanitizing', () => {
  it('server html removes scripts and handlers, keeps allowed markup', async () => {
    const { html } = await renderOnServer(render({ title: XSS }))
    expect(html).not.toContain('onerror')
    expect(html).not.toContain('<script')
    expect(html).not.toContain('<img src="x"')
    expect(html).toContain('Hi')
    const safe = await renderOnServer(render({ title: SAFE }))
    expect(safe.html).toContain('A<br><em>b</em>')
  })
})

describe('MclHeroA (server) subTitle sanitizing', () => {
  it('server html removes scripts and handlers, keeps allowed markup', async () => {
    const { html } = await renderOnServer(
      render({ showSubTitle: true, subTitle: XSS }),
    )
    expect(html).not.toContain('onerror')
    expect(html).not.toContain('<script')
    expect(html).not.toContain('<img src="x"')
    expect(html).toContain('Hi')
    const safe = await renderOnServer(
      render({ showSubTitle: true, subTitle: SAFE }),
    )
    expect(safe.html).toContain('A<br><em>b</em>')
  })
})
