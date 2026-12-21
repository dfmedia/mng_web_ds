---
name: Section Title
slug: section-title
layer: wordpress
figma_file: b1iZxkFwtAYq9rElmnCAzd
figma_set: "Section Title"
figma_node: "3333:42278"
component_key: 5328709ebbc037e3ef524cab212533ccb6fb6465
variants: 4
tokens: section-title.tokens.json
skeleton: section-title.html
exported: 2026-12-21
---

# Section Title

> Section header for homepage blocks and the For You feed (a Section Title, not an eyebrow: Kristen, 2026-12-18). Title text property; Style = Underline, Bold; Case = All Caps, Title Case; Chevron (on by default), Show Subhead (off by default), Subhead text and Show Info properties.

## Figma

- File: **WordPress Elements** (`b1iZxkFwtAYq9rElmnCAzd`), page **Homepage**
- Component set: [`Section Title` · 3333:42278](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3333-42278) · key `5328709ebbc037e3ef524cab212533ccb6fb6465`
- Documentation frame: [Section Title Container](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3484-67627) · overview: [previews/section-title--documentation.png](previews/section-title--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Style | Underline | Underline, Bold |
| Case | All Caps | Title Case, All Caps |

| Other property | Type | Default |
|---|---|---|
| Chevron | boolean | True |
| Show Subhead | boolean | False |
| Subhead | text | Based on what you read. |
| Show Info | boolean | True |
| Title | text | Latest Headlines |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Underline / Title Case` | 190×32 | [4075:53733](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=4075-53733) | 0 | ![](previews/section-title--underline-title-case.png) |
| `Underline / All Caps` | 214×32 | [3326:41622](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3326-41622) | 96 | ![](previews/section-title--underline-all-caps.png) |
| `Bold / Title Case` | 189×27 | [4075:53741](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=4075-53741) | 0 | ![](previews/section-title--bold-title-case.png) |
| `Bold / All Caps` | 213×27 | [3333:42270](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3333-42270) | 0 | ![](previews/section-title--bold-all-caps.png) |

## Anatomy

Default variant `Underline / Title Case` (hidden layers marked):

- **Style=Underline, Case=Title Case** `COMPONENT`: 190×32, vertical, gap 8, padding 0/0/0/0, hug×hug
  - **Title Row** `FRAME`: 190×22, horizontal, gap 8, padding 0/0/0/0, hug×hug
    - **Title** `TEXT`: 166×22, hug×hug, "Latest Headlines", Noto Sans Regular 20px
    - **Icons** `INSTANCE`: 16×16, horizontal, gap 8, padding 0/3/0/3, fixed×fixed, instance of Icons (Name=arrow-right)
  - **Underline** `RECTANGLE`: 190×2, fill×fixed
  - **Subhead Row** `FRAME`: 167×18, horizontal, gap 4, padding 0/0/0/0, hug×hug, **hidden**
    - **Subhead** `TEXT`: 151×18, hug×hug, "Based on what you read.", Noto Sans Regular 13px
    - **Info Button** `INSTANCE`: 12×12, horizontal, gap 6, padding 0/0/0/0, fixed×fixed, instance of Icons (Name=info)

## Component tokens

From `section-title.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `section-title.style-underline.root.gap` | `{spacing.100}` |
| `section-title.style-underline.title-row.title.color` | `{color.gray.100}` |
| `section-title.style-underline.title-row.title.letter-spacing` | 0.7px |
| `section-title.style-underline.title-row.title.line-height` | 22px |
| `section-title.style-underline.underline.background` | `{color.theme.primary}` |
| `section-title.style-underline.underline.height` | 2px |
| `section-title.base.title-row.gap` | `{spacing.100}` |
| `section-title.base.title-row.icons.height` | 16px |
| `section-title.base.title-row.icons.icon-color` | `{color.theme.primary}` |
| `section-title.base.title-row.icons.width` | 16px |
| `section-title.base.title-row.title.font-family` | `{font.theme.section-title-family}` |
| `section-title.base.title-row.title.font-size` | `{font.theme.section-title-size}` |
| `section-title.base.title-row.title.font-weight` | `{font.theme.section-title-weight}` |
| `section-title.style-bold.title-row.title.color` | `{color.theme.primary}` |
| `section-title.style-bold.title-row.title.letter-spacing` | 0.595px |

## Behavior and breakpoints

No Breakpoint property: one size at every width.

- **Title:** the theme's Section Title tokens (`font/theme/section-title-family`, `-size`, `-weight`: Bold Coastal Noto Sans 20 / 400, Measured Vibrant Noto Sans 17 / 700, Modern Earthy Noto Serif 21 / 400), 3.5% letter spacing. Underline: `color/gray/100`, line height 22px. Bold: `color/theme/primary`, line height auto.
- **Properties:** Title (text; typed as written), Style (Underline, Bold), Case (All Caps default, Title Case; Karl, 2026-12-21), Chevron (on by default; off where the title doesn't link), Show Subhead, Subhead, Show Info.
- **Case:** All Caps shows the title in uppercase (text case); Title Case shows it as typed, in Title Case.
- **Underline (Style=Underline):** 2px `color/theme/primary`, as wide as the title (the component hugs its text). Bold has no underline.
- **Chevron:** 16px arrow-right icon, `color/theme/primary`; on by default.
- **Spacing:** 8px (`spacing/100`) between the title row, the underline and the subhead row, and between the title and the arrow (Karl, 2026-10-27). 4px (`spacing/050`) between the subhead and the info icon. No outer padding or margins: the block that uses the title sets the space around it.
- **Subhead (optional, For You feed header):** Noto Sans Regular 13 (`font/size/13`), `color/gray/200`, line height auto.
- **Info (Show Info):** 12px info icon, `color/gray/200`, shown with the subhead. It is a button that opens the MNG Web Design System Tooltip, Type=Toggletip, Placement=Bottom.
- **Markup:** an `h2`; the arrow is inside the section link.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).

## Where it is used

Scope: instances in the Figma file **WordPress Elements** only (other files that use the library are not counted). Total: **96**.

Inside components: Photos Block ×6, TOP ZONE Block ×5, Section Rail Card Wide ×4, Blueconic Block ×3, Section Rail Card ×3, Latest Headlines ×3, Section Rail Card Narrow ×2.
Placed on pages: Homepage ×66.

**Built from:** Icons ×4
Icon variants: `arrow-right` ×4.

## Production

Production `.section-highlight h2.entry-title` and `.headline-list-title` (homepage blocks, all 6 review sites).

## Known issues

1. Letter spacing (3.5%) and the Underline title's 22px line height have no tokens (none exist yet).
2. Production: title color wrong and underline missing on Bold Coastal and Measured Vibrant (design-vs-production entry 14); title-to-underline and title-to-arrow spacing off-token (entry 14).

## Files

- `section-title.tokens.json`: component tokens (DTCG 2025.10).
- `section-title.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-21 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
