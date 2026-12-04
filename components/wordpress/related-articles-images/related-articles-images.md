---
name: RelatedArticlesImages
slug: related-articles-images
layer: wordpress
figma_file: b1iZxkFwtAYq9rElmnCAzd
figma_set: "RelatedArticlesImages"
figma_node: "1232:2925"
component_key: 75a35c29ee8de0bc5ac2e6d566d84d2d9efed507
variants: 8
tokens: related-articles-images.tokens.json
skeleton: related-articles-images.html
exported: 2026-12-04
---

# RelatedArticlesImages

> The article page's Related Articles widget (production `aside.related`): the "Related Articles" title over RelatedArticleCard instances (four in a row on Desktop, stacked on MobileFold). Variants: Device = MobileFold / TabletV / TabletH / Desktop, Mode = Light / Dark.

## Figma

- File: **WordPress Elements** (`b1iZxkFwtAYq9rElmnCAzd`), page **Article Page**
- Component set: [`RelatedArticlesImages` · 1232:2925](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=1232-2925) · key `75a35c29ee8de0bc5ac2e6d566d84d2d9efed507`

## Properties

| Property | Default | Options |
|---|---|---|
| Device | MobileFold | MobileFold, TabletV, Desktop, TabletH |
| Mode | Light | Light, Dark |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `MobileFold / Light` | 320×1576 | [1232:2926](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=1232-2926) | 0 | ![](previews/related-articles-images--mobilefold-light.png) |
| `MobileFold / Dark` | 320×1584 | [1232:3199](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=1232-3199) | 0 | ![](previews/related-articles-images--mobilefold-dark.png) |
| `TabletV / Light` | 688×606 | [1232:2965](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=1232-2965) | 0 | ![](previews/related-articles-images--tabletv-light.png) |
| `TabletV / Dark` | 688×606 | [1232:3121](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=1232-3121) | 0 | ![](previews/related-articles-images--tabletv-dark.png) |
| `Desktop / Light` | 820×332.5 | [1232:3043](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=1232-3043) | 0 | ![](previews/related-articles-images--desktop-light.png) |
| `Desktop / Dark` | 820×332.5 | [1232:3082](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=1232-3082) | 0 | ![](previews/related-articles-images--desktop-dark.png) |
| `TabletH / Light` | 632×586 | [1232:3004](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=1232-3004) | 0 | ![](previews/related-articles-images--tableth-light.png) |
| `TabletH / Dark` | 632×586 | [1232:3160](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=1232-3160) | 0 | ![](previews/related-articles-images--tableth-dark.png) |

## Anatomy

Default variant `MobileFold / Light` (hidden layers marked):

- **Device=MobileFold, Mode=Light** `COMPONENT`: 320×1576, vertical, gap 24, padding 0/0/0/0, fixed×hug
  - **Heading 2** `FRAME`: 320×32, vertical, gap 8, padding 0/0/8/0, fill×hug
    - **Related Articles** `TEXT`: 158×24, hug×hug, "Related Articles", Noto Sans SemiBold 18px
  - **Container** `FRAME`: 320×1520, vertical, gap 24, padding 0/0/0/0, fixed×hug
    - **RelatedArticleCard** `INSTANCE`: 320×296, vertical, gap 8, padding 0/0/0/0, fill×hug, instance of RelatedArticleCard (Mode=Light, State=Default, Device=TabletV)
    - **RelatedArticleCard** `INSTANCE`: 320×272, vertical, gap 8, padding 0/0/0/0, fill×hug, instance of RelatedArticleCard (Mode=Light, State=Default, Device=TabletV)
    - **RelatedArticleCard** `INSTANCE`: 320×296, vertical, gap 8, padding 0/0/0/0, fill×hug, instance of RelatedArticleCard (Mode=Light, State=Default, Device=TabletV)
    - **RelatedArticleCard** `INSTANCE`: 320×288, vertical, gap 8, padding 0/0/0/0, fill×fixed, instance of RelatedArticleCard (Mode=Light, State=Default, Device=FoldMobile)
    - **RelatedArticleCard** `INSTANCE`: 320×272, vertical, gap 8, padding 0/0/0/0, fill×hug, instance of RelatedArticleCard (Mode=Light, State=Default, Device=TabletV)

## Component tokens

