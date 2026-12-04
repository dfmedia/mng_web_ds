---
name: Trending Bar
slug: trending-bar
layer: wordpress
figma_file: b1iZxkFwtAYq9rElmnCAzd
figma_set: "Trending Bar"
figma_node: "3965:51490"
component_key: 0439d7f527870a1e45f424e2dfe0efc90f1127a0
variants: 1
tokens: trending-bar.tokens.json
skeleton: trending-bar.html
exported: 2026-12-04
---

# Trending Bar

> The Masthead's Trending row (1040px and up): "TRENDING:" and the trending links, under the rule. Inside the XL-Desktop Home, Article, Section Front and BestReviews variants (Default and AdFree). Its own component since 2026-12-04 (Karl; it was a frame in each variant). Documented in the Masthead's container.

## Figma

- File: **WordPress Elements** (`b1iZxkFwtAYq9rElmnCAzd`), page **Menus and Parts**
- Component set: [`Trending Bar` · 3965:51490](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3965-51490) · key `0439d7f527870a1e45f424e2dfe0efc90f1127a0`

## Properties

No variant properties (single component).

| Other property | Type | Default |
|---|---|---|
| Label | text | Trending: |
| Item 1 | text | Dragon sightings near Fakeville shire |
| Item 2 | text | Pseudonyms up 3-1 |
| Item 3 | text | Fire Storms in the forecast |
| Item 4 | text | New Castle Complex Building Stalled |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Trending Bar` | 1040×36 | [3965:51490](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3965-51490) | 17 | ![](previews/trending-bar--default.png) |

## Anatomy

Default variant `Trending Bar` (hidden layers marked):

- **Trending Bar** `COMPONENT`: 1040×36, horizontal, gap 32, padding 8/8/8/8, fixed×hug
  - **Trending Label** `TEXT`: 79×19, hug×hug, "Trending:", Noto Sans ExtraBold 14px
  - **Trending Item** `TEXT`: 261×20, hug×hug, "Dragon sightings near Fakeville shire", Noto Sans Regular 15px
  - **Trending Item** `TEXT`: 139×20, hug×hug, "Pseudonyms up 3-1", Noto Sans Regular 15px
  - **Trending Item** `TEXT`: 185×20, hug×hug, "Fire Storms in the forecast", Noto Sans Regular 15px
  - **Trending Item** `TEXT`: 258×20, hug×hug, "New Castle Complex Building Stalled", Noto Sans Regular 15px

## Component tokens

From `trending-bar.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `trending-bar.base.root.background` | `{color.gray.max}` |
| `trending-bar.base.root.gap` | `{spacing.400}` |
| `trending-bar.base.root.padding-bottom` | `{spacing.100}` |
| `trending-bar.base.root.padding-left` | `{spacing.100}` |
| `trending-bar.base.root.padding-right` | `{spacing.100}` |
| `trending-bar.base.root.padding-top` | `{spacing.100}` |
| `trending-bar.base.root.width` | 1040px |
| `trending-bar.base.trending-item.color` | `{color.gray.min}` |
| `trending-bar.base.trending-item.font-family` | `{font.family.noto-sans}` |
| `trending-bar.base.trending-item.font-size` | `{font.size.15}` |
| `trending-bar.base.trending-item.font-weight` | `{font.weight.regular}` |
| `trending-bar.base.trending-label.color` | `{color.theme.primary}` |
| `trending-bar.base.trending-label.font-family` | `{font.family.noto-sans}` |
| `trending-bar.base.trending-label.font-size` | `{font.size.14}` |
| `trending-bar.base.trending-label.font-weight` | `{font.weight.extrabold}` |

## Behavior and breakpoints

| Device | Viewport | Shown |
|---|---|---|
| XL-Desktop | 1040px and up | yes (built at 1040px) |
| LG-TabletH and narrower | below 1040px | no (production hides `.trending-bar` below 1040px) |

- **Layout:** a horizontal row, 8px (`spacing/100`) top and bottom, the label and items 32px (`spacing/400`) apart, `color/gray/max` fill; it fills the Masthead's width and clips what doesn't fit.
- **Alignment** (Karl, 2026-12-04): its sides line up with the page content column (1280px, centered, 8px `spacing/100` sides, as the Tab Nav): side padding `max(spacing/100, (100% − 1280px) / 2 + spacing/100)`, so 8px at 1040 and 1280px, 88px at 1440px, 328px at 1920px. The component is drawn at 1040px, so it shows 8px. The list is clipped at the column's right edge.
- **Type:** label "Trending:" Noto Sans ExtraBold 14, the weight production's CSS asks for (`.trending-bar-wrapper > p`, 800; Karl, 2026-12-04: use 800 where production asks for it; `font/weight/extrabold` is new, pull request #18) (`font/size/14`), uppercase, `color/theme/primary` (4.75:1 or more on every site; 5.5:1 Bold Coastal); items Noto Sans Regular 15 (`font/size/15`), `color/gray/min` (18.4:1), underlined on hover.
- **Properties:** Label and Item 1–4 (text).
- **Accessibility:** the items are links in a list (aria-label "Trending"); every link in the Tab order.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).

## Where it is used

Scope: instances in the Figma file **WordPress Elements** only (other files that use the library are not counted). Total: **17**.

Inside components: Masthead ×8.
Placed on pages: Menus and Parts ×8, Article Page ×1.

**Built from:** no nested components.

## Production

`.trending-bar .trending-bar-wrapper` (WordPress themes, all 6 review sites; hidden below 1040px).

## Known issues

1. Figma clips the row at the frame's edge, not at its 8px side padding, so the last item runs 8px further right in the drawing than in code.
2. The 1280px column width has no layout token; code uses `breakpoint/wordpress-grid/xl` (the WordPress grid's 1280 container).
3. Production's Trending has its own 1280px wrapper with 5px sides, centered on the window, 5–12.5px off the content column (design-vs-production 9.8).

## Files

- `trending-bar.tokens.json`: component tokens (DTCG 2025.10).
- `trending-bar.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x.

*Generated 2026-12-04 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
