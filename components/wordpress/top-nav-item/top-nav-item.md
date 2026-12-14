---
name: Top Nav Item
slug: top-nav-item
layer: wordpress
figma_file: b1iZxkFwtAYq9rElmnCAzd
figma_set: "Top Nav Item"
figma_node: "3949:47039"
component_key: 994f42d772d5af9e640aed5f61ae51627fc0af23
variants: 1
tokens: top-nav-item.tokens.json
skeleton: top-nav-item.html
exported: 2026-12-03
---

# Top Nav Item

> One link in the Masthead's Top Nav (the desktop nav row, 1040px and up). One text property, Label. Documented in the Masthead's container, with Top Nav.

## Figma

- File: **WordPress Elements** (`b1iZxkFwtAYq9rElmnCAzd`), page **Menus and Parts**
- Component set: [`Top Nav Item` · 3949:47039](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3949-47039) · key `994f42d772d5af9e640aed5f61ae51627fc0af23`

## Properties

No variant properties (single component).

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Top Nav Item` | 41×26 | [3949:47039](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3949-47039) | 242 | ![](previews/top-nav-item--default.png) |

## Anatomy

Default variant `Top Nav Item` (hidden layers marked):

- **Top Nav Item** `COMPONENT`: 41×26, horizontal, gap 0, padding 0/0/0/0, hug×hug
  - **Label** `TEXT`: 41×26, hug×hug, "News", Noto Sans SemiBold 15px

## Component tokens

From `top-nav-item.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `top-nav-item.base.label.color` | `{color.gray.min}` |
| `top-nav-item.base.label.font-family` | `{font.family.noto-sans}` |
| `top-nav-item.base.label.font-size` | `{font.size.15}` |
| `top-nav-item.base.label.font-weight` | `{font.weight.semibold}` |
| `top-nav-item.base.label.line-height` | 26px |

## Behavior and breakpoints

No Breakpoint property: one size at every width.

- **Type:** Noto Sans SemiBold 15 (`font/size/15`, `font/style/semibold`, `font/family/noto-sans`), 26px line height, title case as typed, `color/gray/min` on the row's `color/gray/max` (18.4:1) (Karl, 2026-12-03).
- **Size:** hugs its label; 26px tall. No padding: the Top Nav spaces the items.
- **Accessibility:** a real `a href` in the Top Nav's list; the visible label is the link's name.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).

## Where it is used

Scope: instances in the Figma file **WordPress Elements** only (other files that use the library are not counted). Total: **242**.

Inside components: Top Nav ×11.
231 instances are nested inside other instances.

**Built from:** no nested components.

## Production

`.nav-primary .menu > li > a` (WordPress themes, all 6 review sites): 15px / 600 / 26px, rendered Bold.

## Known issues

1. No states yet (hover, current page, dropdown): they come with the Top Nav work (status open item 24b; Karl, 2026-12-03).
2. Production renders the items Bold: its CSS asks for 600, but the 600 face isn't loaded (design-vs-production 9.4).

## Files

- `top-nav-item.tokens.json`: component tokens (DTCG 2025.10).
- `top-nav-item.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x.

*Generated 2026-12-03 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