From `related-articles-images.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `related-articles-images.device-mobilefold.container.gap` | 24px |
| `related-articles-images.device-mobilefold.container.relatedarticlecard.height` | 272px |
| `related-articles-images.device-mobilefold.container.relatedarticlecard.width` | 320px |
| `related-articles-images.device-mobilefold.root.width` | 320px |
| `related-articles-images.device-tabletv.container.gap` | 16px |
| `related-articles-images.device-tabletv.container.relatedarticlecard.height` | 231px |
| `related-articles-images.device-tabletv.container.relatedarticlecard.width` | 216px |
| `related-articles-images.device-tabletv.root.width` | 688px |
| `related-articles-images.device-desktop.container.gap` | 16px |
| `related-articles-images.device-desktop.container.padding-left` | 8px |
| `related-articles-images.device-desktop.container.padding-right` | 8px |
| `related-articles-images.device-desktop.container.relatedarticlecard.height` | 212.5px |
| `related-articles-images.device-desktop.container.relatedarticlecard.width` | 148px |
| `related-articles-images.device-desktop.root.width` | 820px |
| `related-articles-images.device-tableth.container.gap` | 16px |
| `related-articles-images.device-tableth.container.relatedarticlecard.height` | 221px |
| `related-articles-images.device-tableth.container.relatedarticlecard.width` | 200px |
| `related-articles-images.device-tableth.root.width` | 632px |
| `related-articles-images.base.container.width` | 320px |
| `related-articles-images.base.container.relatedarticlecard.icon-color` | `{color.gray.200}` |
| `related-articles-images.base.heading-2.border-bottom-width` | 2px |
| `related-articles-images.base.heading-2.border-style` | solid |
| `related-articles-images.base.heading-2.padding-bottom` | 8px |
| `related-articles-images.base.heading-2.related-articles.font-family` | `{font.family.noto-sans}` |
| `related-articles-images.base.heading-2.related-articles.font-size` | `{font.size.18}` |
| `related-articles-images.base.heading-2.related-articles.font-weight` | `{font.weight.semibold}` |
| `related-articles-images.base.heading-2.related-articles.letter-spacing` | -0.312px |
| `related-articles-images.base.heading-2.related-articles.line-height` | 24px |
| `related-articles-images.base.root.gap` | 24px |
| `related-articles-images.base.root.padding-bottom` | 64px |
| `related-articles-images.mode-light.heading-2.border-color` | `{color.gray.min}` |
| `related-articles-images.mode-light.heading-2.related-articles.color` | `{color.gray.min}` |
| `related-articles-images.mode-light.root.background` | `{color.gray.max}` |
| `related-articles-images.mode-dark.heading-2.border-color` | `{color.gray.max}` |
| `related-articles-images.mode-dark.heading-2.related-articles.color` | `{color.gray.max}` |
| `related-articles-images.mode-dark.root.background` | `{color.gray.min}` |

## Behavior and breakpoints

No Breakpoint property: one size at every width.

- **Title:** "Related Articles" in Noto Sans SemiBold 18, the weight production's CSS asks for (`.related .widget-title`, 600, read 2026-12-04 on ocregister, chicagotribune and mcall). It renders Bold on the sites today because no 600 face loads (design-vs-production 9.4).
- **Cards:** RelatedArticleCard instances; their titles are Noto Serif SemiBold 16 (production 600).

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).

## Where it is used

Scope: instances in the Figma file **WordPress Elements** only (other files that use the library are not counted). Total: **0**.


**Built from:** RelatedArticleCard ×40

## Production

Production `aside.related` (article page). Weights read on ocregister.com, chicagotribune.com and mcall.com, 2026-12-04.

## Known issues

1. Older component (Article Page), not yet matched to production on the 4 / 8 grid: sizes, spacing and colors have not been checked against production; only the weights were (2026-12-04).
2. No documentation frame in Figma yet (a labeled grid only).
3. **Values not bound to a token** (literal in the component tokens): `device-mobilefold` container gap = 24px; `device-tabletv` container gap = 16px; `device-desktop` container gap = 16px; `device-tableth` container gap = 16px; `device-desktop` container padding-left = 8px; `device-desktop` container padding-right = 8px; `base` heading-2 padding-bottom = 8px; `base` root gap = 24px; `base` root padding-bottom = 64px.

## Files

- `related-articles-images.tokens.json`: component tokens (DTCG 2025.10).
- `related-articles-images.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x.

*Generated 2026-12-04 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
