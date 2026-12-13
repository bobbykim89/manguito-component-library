import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect } from 'storybook/test'
import {
  sanitizeHtml,
  type SanitizeProfile,
} from '@/components/manguito-theme/lib/util/sanitizeHtml'

interface Pair {
  profile: SanitizeProfile
  input: string
  expected: string
}

// Same expectations as the node tests in lib/util/sanitizeHtml.cases.ts:
// the browser must serialize exactly what the server does.
const PAIRS: Pair[] = [
  { profile: 'inline', input: 'Tom & Jerry', expected: 'Tom & Jerry' },
  {
    profile: 'inline',
    input: 'Tom & <b>Jerry</b>',
    expected: 'Tom &amp; <b>Jerry</b>',
  },
  { profile: 'inline', input: 'a<br>b', expected: 'a<br>b' },
  {
    profile: 'inline',
    input: '<abbr title="World Wide Web">WWW</abbr>',
    expected: '<abbr title="World Wide Web">WWW</abbr>',
  },
  {
    profile: 'inline',
    input: '<span style="color:red">x</span>',
    expected: '<span>x</span>',
  },
  {
    profile: 'rich',
    input: '<a href="https://e.x" target="_blank">l</a>',
    expected: '<a href="https://e.x" target="_blank">l</a>',
  },
]

const meta: Meta = {
  title: 'Base/Base Component/Utilities/Sanitize HTML',
  parameters: { a11y: { test: 'off' } },
}
export default meta

type Story = StoryObj

export const BrowserOutput: Story = {
  name: 'Browser output',
  render: () => ({
    setup: () => ({
      rows: PAIRS.map((p) => ({
        ...p,
        output: sanitizeHtml(p.input, p.profile),
      })),
    }),
    template: `
      <table>
        <thead><tr><th>Profile</th><th>Input</th><th>Output</th></tr></thead>
        <tbody>
          <tr v-for="(r, i) in rows" :key="i" data-testid="row">
            <td>{{ r.profile }}</td>
            <td><code>{{ r.input }}</code></td>
            <td><code data-testid="output">{{ r.output }}</code></td>
          </tr>
        </tbody>
      </table>
    `,
  }),
  play: async ({ canvasElement }) => {
    for (const p of PAIRS) {
      expect(sanitizeHtml(p.input, p.profile)).toBe(p.expected)
    }
    const outputs = [
      ...canvasElement.querySelectorAll('[data-testid="output"]'),
    ]
    await expect(outputs).toHaveLength(PAIRS.length)
    outputs.forEach((el, i) => expect(el.textContent).toBe(PAIRS[i].expected))
  },
}
