---
name: Eyebrow
slug: eyebrow
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "Eyebrow"
figma_node: "7977:33886"
component_key: fb3ab227bb1ff5589510dd812812b65061ad2aa5
variants: 4
tokens: eyebrow.tokens.json
skeleton: eyebrow.html
exported: 2026-12-21
---

# Eyebrow

> A short uppercase label that names what follows it: the article's section above a headline (Kicker 10, Kicker 12), a block of a page (Band) or a section of a card (Label). Not a section title (Section Title, WordPress Elements). Was Article Section Kicker in WordPress Elements (moved to the main library 2026-12-21, Karl).

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **Eyebrow (proposal) | 2026.12.21**
- Component set: [`Eyebrow` · 7977:33886](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7977-33886) · key `fb3ab227bb1ff5589510dd812812b65061ad2aa5`
- Documentation frame: [Eyebrow Container](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7977-33849) · overview: [previews/eyebrow--documentation.png](previews/eyebrow--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Style | Kicker 10 | Kicker 10, Kicker 12, Band, Label |

| Other property | Type | Default |
|---|---|---|
| Text | text | Crime and Public Safety |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Kicker 10` | 135×13 | [7977:33855](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7977-33855) | 0 | ![](previews/eyebrow--kicker-10.png) |
| `Kicker 12` | 161×13 | [7977:33880](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7977-33880) | 1 | ![](previews/eyebrow--kicker-12.png) |
| `Band` | 308×24 | [7977:33882](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7977-33882) | 1 | ![](previews/eyebrow--band.png) |
| `Label` | 202×24 | [7977:33884](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7977-33884) | 5 | ![](previews/eyebrow--label.png) |

## Anatomy

Default variant `Kicker 10` (hidden layers marked):

- **Style=Kicker 10** `COMPONENT`: 135×13, horizontal, gap 0, padding 0/0/0/0, hug×hug
  - **Section** `TEXT`: 135×13, hug×hug, "Crime and Public Safety", Noto Sans Bold 10px

## Component tokens

From `eyebrow.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `eyebrow.style-band.root.background` | `{color.gray.600}` |
| `eyebrow.style-band.root.padding-bottom` | `{spacing.050}` |
| `eyebrow.style-band.root.padding-left` | `{spacing.050}` |
| `eyebrow.style-band.root.padding-right` | `{spacing.050}` |
| `eyebrow.style-band.root.padding-top` | `{spacing.050}` |
| `eyebrow.style-band.root.width` | 308px |
| `eyebrow.style-band.section.color` | `{color.gray.min}` |
| `eyebrow.style-band.section.font-size` | `{font.size.12}` |
| `eyebrow.style-band.section.line-height` | 16px |
| `eyebrow.style-kicker-10.section.color` | `{color.theme.primary}` |
| `eyebrow.style-kicker-10.section.font-size` | `{font.size.10}` |
| `eyebrow.style-kicker-10.section.line-height` | 12.5px |
| `eyebrow.style-kicker-12.section.color` | `{color.theme.primary}` |
| `eyebrow.style-kicker-12.section.font-size` | `{font.size.12}` |
| `eyebrow.style-kicker-12.section.line-height` | 12.5px |
| `eyebrow.style-label.section.color` | `{color.gray.200}` |
| `eyebrow.style-label.section.font-size` | `{font.size.15}` |
| `eyebrow.style-label.section.line-height` | 24px |
| `eyebrow.base.section.font-family` | `{font.family.noto-sans}` |
| `eyebrow.base.section.font-weight` | `{font.weight.bold}` |

## Behavior and breakpoints

No Breakpoint property: one size at every width.

- **Style** (variant): Kicker 10 (default), Kicker 12, Band, Label (Karl, 2026-12-21). One `Text` property (was `Section`); every style shows it in uppercase (text case). One line.
- **Kicker 10:** Noto Sans Bold 10 (`font/size/10`, `font/style/bold`), line height 12.5px, no letter spacing, `color/theme/primary`. Above the headline in For You cards, rows and the featured story. Hugs its text, no padding.
- **Kicker 12:** the same at 12px (`font/size/12`), line height 12.5px: BestReviews (Kristen, 2026-12-17).
- **Band:** Noto Sans Bold 12 (`font/size/12`), line height 16px, `color/gray/min` on a `color/gray/600` band, 4px (`spacing/050`) padding, square corners, no stroke. Fills its container's width. Single Use Landing Pages ("Subscription Details", "Digital Login").
- **Label:** Noto Sans Bold 15 (`font/size/15`), line height 24px, `color/gray/200`. Hugs its text. The custom checkout Offer Card ("Offer Summary").
- **Contrast (WCAG AA):** Kicker 10 and 12 `color/theme/primary` on white, 4.75:1 at lowest (orlandosentinel.com); Band 16.04:1; Label 6.57:1 on white.
- **Spacing:** 8px (`spacing/100`) between a kicker and its headline in For You cards and rows; 4px (`spacing/050`) in the featured story.
- **Used in:** 1Col Article Card, Horizontal Thumbnail Card and Zone 1 Lead Article Card (`Style=For You`), as an exposed instance; WordPress assemblies use it from the main library.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **7**.

Inside components: Offer Card (proposal) ×4.

**Built from:** no nested components.

## Production

No production selector recorded yet. Production gaps go in `design-vs-production.md`.

## Known issues

1. Line heights (12.5, 16, 24px) have no tokens.

## Files

- `eyebrow.tokens.json`: component tokens (DTCG 2025.10).
- `eyebrow.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-21 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
