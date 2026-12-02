---
name: Skip Link
slug: skip-link
layer: wordpress
figma_file: b1iZxkFwtAYq9rElmnCAzd
figma_set: "Skip Link"
figma_node: "3921:53243"
component_key: 1cee9a0590b43f4c9c81c6bc033a126729cc9036
variants: 2
tokens: skip-link.tokens.json
skeleton: skip-link.html
exported: 2026-12-02
---

# Skip Link

> "Skip to content": the Masthead's first focusable element (WCAG 2.4.1), a link to the page's main content, visually hidden until it has keyboard focus. Two states, as production: State = Default (visually hidden, 1 × 1px, clipped; screen readers still read it) and State = Focus. Every Masthead variant carries State = Focus; the Masthead's "Skip link focused" property shows it. Documented in the Masthead's container.

## Figma

- File: **WordPress Elements** (`b1iZxkFwtAYq9rElmnCAzd`), page **Menus and Parts**
- Component set: [`Skip Link` · 3921:53243](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3921-53243) · key `1cee9a0590b43f4c9c81c6bc033a126729cc9036`

## Properties

| Property | Default | Options |
|---|---|---|
| State | Default | Default, Focus |

| Other property | Type | Default |
|---|---|---|
| Label | text | Skip to content |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Default` | 1×1 | [3921:53244](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3921-53244) | 0 | ![](previews/skip-link--default.png) |
| `Focus` | 198×35 | [3918:52690](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3918-52690) | 178 | ![](previews/skip-link--focus.png) |

## Anatomy

Default variant `Default` (hidden layers marked):

- **State=Default** `COMPONENT`: 1×1, horizontal, gap 0, padding 0/0/0/0, fixed×fixed
  - **Label** `TEXT`: 134×19, hug×hug, "Skip to content", Noto Sans Regular 19px

## Component tokens

From `skip-link.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `skip-link.state-focus.focus-ring.border-color` | `{color.gray.black}` |
| `skip-link.state-focus.focus-ring.border-style` | solid |
| `skip-link.state-focus.focus-ring.border-width` | 2px |
| `skip-link.state-focus.root.background` | `{color.theme.primary}` |
| `skip-link.state-focus.root.padding-bottom` | `{spacing.100}` |
| `skip-link.state-focus.root.padding-left` | `{spacing.400}` |
| `skip-link.state-focus.root.padding-right` | `{spacing.400}` |
| `skip-link.state-focus.root.padding-top` | `{spacing.100}` |
| `skip-link.base.label.color` | `{color.gray.max}` |
| `skip-link.base.label.font-family` | `{font.family.noto-sans}` |
| `skip-link.base.label.font-size` | `{font.size.19}` |
| `skip-link.base.label.font-weight` | `{font.weight.regular}` |
| `skip-link.base.label.line-height` | 1.0 |
| `skip-link.state-default.root.height` | 1px |
| `skip-link.state-default.root.width` | 1px |

## Behavior and breakpoints

No Breakpoint property: one size at every width.

- **State = Focus:** Noto Sans Regular 19 (`font/size/19`), line height 100%, underlined, `color/gray/max` on `color/theme/primary` (4.75:1 or more on every site with a primary; Bold Coastal 5.5:1, Measured Vibrant 6.9:1, Modern Earthy 5.2:1); padding 8 / 32px (`spacing/100`, `spacing/400`); bottom-right corner `radius/utility` (5px); 198 × 35px. At the top left of the full masthead, above it and the ads. Focus ring: 2px `color/gray/black`, tight to the link with no gap, as production (Karl, 2026-12-02; production's ring is the browser's default blue).
- **States** (Karl, 2026-12-02; as production, checked on all 6 review sites): Default is visually hidden (`.sr-only`: 1 × 1px, clipped), still read by screen readers; Focus shows it. There is no hover or pressed change: production has none.
- **Behavior:** hidden (visually) until focused; the first Tab on the page reaches it. Enter moves focus to the main content (`#content` by default, as production; the target gets `tabindex="-1"` if it can't take focus). Tabbing past it hides it again. It never shows on the pinned bar: focusing it scrolls back to the top, as production.
- **Accessibility:** a real `a href` with visible text (WCAG 2.4.1 Bypass Blocks); the masthead's 2px `color/gray/black` focus outline.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).

## Where it is used

Scope: instances in the Figma file **WordPress Elements** only (other files that use the library are not counted). Total: **178**.

Inside components: Masthead ×110.
68 instances are nested inside other instances.

**Built from:** no nested components.

## Production

Our WordPress theme (wp-mason / scng): `<a href="#content" class="sr-only">Skip to content</a>`, the first thing in `body`, before `#page`; `.sr-only:focus` shows it with `background: var(--primary)`, white underlined 1.2em text, padding 10px 30px, radius 0 0 5px. Same on all 6 review sites (checked 2026-12-01).

## Known issues

1. Production pads it 10 / 30px (rounded to 8 / 32px, Karl 2026-12-01), sets it in Helvetica 19.2px, and shows the theme's default primary instead of the site's on Denver Post, Orlando Sentinel and The Morning Call, because the link sits outside `#page` (design-vs-production 9.5).
2. Production's keyboard behavior (design-vs-production 9.6): following the link doesn't move focus (`#content` can't take focus), so after an ad refresh the next Tab can go back to the top of the page; there's no `scroll-padding-top`, so the pinned masthead covers the top 64px of `#content`; and `#content` starts with the Top Leaderboard ad, so the first Tab after the jump lands in the ad. Karl keeps `#content` as the target (2026-12-02); pointing it at `main` is a suggestion only.

## Files

- `skip-link.tokens.json`: component tokens (DTCG 2025.10).
- `skip-link.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x.

*Generated 2026-12-02 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
