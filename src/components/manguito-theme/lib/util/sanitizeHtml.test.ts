import DOMPurify from 'isomorphic-dompurify'
import { afterEach, describe, expect, it } from 'vitest'
import { runSanitizeCases } from './sanitizeHtml.cases'
import { sanitizeHtml } from './sanitizeHtml'

runSanitizeCases()

describe('isolation from the shared DOMPurify instance (browser)', () => {
  afterEach(() => {
    DOMPurify.clearConfig()
  })

  it('ignores a consumer setConfig on the shared instance', () => {
    DOMPurify.setConfig({ ADD_TAGS: ['iframe'] })
    expect(
      sanitizeHtml('<div>a</div><iframe src="https://e.x"></iframe>', 'inline'),
    ).toBe('a')
  })

  it('does not change the shared instance config', () => {
    sanitizeHtml('<b>x</b>', 'inline')
    expect(DOMPurify.isValidAttribute('a', 'href', 'https://x.y')).toBe(true)
  })
})
