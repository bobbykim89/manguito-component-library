// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { buildThemeCss } from './compileTheme'

// #126: Tailwind looks a named size up in --spacing-* before --container-*, so
// the theme's spacing names used to replace Tailwind's container widths.

// Tailwind's container width for every name the theme also uses for spacing.
const containerWidths = {
  '3xs': '16rem',
  '2xs': '18rem',
  xs: '20rem',
  sm: '24rem',
  md: '28rem',
  lg: '32rem',
  xl: '36rem',
  '2xl': '42rem',
  '3xl': '48rem',
}
const names = Object.keys(containerWidths)

const declaration = (css: string, cls: string): string | undefined =>
  css.match(new RegExp(`\\.${cls} \\{\\s*([^;}]+);`))?.[1]

describe('named sizes next to the spacing tokens (#126)', () => {
  it.each([
    ['max-w', 'max-width'],
    ['min-w', 'min-width'],
    ['basis', 'flex-basis'],
  ])('%s-<size> is the Tailwind container width', async (utility, property) => {
    const css = await buildThemeCss(names.map((n) => `${utility}-${n}`))
    for (const [name, width] of Object.entries(containerWidths)) {
      expect(declaration(css, `${utility}-${name}`)).toBe(
        `${property}: var(--container-${name})`,
      )
      expect(css).toContain(`--container-${name}: ${width};`)
    }
  })

  // The components size icons and controls with these.
  it.each([
    ['w', 'width'],
    ['h', 'height'],
    ['p', 'padding'],
  ])('%s-<size> stays on the spacing scale', async (utility, property) => {
    const css = await buildThemeCss(names.map((n) => `${utility}-${n}`))
    for (const name of names) {
      expect(declaration(css, `${utility}-${name}`)).toBe(
        `${property}: var(--spacing-${name})`,
      )
    }
  })
})
