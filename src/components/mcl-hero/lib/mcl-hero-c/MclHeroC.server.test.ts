// @vitest-environment node
import { renderOnServer } from '@mcl/test-utils/ssr'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import MclHeroC from './MclHeroC.vue'

const render =
  (props: Record<string, unknown> = {}) =>
  () =>
    h(MclHeroC, { title: 'A <em>B</em>', imageSource: '/hero.jpg', ...props })

const XSS = 'Hi<img src=x onerror="alert(1)"><script>alert(2)</script>'
const SAFE = 'A<br><em>b</em>'

describe('MclHeroC (server) accessibility (#134)', () => {
  it('server html carries the title', async () => {
    const { html } = await renderOnServer(render())
    expect(html).toMatch(
      /<h1[^>]*>\s*<span[^>]*>A <em>B<\/em><\/span>\s*<\/h1>/,
    )
  })

  it('server html renders the title at titleLevel', async () => {
    const { html } = await renderOnServer(render({ titleLevel: 'h2' }))
    expect(html).toMatch(/<h2[^>]*>\s*<span[^>]*>A <em>B<\/em><\/span>/)
  })
})

describe('MclHeroC (server) title sanitizing', () => {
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

describe('MclHeroC (server) labelText sanitizing', () => {
  it('server html removes scripts and handlers, keeps allowed markup', async () => {
    const { html } = await renderOnServer(
      render({ showLabel: true, labelText: XSS }),
    )
    expect(html).not.toContain('onerror')
    expect(html).not.toContain('<script')
    expect(html).not.toContain('<img src="x"')
    expect(html).toContain('Hi')
    const safe = await renderOnServer(
      render({ showLabel: true, labelText: SAFE }),
    )
    expect(safe.html).toContain('A<br><em>b</em>')
  })
})
