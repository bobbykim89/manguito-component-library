// @vitest-environment node
import { renderOnServer } from '@mcl/test-utils/ssr'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import MclHeroC from './MclHeroC.vue'

const render =
  (props: Record<string, unknown> = {}) =>
  () =>
    h(MclHeroC, { title: 'A <em>B</em>', imageSource: '/hero.jpg', ...props })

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
