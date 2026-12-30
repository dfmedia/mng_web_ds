---
name: Photo With Caption
slug: photo-with-caption
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "Photo With Caption"
figma_node: "8111:28475"
component_key: 6d06b32daac549f4eea5a7f85e5bdce8b988af23
variants: 4
tokens: photo-with-caption.tokens.json
skeleton: photo-with-caption.html
exported: 2026-12-30
---

# Photo With Caption

> One photo with its caption under it, for any place outside the Photo Carousel. The photo fills its frame and is cropped, never stretched.

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **New Components (proposal) | 2026.12.30**
- Component set: [`Photo With Caption` · 8111:28475](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28475) · key `6d06b32daac549f4eea5a7f85e5bdce8b988af23`
- Documentation frame: [Photo With Caption Container](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28548) · overview: [previews/photo-with-caption--documentation.png](previews/photo-with-caption--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Ratio | 16:9 | 16:9, 4:3, 1:1, Fill height |

| Other property | Type | Default |
|---|---|---|
| Show caption | boolean | True |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `16:9` | 384×327 | [8111:28459](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28459) | 0 | ![](previews/photo-with-caption--16-9.png) |
| `4:3` | 384×399 | [8111:28463](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28463) | 0 | ![](previews/photo-with-caption--4-3.png) |
| `1:1` | 384×495 | [8111:28467](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28467) | 0 | ![](previews/photo-with-caption--1-1.png) |
| `Fill height` | 384×608 | [8111:28471](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28471) | 0 | ![](previews/photo-with-caption--fill-height.png) |

## Anatomy

Default variant `16:9` (hidden layers marked):

- **Ratio=16:9** `COMPONENT`: 384×327, vertical, gap 0, padding 0/0/0/0, fixed×hug
  - **Photo** `RECTANGLE`: 384×216, fill×fixed
  - **Figcaption** `INSTANCE`: 384×111, vertical, gap 0, padding 16/16/32/16, fill×hug, instance of Figcaption (Device=Small, Mode=Light)

## Component tokens

From `photo-with-caption.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `photo-with-caption.base.figcaption.height` | 111px |
| `photo-with-caption.base.figcaption.icon-color` | `{color.gray.100}` |
| `photo-with-caption.base.figcaption.width` | 384px |
| `photo-with-caption.base.root.width` | 384px |
| `photo-with-caption.ratio-16-9.photo.height` | 216px |
| `photo-with-caption.ratio-4-3.photo.height` | 288px |
| `photo-with-caption.ratio-1-1.photo.height` | 384px |
| `photo-with-caption.ratio-fill-height.root.height` | 608px |

## Behavior and breakpoints

No Breakpoint property: one size at every width.

- **Ratio:** 16:9, 4:3, 1:1, or Fill height (the photo takes the height the column leaves above the caption).
- **Width:** fills its container; the photo keeps its ratio at any width. Drawn 384 wide, so the photo is 216, 288 or 384 tall (on the 4 / 8 grid; Karl, 2026-12-30).
- **Photo:** cropped to fill (`object-fit: cover`), square corners.
- **Caption** (Show caption): Figcaption, directly under the photo with no gap, as in the Photo Carousel.
- **Contrast (WCAG AA):** caption 10.07:1 on `color/gray/600`.
- **Used in:** The Morning Memo sign-up (Single Use Landing Pages): Fill height in the side column on Desktop, a fixed ratio under the card on Fold.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).
- A `figure` with an `img` and a `figcaption`. The `img` always has alt text; the caption doesn't replace it.

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **0**.


**Built from:** Figcaption ×4

## Production

Not in production yet as a single photo: new 2026-12-30 (Karl).

## Known issues

1. Not in production yet as a single photo: new 2026-12-30 (Karl).

## Files

- `photo-with-caption.tokens.json`: component tokens (DTCG 2025.10).
- `photo-with-caption.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-30 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
