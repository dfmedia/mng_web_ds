---
name: Toggle Row
slug: toggle-row
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "Toggle Row"
figma_node: "8111:28212"
component_key: f3c7a0a971741e07f1c365d3a7152ab7d6d30a56
variants: 4
tokens: toggle-row.tokens.json
skeleton: toggle-row.html
exported: 2026-12-30
---

# Toggle Row

> One setting: its name, an optional info button, and a Toggle Switch. An optional description sits under it.

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **New Components (proposal) | 2026.12.30**
- Component set: [`Toggle Row` · 8111:28212](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28212) · key `f3c7a0a971741e07f1c365d3a7152ab7d6d30a56`
- Documentation frame: [Toggle Row Container](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28593) · overview: [previews/toggle-row--documentation.png](previews/toggle-row--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Name Weight | Regular | Regular, Bold |
| Size | Desktop | Desktop, Mobile |

| Other property | Type | Default |
|---|---|---|
| Name text | text | Business Breaking News |
| Show info | boolean | True |
| Show description | boolean | False |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Regular / Desktop` | 544×40 | [8111:28152](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28152) | 14 | ![](previews/toggle-row--regular-desktop.png) |
| `Regular / Mobile` | 274×40 | [8111:28182](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28182) | 3 | ![](previews/toggle-row--regular-mobile.png) |
| `Bold / Desktop` | 544×40 | [8111:28167](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28167) | 2 | ![](previews/toggle-row--bold-desktop.png) |
| `Bold / Mobile` | 274×40 | [8111:28197](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28197) | 0 | ![](previews/toggle-row--bold-mobile.png) |

## Anatomy

Default variant `Regular / Desktop` (hidden layers marked):

- **Size=Desktop, Name Weight=Regular** `COMPONENT`: 544×40, vertical, gap 4, padding 0/0/0/0, fixed×hug
  - **Row** `FRAME`: 544×40, horizontal, gap 8, padding 0/0/0/0, fill×hug
    - **Name** `TEXT`: 440×21, fill×hug, "Business Breaking News", Noto Sans Regular 16px
    - **Info button** `FRAME`: 24×24, horizontal, gap 0, padding 0/0/0/0, fixed×fixed
      - **Icons** `INSTANCE`: 16×16, horizontal, gap 8, padding 0/0/0/0, fixed×fixed, instance of Icons (Name=info)
    - **Toggle Switch** `INSTANCE`: 64×40, horizontal, gap 0, padding 8/8/8/8, fixed×fixed, instance of Toggle Switch (status=selected, inFocus=False, interaction=Default, icon=True)
  - **Description** `TEXT`: 544×32, fixed×fixed, "Remove me from all current email lists. ", Noto Sans Regular 12px, **hidden**

## Component tokens

From `toggle-row.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `toggle-row.size-desktop.root.width` | 544px |
| `toggle-row.size-desktop.row.name.font-size` | `{font.size.16}` |
| `toggle-row.size-mobile.root.width` | 274px |
| `toggle-row.size-mobile.row.name.font-size` | `{font.size.14}` |
| `toggle-row.base.row.gap` | `{spacing.100}` |
| `toggle-row.base.row.info-button.height` | 24px |
| `toggle-row.base.row.info-button.width` | 24px |
| `toggle-row.base.row.info-button.icons.height` | 16px |
| `toggle-row.base.row.info-button.icons.icon-color` | `{color.gray.min}` |
| `toggle-row.base.row.info-button.icons.width` | 16px |
| `toggle-row.base.row.name.color` | `{color.gray.min}` |
| `toggle-row.base.row.name.font-family` | `{font.family.noto-sans}` |
| `toggle-row.base.row.name.line-height` | 1.33 |
| `toggle-row.base.row.toggle-switch.height` | 40px |
| `toggle-row.base.row.toggle-switch.width` | 64px |
| `toggle-row.name-weight-regular.row.name.font-weight` | `{font.weight.regular}` |
| `toggle-row.name-weight-bold.row.name.font-weight` | `{font.weight.bold}` |

## Behavior and breakpoints

| Size value | Viewport |
|---|---|
| Desktop | Desktop, TabletH, TabletV |
| Mobile | Mobile, Fold |

*As on the single-use page template (Karl, 2026-12-23).*

- **Name:** Noto Sans 16 on Desktop, 14 on Mobile, line height 133%, `color/gray/min`. Name Weight = Regular, or Bold for a row that acts on every list ("Unsubscribe from all emails").
- **Row:** at least 40px tall. The name fills the row; the info button and the switch sit at the right, centered on the name, 8px (`spacing/100`) apart.
- **Info button** (Show info): the `info` icon, 16px, in a 24x24 target: an exception to the 40x40 rule (Karl, 2026-12-30). It opens the Toggletip with the list's description.
- **Toggle Switch:** the library component with its icon on; 64x40 target.
- **Description** (Show description): Noto Sans Regular 12, line height 133%, `color/gray/min`, 4px (`spacing/050`) under the row. "Important Account Emails:" is Bold.
- **Check boxes instead:** Reader Dashboard's newsletters and notifications lists use check boxes on purpose; they're a different affordance, not an older version of this one. Don't swap them (Karl, 2026-12-30).
- **Contrast (WCAG AA):** name and description 18.42:1 on white.
- **Used in:** Email Opt-Out, manage other lists.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).
- The name is the switch's `label`; the description is linked with `aria-describedby`.
- The info button is outside the label, a real `button` named "About <name>".
- The info button is 24x24, the minimum in WCAG 2.2 AA (2.5.8).

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **19**.

Inside components: Toggle Group ×6.
Placed on pages: null ×6, New Components (proposal) | 2026.12.30 ×6.

**Built from:** Icons ×4, Toggle Switch ×4
Icon variants: `info` ×4.

## Production

Not in production yet: new 2026-12-30 (Karl).

## Known issues

1. Not in production yet: new 2026-12-30 (Karl).

## Files

- `toggle-row.tokens.json`: component tokens (DTCG 2025.10).
- `toggle-row.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-30 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
