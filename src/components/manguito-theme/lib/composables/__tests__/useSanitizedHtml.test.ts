import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { useSanitizedHtml } from '../useSanitizedHtml'

describe('useSanitizedHtml', () => {
  it('accepts a plain string', () => {
    expect(useSanitizedHtml('a<script>x</script>b').value).toBe('ab')
  })

  it('accepts a getter', () => {
    expect(useSanitizedHtml(() => '<em>x</em>').value).toBe('<em>x</em>')
  })

  it('re-computes when a ref changes', () => {
    const src = ref('a')
    const out = useSanitizedHtml(src)
    expect(out.value).toBe('a')
    src.value = '<img src=x onerror=1>b'
    expect(out.value).toBe('b')
  })

  it('passes the profile through', () => {
    expect(useSanitizedHtml('<p>x</p>', 'rich').value).toBe('<p>x</p>')
    expect(useSanitizedHtml('<p>x</p>').value).toBe('x')
  })

  it('returns an empty string for an undefined source', () => {
    expect(useSanitizedHtml(() => undefined).value).toBe('')
  })
})
