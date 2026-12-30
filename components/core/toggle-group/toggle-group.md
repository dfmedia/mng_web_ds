---
name: Toggle Group
slug: toggle-group
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "Toggle Group"
figma_node: "8111:28313"
component_key: 32786a396721830994efa9321c0f36749743d668
variants: 2
tokens: toggle-group.tokens.json
skeleton: toggle-group.html
exported: 2026-12-30
---

# Toggle Group

> A heading and the Toggle Rows under it. An optional divider sets off a group that acts on all the others.

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **New Components (proposal) | 2026.12.30**
- Component set: [`Toggle Group` · 8111:28313](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28313) · key `32786a396721830994efa9321c0f36749743d668`
- Documentation frame: [Toggle Group Container](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28787) · overview: [previews/toggle-group--documentation.png](previews/toggle-group--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Size | Desktop | Desktop, Mobile |

| Other property | Type | Default |
|---|---|---|
| Rows | slot | None |
| Show divider | boolean | False |
| Heading | text | Newsletters |
| Show heading | boolean | True |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Desktop` | 544×141 | [8111:28213](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28213) | 3 | ![](previews/toggle-group--desktop.png) |
| `Mobile` | 274×141 | [8111:28263](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28263) | 0 | ![](previews/toggle-group--mobile.png) |

## Anatomy

Default variant `Desktop` (hidden layers marked):

- **Size=Desktop** `COMPONENT`: 544×141, vertical, gap 16, padding 0/0/0/0, fixed×hug
  - **Divider** `FRAME`: 544×1, fixed×fixed, **hidden**
  - **Group** `FRAME`: 544×141, vertical, gap 0, padding 0/0/0/0, fill×hug
    - **Heading** `TEXT`: 544×21, fill×hug, "Newsletters", Noto Sans Bold 16px
    - **Rows** `SLOT`: 544×120, vertical, gap 0, padding 0/0/0/0, fill×hug
      - **Toggle Row** `INSTANCE`: 544×40, vertical, gap 4, padding 0/0/0/0, fill×hug, instance of Toggle Row (Size=Desktop, Name Weight=Regular)
      - **Toggle Row** `INSTANCE`: 544×40, vertical, gap 4, padding 0/0/0/0, fill×hug, instance of Toggle Row (Size=Desktop, Name Weight=Regular)
      - **Toggle Row** `INSTANCE`: 544×40, vertical, gap 4, padding 0/0/0/0, fill×hug, instance of Toggle Row (Size=Desktop, Name Weight=Regular)

## Component tokens

From `toggle-group.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `toggle-group.base.group.heading.color` | `{color.gray.min}` |
| `toggle-group.base.group.heading.font-family` | `{font.family.noto-sans}` |
| `toggle-group.base.group.heading.font-size` | `{font.size.16}` |
| `toggle-group.base.group.heading.font-weight` | `{font.weight.bold}` |
| `toggle-group.base.group.heading.line-height` | 1.33 |
| `toggle-group.base.group.rows.toggle-row.height` | 40px |
| `toggle-group.base.group.rows.toggle-row.icon-color` | `{color.gray.min}` |
| `toggle-group.size-desktop.group.rows.toggle-row.width` | 544px |
| `toggle-group.size-desktop.root.width` | 544px |
| `toggle-group.size-mobile.group.rows.toggle-row.width` | 274px |
| `toggle-group.size-mobile.root.width` | 274px |

## Behavior and breakpoints

| Size value | Viewport |
|---|---|
| Desktop | Desktop, TabletH, TabletV |
| Mobile | Mobile, Fold |

*As on the single-use page template (Karl, 2026-12-23).*

- **Heading** (Show heading): Noto Sans Bold 16 at both sizes, line height 133%, `color/gray/min`.
- **Rows:** a slot of Toggle Rows with no gap between them (each is at least 40px tall).
- **Divider** (Show divider): 1px `color/gray/500`, 16px (`spacing/200`) above the group.
- **Between groups:** 24px (`spacing/300`).
- **Size:** Desktop or Mobile; it sets the size of the rows.
- **Check boxes instead:** Reader Dashboard's newsletters and notifications lists keep their check boxes on purpose (Karl, 2026-12-30).
- **Contrast (WCAG AA):** heading 18.42:1 on white.
- **Used in:** Email Opt-Out: Newsletters, e-Notify, Promotions, and "Unsubscribe from all emails" (divider, no heading).

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).
- A `fieldset` with the heading as its `legend`; with no heading, it needs an `aria-label`.

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **3**.


**Built from:** Toggle Row ×6

## Production

Not in production yet: new 2026-12-30 (Karl).

## Known issues

1. Not in production yet: new 2026-12-30 (Karl).

## Files

- `toggle-group.tokens.json`: component tokens (DTCG 2025.10).
- `toggle-group.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-30 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
