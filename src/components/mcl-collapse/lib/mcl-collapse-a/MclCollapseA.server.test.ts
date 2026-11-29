// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { renderOnServer } from '@mcl/test-utils/ssr'
import MclCollapseA from './MclCollapseA.vue'

const render = () =>
  h(
    MclCollapseA,
    { collapseId: 'c1', title: 'TITLE-TEXT' },
    { content: () => h('span', 'BODY-TEXT') },
  )

describe('MclCollapseA (server)', () => {
  it('renders on the server', async () => {
    const { html } = await renderOnServer(render)
    expect(html).toContain('TITLE-TEXT')
  })

  it('a closed panel content is in server html', async () => {
    const { html } = await renderOnServer(render)
    expect(html).toContain('BODY-TEXT')
  })
})

describe('MclCollapseA (server) accessibility (#137)', () => {
  it('server html wraps the trigger button in the heading', async () => {
    const { html } = await renderOnServer(render)
    expect(html).toMatch(/<h3[^>]*>\s*<button[^>]*id="c1-trigger"/)
    expect(html).not.toMatch(/<button[^>]*>[\s\S]*<h3/)
  })
})
