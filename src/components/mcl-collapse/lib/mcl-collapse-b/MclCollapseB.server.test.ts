// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { renderOnServer } from '@mcl/test-utils/ssr'
import MclCollapseB from './MclCollapseB.vue'

const render = () =>
  h(
    MclCollapseB,
    { collapseId: 'c1', title: 'TITLE-TEXT' },
    { default: () => h('span', 'BODY-TEXT') },
  )

describe('MclCollapseB (server)', () => {
  it('renders on the server', async () => {
    const { html } = await renderOnServer(render)
    expect(html).toContain('TITLE-TEXT')
  })

  it('a closed panel content is in server html', async () => {
    const { html } = await renderOnServer(render)
    expect(html).toContain('BODY-TEXT')
  })
})

describe('MclCollapseB (server) accessibility (#137)', () => {
  it('server html wraps the trigger button when titleLevel is set', async () => {
    const { html } = await renderOnServer(() =>
      h(
        MclCollapseB,
        { collapseId: 'c1', title: 'TITLE-TEXT', titleLevel: 'h2' },
        { default: () => h('span', 'BODY-TEXT') },
      ),
    )
    expect(html).toMatch(/<h2[^>]*>\s*<button[^>]*id="c1-trigger"/)
  })
})

describe('MclCollapseB (server) unchanged without titleLevel (#137)', () => {
  it('server html has the trigger button directly inside the root', async () => {
    const { html } = await renderOnServer(render)
    expect(html).toMatch(/^<div[^>]*>\s*<button[^>]*id="c1-trigger"/)
  })
})
