import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { h } from 'vue'
import { hydrate } from '@mcl/test-utils/ssr'
import MclContainerB from './MclContainerB.vue'

const base = {
  imageSource: '/img.jpg',
  imageAlt: 'A gardener',
  title: 'Garden',
}

describe('MclContainerB accessibility (#138)', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('exposes a described image as role img with its label', () => {
    const image = mount(MclContainerB, { props: base }).find('.bg-image')
    expect(image.attributes('role')).toBe('img')
    expect(image.attributes('aria-label')).toBe('A gardener')
    expect(image.attributes('aria-hidden')).toBeUndefined()
    for (const c of ['bg-image', 'bg-cover', 'bg-fixed']) {
      expect(image.classes()).toContain(c)
    }
  })

  it('trims the description', () => {
    const image = mount(MclContainerB, {
      props: { ...base, imageAlt: '  A gardener  ' },
    }).find('.bg-image')
    expect(image.attributes('aria-label')).toBe('A gardener')
  })

  it('hides a decorative image', () => {
    for (const imageAlt of ['', '   ']) {
      const image = mount(MclContainerB, {
        props: { ...base, imageAlt },
      }).find('.bg-image')
      expect(image.attributes('role')).toBeUndefined()
      expect(image.attributes('aria-label')).toBeUndefined()
      expect(image.attributes('aria-hidden')).toBe('true')
    }
  })

  it('hydrates with no warnings for a decorative image', async () => {
    const r = await hydrate(() => h(MclContainerB, { ...base, imageAlt: '' }))
    expect(r.warnings).toEqual([])
    r.unmount()
  })
})
