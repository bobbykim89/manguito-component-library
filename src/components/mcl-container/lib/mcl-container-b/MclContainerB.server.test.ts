// @vitest-environment node
import { renderOnServer } from '@mcl/test-utils/ssr'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import MclContainerB from './MclContainerB.vue'

const imageTag = async (imageAlt: string) => {
  const { html } = await renderOnServer(() =>
    h(MclContainerB, { imageSource: '/img.jpg', imageAlt, title: 'Garden' }),
  )
  return /<div[^>]*class="bg-image[^"]*"[^>]*>/.exec(html)![0]
}

describe('MclContainerB (server) accessibility (#138)', () => {
  it('server html hides a decorative image', async () => {
    const tag = await imageTag('')
    expect(tag).toContain('aria-hidden="true"')
    expect(tag).not.toContain('role=')
    expect(tag).not.toContain('aria-label=')
  })

  it('server html labels a described image', async () => {
    const tag = await imageTag('A gardener')
    expect(tag).toContain('role="img"')
    expect(tag).toContain('aria-label="A gardener"')
  })
})
