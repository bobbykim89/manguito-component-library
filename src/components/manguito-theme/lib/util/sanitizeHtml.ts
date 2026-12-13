import DOMPurify from 'isomorphic-dompurify'

export type SanitizeProfile = 'inline' | 'rich'

// All configuration is per-call: no hooks, no setConfig, no shared-state changes.
const INLINE_CONFIG = Object.freeze({
  ALLOWED_TAGS: [
    'b',
    'strong',
    'i',
    'em',
    'u',
    's',
    'small',
    'mark',
    'sub',
    'sup',
    'abbr',
    'code',
    'span',
    'br',
  ],
  ALLOWED_ATTR: ['class'],
  // title is allowed on <abbr> only
  ADD_ATTR: (attr: string, tag: string) => attr === 'title' && tag === 'abbr',
  ALLOW_DATA_ATTR: false,
  ALLOW_ARIA_ATTR: false,
  KEEP_CONTENT: true,
})

const RICH_CONFIG = Object.freeze({
  USE_PROFILES: { html: true },
  ADD_ATTR: ['target'],
  FORBID_TAGS: [
    'form',
    'input',
    'button',
    'textarea',
    'select',
    'option',
    'style',
    'iframe',
    'object',
    'embed',
  ],
})

// In the browser isomorphic-dompurify is the shared dompurify singleton, so use a
// private instance (own config and hooks). On the server keep the shared one.
let instance: typeof DOMPurify | undefined
function getPurify(): typeof DOMPurify {
  if (!instance) {
    instance =
      typeof window !== 'undefined'
        ? (DOMPurify as unknown as (w: Window) => typeof DOMPurify)(window)
        : DOMPurify
  }
  return instance
}

/**
 * Sanitizes a consumer-supplied HTML string before it is bound with `v-html`.
 * `inline` keeps a small set of text-level tags; `rich` keeps general content
 * markup minus form controls and embeds.
 */
export function sanitizeHtml(
  html: string | null | undefined,
  profile: SanitizeProfile = 'inline',
): string {
  if (!html) return ''
  const config = profile === 'rich' ? RICH_CONFIG : INLINE_CONFIG
  return getPurify().sanitize(html, { ...config })
}
