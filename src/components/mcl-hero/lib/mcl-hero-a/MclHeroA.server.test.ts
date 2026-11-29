// @vitest-environment node
import { renderOnServer } from '@mcl/test-utils/ssr'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import MclHeroA from './MclHeroA.vue'

const render =
  (props: Record<string, unknown> = {}) =>
  () =>
    h(MclHeroA, { title: 'Hero', imageSource: '/hero.jpg', ...props })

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
