import DOMPurify from 'isomorphic-dompurify'
import { describe, expect, it } from 'vitest'
import { sanitizeHtml } from './sanitizeHtml'

export function runSanitizeCases() {
  describe('sanitizeHtml', () => {
    it('returns an empty string for empty input', () => {
      expect(sanitizeHtml(null)).toBe('')
      expect(sanitizeHtml(undefined)).toBe('')
      expect(sanitizeHtml('')).toBe('')
    })

    for (const p of ['inline', 'rich'] as const) {
      it(`strips active content (${p})`, () => {
        expect(sanitizeHtml('a<script>alert(1)</script>b', p)).toBe('ab')
        expect(sanitizeHtml('<img src=x onerror="alert(1)">', p)).not.toContain(
          'onerror',
        )
        expect(sanitizeHtml('<svg onload="alert(1)"></svg>', p)).not.toContain(
          'onload',
        )
        expect(
          sanitizeHtml('<a href="javascript:alert(1)">x</a>', p),
        ).not.toContain('javascript:')
        expect(
          sanitizeHtml('<iframe src="https://e.x"></iframe>', p),
        ).not.toContain('<iframe')
      })
    }

    it('keeps plain text intact', () => {
      // DOMPurify returns input without '<' untouched; a bare '&' is safe and renders as text
      expect(sanitizeHtml('Tom & Jerry')).toBe('Tom & Jerry')
      expect(sanitizeHtml('Tom & <b>Jerry</b>')).toBe('Tom &amp; <b>Jerry</b>')
      expect(sanitizeHtml('a < b')).toBe('a &lt; b')
      expect(sanitizeHtml('"quoted"')).toContain('quoted')
    })

    describe('inline profile', () => {
      it('keeps inline formatting', () => {
        expect(sanitizeHtml('a<br>b')).toBe('a<br>b')
        expect(sanitizeHtml('<em>x</em><strong>y</strong>')).toBe(
          '<em>x</em><strong>y</strong>',
        )
        expect(sanitizeHtml('<span class="text-primary">x</span>')).toBe(
          '<span class="text-primary">x</span>',
        )
        expect(sanitizeHtml('<abbr title="World Wide Web">WWW</abbr>')).toBe(
          '<abbr title="World Wide Web">WWW</abbr>',
        )
      })

      it('removes other tags and attributes but keeps text', () => {
        expect(sanitizeHtml('<div>a</div><p>b</p><a href="/x">c</a>')).toBe(
          'abc',
        )
        expect(sanitizeHtml('<img src="/x.png" alt="x">')).toBe('')
        expect(sanitizeHtml('<span style="color:red">x</span>')).toBe(
          '<span>x</span>',
        )
        expect(sanitizeHtml('<span title="t">x</span>')).toBe('<span>x</span>')
        expect(sanitizeHtml('<span data-x="1" aria-label="l">x</span>')).toBe(
          '<span>x</span>',
        )
      })
    })

    describe('rich profile', () => {
      const rich = (s: string) => sanitizeHtml(s, 'rich')

      it('keeps structure, links, images and style', () => {
        expect(rich('<h2>T</h2><p>p</p><ul><li>i</li></ul>')).toBe(
          '<h2>T</h2><p>p</p><ul><li>i</li></ul>',
        )
        expect(rich('<a href="https://e.x" target="_blank">l</a>')).toBe(
          '<a href="https://e.x" target="_blank">l</a>',
        )
        expect(rich('<img src="/x.png" alt="x">')).toContain('alt="x"')
        expect(rich('<p style="text-align:center">c</p>')).toContain(
          'style="text-align:center"',
        )
      })

      it('removes form controls and embeds', () => {
        for (const tag of [
          'form',
          'input',
          'button',
          'textarea',
          'select',
          'style',
          'object',
          'embed',
        ]) {
          expect(rich(`<${tag}></${tag}>`)).not.toContain(`<${tag}`)
        }
      })
    })

    it('removes option in the rich profile', () => {
      expect(sanitizeHtml('<option>o</option>', 'rich')).not.toContain(
        '<option',
      )
    })

    it('does not leak rich config into later inline calls', () => {
      sanitizeHtml('<abbr title="a">A</abbr>', 'rich')
      expect(sanitizeHtml('<span title="t">x</span>', 'inline')).toBe(
        '<span>x</span>',
      )
      expect(sanitizeHtml('<abbr title="a">A</abbr>', 'inline')).toBe(
        '<abbr title="a">A</abbr>',
      )
    })

    it('leaves the shared DOMPurify instance untouched', () => {
      sanitizeHtml('<div>x</div>', 'inline')
      sanitizeHtml('<button></button>', 'rich')
      expect(DOMPurify.sanitize('<div><button></button></div>')).toBe(
        '<div><button></button></div>',
      )
    })
  })
}
