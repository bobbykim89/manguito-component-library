# Sanitize HTML before `v-html`

A full design, approved approach: A (composable over a plain function).

## Intent

Nineteen `v-html` sites in six packages (the table in Goal 4) render consumer strings as raw HTML. A string such as `<img src=x onerror=alert(1)>` passed as a `title` runs script in the consumer's page. The maintainer wants to keep the convenience of rich-text props (a `<br>` in a hero title, formatted tab content) while closing that hole: one reusable helper, in `manguito-theme`, that cleans every string before it reaches `v-html`.

Today only the Tooltip sanitizes (`DOMPurify.sanitize(props.content)` in `manguito-theme/lib/tooltip/index.ts`). `isomorphic-dompurify` (^3.12.0, DOMPurify in the browser, DOMPurify + jsdom on the server) is already a dependency of `manguito-theme`, and every `mcl-*` package depends on `manguito-theme` (`workspace:*`), so no package needs a new dependency.

## Goals

1. **`sanitizeHtml(html, profile)`** — a plain function exported from `@bobbykim/manguito-theme/util`.
   - Signature: `sanitizeHtml(html: string | null | undefined, profile: SanitizeProfile = 'inline'): string`; `SanitizeProfile = 'inline' | 'rich'`, exported as a type from `util`.
   - `null`, `undefined` and `''` return `''`.
   - Works in the browser and on the server (no `document` / `window` access of its own).
2. **`useSanitizedHtml(source, profile)`** — a composable exported from `@bobbykim/manguito-theme/composable`.
   - Signature: `useSanitizedHtml(source: MaybeRefOrGetter<string | null | undefined>, profile: SanitizeProfile = 'inline'): ComputedRef<string>`.
   - A `computed` over `sanitizeHtml(toValue(source), profile)`, so the string is cleaned again only when its source changes.
