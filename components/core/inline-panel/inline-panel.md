---
name: InLine Panel
slug: inline-panel
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "InLine Panel"
figma_node: "7870:17486"
component_key: b1695dc2794b98958e298b4829539c63a8759c74
variants: 2
tokens: inline-panel.tokens.json
skeleton: inline-panel.html
exported: 2026-12-09
---

# InLine Panel

> A bordered white panel that holds a form or a list (the 7 old InLineMessage form panels): title, optional close, and a Content slot. Size = Desktop / Mobile. New 2026-12-09 (Karl).

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **In-Line Content Containers | 2026.01.02**
- Component set: [`InLine Panel` · 7870:17486](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7870-17486) · key `b1695dc2794b98958e298b4829539c63a8759c74`
- Documentation frame: [InLine Panel Container](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7870-17487) · overview: [previews/inline-panel--documentation.png](previews/inline-panel--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Size | Desktop | Desktop, Mobile |

| Other property | Type | Default |
|---|---|---|
| Title | text | Panel Title |
| Show title | boolean | True |
| Show close | boolean | True |
| Content | instance_swap | 7870:17462 |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Desktop` | 546×213 | [7870:17464](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7870-17464) | 0 | ![](previews/inline-panel--desktop.png) |
| `Mobile` | 328×189 | [7870:17475](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7870-17475) | 0 | ![](previews/inline-panel--mobile.png) |

## Anatomy

Default variant `Desktop` (hidden layers marked):

- **Size=Desktop** `COMPONENT`: 546×213, vertical, gap 0, padding 0/0/0/0, fixed×hug
  - **Contents** `FRAME`: 544×211, vertical, gap 16, padding 24/24/24/24, fill×hug
    - **Title row** `FRAME`: 496×27, horizontal, gap 0, padding 0/16/0/0, fill×hug
      - **Title** `TEXT`: 480×27, fill×hug, "Panel Title", Noto Sans Bold 20px
    - **Content** `INSTANCE`: 496×120, vertical, gap 0, padding 0/0/0/0, fill×fixed, instance of InLine Panel content (placeholder) ()
  - **Close** `INSTANCE`: 40×40, horizontal, gap 8, padding 0/0/0/0, hug×hug, absolute, instance of Button In-Line Close (State=Default)

## Component tokens

From `inline-panel.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `inline-panel.base.close.height` | 40px |
| `inline-panel.base.close.width` | 40px |
| `inline-panel.base.contents.content.height` | 120px |
| `inline-panel.base.contents.content.icon-color` | `{color.gray.300}` |
| `inline-panel.base.contents.title-row.title.color` | `{color.gray.min}` |
| `inline-panel.base.contents.title-row.title.font-family` | Noto Sans |
| `inline-panel.base.contents.title-row.title.font-size` | `{font.size.20}` |
| `inline-panel.base.contents.title-row.title.font-weight` | 700 |
| `inline-panel.base.root.background` | `{color.gray.max}` |
| `inline-panel.base.root.border-color` | `{color.gray.500}` |
| `inline-panel.base.root.border-radius` | `{radius.utility}` |
| `inline-panel.base.root.border-style` | solid |
| `inline-panel.base.root.border-width` | 1px |
| `inline-panel.size-desktop.contents.gap` | `{spacing.200}` |
| `inline-panel.size-desktop.contents.padding-bottom` | `{spacing.300}` |
| `inline-panel.size-desktop.contents.padding-left` | `{spacing.300}` |
| `inline-panel.size-desktop.contents.padding-right` | `{spacing.300}` |
| `inline-panel.size-desktop.contents.padding-top` | `{spacing.300}` |
| `inline-panel.size-desktop.contents.content.width` | 496px |
| `inline-panel.size-desktop.contents.title-row.padding-right` | `{spacing.200}` |
| `inline-panel.size-desktop.root.width` | 546px |
| `inline-panel.size-mobile.contents.gap` | `{spacing.100}` |
| `inline-panel.size-mobile.contents.padding-bottom` | `{spacing.200}` |
| `inline-panel.size-mobile.contents.padding-left` | `{spacing.200}` |
| `inline-panel.size-mobile.contents.padding-right` | `{spacing.200}` |
| `inline-panel.size-mobile.contents.padding-top` | `{spacing.200}` |
| `inline-panel.size-mobile.contents.content.width` | 294px |
| `inline-panel.size-mobile.contents.title-row.padding-right` | `{spacing.300}` |
| `inline-panel.size-mobile.root.width` | 328px |

## Behavior and breakpoints

Size = Desktop / Mobile changes padding and gaps only; width fills the container.

- **Panel:** `color/gray/max` with a 1px `color/gray/500` border, `radius/utility`; contents padding 24 / 16 (Desktop / Mobile), gap 16 / 8.
- **Title:** Noto Sans Bold 20 (`font/size/20`), `color/gray/min`; Show title; close (Button In-Line Close) pinned top-right with Show close.
- **Content:** an instance-swap slot (`Content`), default InLine Panel content (placeholder); swap in the form or list.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **0**.


**Built from:** InLine Panel content (placeholder) ×2, Button In-Line Close ×2

## Production

Reader Dashboard subscription and account forms (credit card, address, SMS set-up) are today's InLineMessage form panels.

## Known issues

1. The 7 InLineMessage form panels (Reader Dashboard) still use the old component until the migration (status open item 6).
2. **Values not bound to a token** (literal in the component tokens): `base` contents.title-row.title font-family = Noto Sans; `base` contents.title-row.title font-weight = 700.

## Files

- `inline-panel.tokens.json`: component tokens (DTCG 2025.10).
- `inline-panel.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-09 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
