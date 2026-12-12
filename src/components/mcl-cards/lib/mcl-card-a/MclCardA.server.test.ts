// @vitest-environment node
import { renderOnServer } from '@mcl/test-utils/ssr'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import MclCardA from './MclCardA.vue'

const XSS = 'Hi<img src=x onerror="alert(1)"><script>alert(2)</script>'
const SAFE = 'A<br><em>b</em>'

const render =
  (props: Record<string, unknown> = {}) =>
  () =>
    h(MclCardA, { title: 'Mango', imageSource: '/x.jpg', ...props })

describe('MclCardA (server) title sanitizing', () => {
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