3. **Two profiles** (maintainer: titles are mostly inline markup, tabs get full rich text):
   - **`inline`** — for titles, labels, tag lines. Allowed tags: `b`, `strong`, `i`, `em`, `u`, `s`, `small`, `mark`, `sub`, `sup`, `abbr`, `code`, `span`, `br`. Allowed attributes: `class`, plus `title` on `abbr`; `data-*` and `aria-*` are removed too (`ALLOW_DATA_ATTR: false`, `ALLOW_ARIA_ATTR: false`, since DOMPurify keeps them by default even with a custom allowlist). Anything else is removed with its text content kept (DOMPurify's default `KEEP_CONTENT`). No `<a>` (my call: most of these titles already sit inside a link or button, and a nested `<a>` is invalid HTML). No `style` attribute (my call: the library styles with classes).
   - **`rich`** — for tab content. DOMPurify's HTML profile (`USE_PROFILES: { html: true }`, so no SVG or MathML), plus the `target` attribute on links, minus form controls and embeds: `form`, `input`, `button`, `textarea`, `select`, `option`, `style`, `iframe`, `object`, `embed` are forbidden (my call: they enable phishing or layout-hijack inside a tab panel and have no rich-text use). The `style` attribute stays (my call: CMS-authored rich text commonly carries `text-align` and similar).
   - Both profiles: no `<script>`, no `on*` handlers, no `javascript:` URLs (DOMPurify defaults). DOMPurify keeps `data:` URLs on `img` (and media) `src`; `rich` keeps that default (my call: a `data:` image cannot run script, and blocking it would need a global hook), and the docs say so.
4. **Every consumer-string `v-html` goes through the helper.**

   | Package      | Component      | Props                                | Profile |
   | ------------ | -------------- | ------------------------------------ | ------- |
   | mcl-carousel | `MclCarouselA` | `tagLine`, `title`                   | inline  |
   | mcl-tabs     | `MclTabsA`     | `content[].content`                  | rich    |
   | mcl-cards    | `MclCardA`     | `labelText` (2 sites), `title`       | inline  |
   | mcl-cards    | `MclCardB`     | `title`                              | inline  |
   | mcl-header   | `MclHeaderA`   | `title`                              | inline  |
   | mcl-header   | `NavLink`      | `navItem.title`                      | inline  |
   | mcl-header   | `MclHeaderB`   | `title` (2 sites)                    | inline  |
   | mcl-footer   | `MclFooterA`   | `title`, link `item.title` (2 sites) | inline  |
   | mcl-hero     | `MclHeroA`     | `title`, `subTitle`                  | inline  |
   | mcl-hero     | `MclHeroB`     | `title`                              | inline  |
   | mcl-hero     | `MclHeroC`     | `labelText`, `title`                 | inline  |

   Single strings use `useSanitizedHtml(() => props.x, 'inline')`; arrays (tabs, footer links, nav items) use a `computed` that maps with `sanitizeHtml`. The template keeps `v-html` and binds the cleaned value. Markup structure (the inner `<span>` wrappers added for #134) is unchanged.

5. **Tooltip uses the helper too**: `sanitizeHtml(props.content, 'rich')` replaces the direct `DOMPurify.sanitize` call, so there is one sanitizing entry point (my call: `rich` is the profile closest to its current DOMPurify-default behavior).
6. **Docs and release.**
   - `manguito-theme`: an MDX page in `src/stories/Base/` documenting `sanitizeHtml`, `useSanitizedHtml` and both profiles' allowlists; CLAUDE.md's entry-point table gains the two exports.
   - Each migrated component's MDX gets a short note: which props accept HTML and which tags survive.
   - Changesets: `@bobbykim/manguito-theme` **minor** (new API; also notes that tooltip content, including `vTooltip` text, now loses SVG, MathML, form controls and `<style>`); each of the six `mcl-*` packages **patch** (my call: a security fix; the changeset says plainly that markup outside the allowlist is now removed).

## Non-goals

- `SocialIcons` in `mcl-footer`: its `v-html` renders the package's own SVG files (`?raw` imports), not consumer input. Left as is.
- `v-html` in `src/stories/` demo components (`Breakpoint.vue`, `HeadingSize.vue`): library-internal strings, not shipped.
- A consumer-facing option to change the allowlist or turn sanitizing off.
- An ESLint rule that enforces the helper on every `v-html` (possible follow-up).
- Any change to slots: slot content is the consumer's own template and is not sanitized.

## Anti-goals

- **A changed server HTML shape.** Titles must still be in the server-rendered HTML (no client-only rendering, no custom directive — Vue's server renderer drops `innerHTML` from directives).
- **Hydration mismatches** caused by the server (jsdom) and browser serializing the cleaned string differently.
- **Changing the consumer's own DOMPurify.** `isomorphic-dompurify` exports a shared instance; the helper must not call `addHook`, `setConfig` or anything else that changes global state on it. All configuration goes in the per-call config object.
- Unsafe markup reaching the DOM through any of the listed props.

## Constraints

- `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm test:dist` and `pnpm test:storybook` pass.
- Test conventions from CLAUDE.md: `*.test.ts` in jsdom, `*.server.test.ts` in node with `// @vitest-environment node`, SSR harness `@mcl/test-utils/ssr`.
- `manguito-theme` must still build and publish before the `mcl-*` packages (Turborepo already enforces this).

## Approaches

|       | Approach                                                                                                   | Trade-off                                                                                                                                         |
| ----- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A** | **`sanitizeHtml` function + `useSanitizedHtml` composable; templates keep `v-html` on the cleaned value.** | **Smallest template change, server-render safe, the function is easy to unit test and reuse. One line of setup per prop (~20).**                  |
| B     | A `<SafeHtml tag profile html>` component replacing each `v-html`.                                         | Can't forget to sanitize; no setup code. A new public component, and every template's markup changes — risky where #134 made SSR shape sensitive. |
| C     | A `v-safe-html` custom directive.                                                                          | Ruled out: Vue's server renderer ignores `innerHTML` from a directive, so titles would vanish from the server HTML.                               |

**Chosen: A (maintainer's pick).**

## Testing

- `sanitizeHtml` unit tests (jsdom) and server tests (node), with the same cases in both:
  - removed: `<script>`, `<img onerror>`, `<svg onload>`, `<a href="javascript:…">`, `<iframe>`.
  - `inline`: keeps `<br>`, `<em>`, `<strong>`, `<span class>`; removes `<div>`, `<a>`, `<img>`, `<p>` and the `style` attribute while keeping their text.
  - `inline`: removes `data-*` and `aria-*` attributes.
  - `rich`: keeps `<p>`, `<ul>/<li>`, `<h2>`, `<a href target>`, `<img src alt>`, the `style` attribute; removes `<form>`, `<input>`, `<button>`, `<style>`.
  - `null` / `undefined` / `''` → `''`.
  - Calling it does not change the shared DOMPurify instance's behavior (a later default `DOMPurify.sanitize` call still behaves as default).
- `useSanitizedHtml`: re-computes when a ref source changes; accepts a ref, a getter and a plain string.
- Each migrated package's `vitest.config.ts` gains aliases for `@bobbykim/manguito-theme/util` and `/composable` (to `../manguito-theme/lib/util/index.ts` and `../manguito-theme/lib/composables/index.ts`), placed before the bare-package alias; today only the bare name is aliased, so a subpath import would not resolve in tests.
- Per migrated component: a payload in each listed prop renders with no `<script>` / `on*` attribute, in jsdom and in a server test; allowed markup (`<br>`, `<em>`) still renders; a `hydrate` test with an allowed-markup title shows no hydration mismatch warning.

## Risks

- **Server/browser serialization drift.** jsdom and real browsers may serialize the cleaned string differently (entity encoding, attribute quoting), which would surface as a hydration warning only in real browsers. The `hydrate` tests run jsdom on both sides and cannot catch this; the builder should spot-check the server HTML against a browser hydrate once.
- **jsdom on the server.** `util` and `composable` entries now load `isomorphic-dompurify` (and jsdom on the server), as `core` already does via Tooltip. `pnpm test:dist` covers that these entries still import in plain Node.
- **Visible change for consumers** who put `<a>`, `<div>` or `<img>` in titles: that markup is now removed (text kept). Called out in each changeset.

## Left to the builder

- Exact DOMPurify config keys for each profile, and confirming DOMPurify's defaults behave as described (e.g. whether `target` needs `ADD_ATTR`).
- File names: `lib/util/sanitizeHtml.ts`, `lib/composables/useSanitizedHtml.ts` suggested.
- How the work splits into pull requests (theme first, then the six packages).
- Test names and file layout.
