---
name: Form Field Assembly / Choice Group
slug: choice-group
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "Form Field Assembly / Choice Group"
figma_node: "8022:25519"
component_key: 608dfec954e62d9ef4a8817d06be7d8808539d9f
variants: 4
tokens: choice-group.tokens.json
skeleton: choice-group.html
exported: 2026-12-23
---

# Form Field Assembly / Choice Group

> One question with a short list of check boxes (several can be selected) or radio buttons (only one can ever be selected), and one error row under the whole list.

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **Form Fields | 2026.12.22**
- Component set: [`Form Field Assembly / Choice Group` · 8022:25519](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8022-25519) · key `608dfec954e62d9ef4a8817d06be7d8808539d9f`
- Documentation frame: [Choice Group Container](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8022-25520) · overview: [previews/choice-group--documentation.png](previews/choice-group--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Size | Desktop | Desktop, Mobile |
| Type | Checkbox | Checkbox, Radio |

| Other property | Type | Default |
|---|---|---|
| Group label | text | Group Label |
| Choice 1 | text | Choice 1 |
| Choice 2 | text | Choice 2 |
| Choice 3 | text | Choice 3 |
| Choice 4 | text | Choice 4 |
| Choice 5 | text | Choice 5 |
| Show choice 3 | boolean | True |
| Show choice 4 | boolean | False |
| Show choice 5 | boolean | False |
| Show error | boolean | False |
| Error message | text | Please choose an option. |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Desktop / Checkbox` | 388×169 | [8022:25379](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8022-25379) | 2 | ![](previews/choice-group--desktop-checkbox.png) |
| `Desktop / Radio` | 388×169 | [8022:25414](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8022-25414) | 2 | ![](previews/choice-group--desktop-radio.png) |
| `Mobile / Checkbox` | 294×166 | [8022:25449](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8022-25449) | 0 | ![](previews/choice-group--mobile-checkbox.png) |
| `Mobile / Radio` | 294×166 | [8022:25484](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8022-25484) | 0 | ![](previews/choice-group--mobile-radio.png) |

## Anatomy

Default variant `Desktop / Checkbox` (hidden layers marked):

- **Type=Checkbox, Size=Desktop** `COMPONENT`: 388×169, vertical, gap 0, padding 0/0/0/0, fixed×hug
  - **Group Label** `TEXT`: 388×24, fill×hug, "Group Label", Noto Sans Bold 16px
  - **Choices** `FRAME`: 388×120, vertical, gap 0, padding 0/0/0/0, fill×hug
    - **Choice 1** `FRAME`: 388×40, horizontal, gap 0, padding 0/0/0/0, fill×hug
      - **Control** `INSTANCE`: 40×40, horizontal, gap 8, padding 0/0/0/0, fixed×fixed, instance of CheckBox (status=unselected, inFocus=False, interaction=Default, size=16)
      - **Label Container** `FRAME`: 348×40, vertical, gap 0, padding 8/0/8/0, fill×hug
        - **Label** `TEXT`: 348×24, fill×hug, "Choice 1", Noto Sans Regular 16px
    - **Choice 2** `FRAME`: 388×40, horizontal, gap 0, padding 0/0/0/0, fill×hug
      - **Control** `INSTANCE`: 40×40, horizontal, gap 8, padding 0/0/0/0, fixed×fixed, instance of CheckBox (status=unselected, inFocus=False, interaction=Default, size=16)
      - **Label Container** `FRAME`: 348×40, vertical, gap 0, padding 8/0/8/0, fill×hug
        - **Label** `TEXT`: 348×24, fill×hug, "Choice 2", Noto Sans Regular 16px
    - **Choice 3** `FRAME`: 388×40, horizontal, gap 0, padding 0/0/0/0, fill×hug
      - **Control** `INSTANCE`: 40×40, horizontal, gap 8, padding 0/0/0/0, fixed×fixed, instance of CheckBox (status=unselected, inFocus=False, interaction=Default, size=16)
      - **Label Container** `FRAME`: 348×40, vertical, gap 0, padding 8/0/8/0, fill×hug
        - **Label** `TEXT`: 348×24, fill×hug, "Choice 3", Noto Sans Regular 16px
    - **Choice 4** `FRAME`: 388×40, horizontal, gap 0, padding 0/0/0/0, fixed×hug, **hidden**
      - **Control** `INSTANCE`: 40×40, horizontal, gap 8, padding 0/0/0/0, fixed×fixed, instance of CheckBox (status=unselected, inFocus=False, interaction=Default, size=16)
      - **Label Container** `FRAME`: 348×40, vertical, gap 0, padding 8/0/8/0, fill×hug
        - **Label** `TEXT`: 348×24, fill×hug, "Choice 4", Noto Sans Regular 16px
    - **Choice 5** `FRAME`: 388×40, horizontal, gap 0, padding 0/0/0/0, fixed×hug, **hidden**
      - **Control** `INSTANCE`: 40×40, horizontal, gap 8, padding 0/0/0/0, fixed×fixed, instance of CheckBox (status=unselected, inFocus=False, interaction=Default, size=16)
      - **Label Container** `FRAME`: 348×40, vertical, gap 0, padding 8/0/8/0, fill×hug
        - **Label** `TEXT`: 348×24, fill×hug, "Choice 5", Noto Sans Regular 16px
  - **Error Message Container (Shared)** `FRAME`: 388×25, horizontal, gap 0, padding 0/0/0/0, fill×hug
    - **Error Message Text.** `TEXT`: 388×25, fixed×fixed, "Please choose an option.", Noto Sans Regular 18px, **hidden**

## Component tokens

From `choice-group.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `choice-group.base.choices.choice-1.control.height` | 40px |
| `choice-group.base.choices.choice-1.control.width` | 40px |
| `choice-group.base.choices.choice-1.label-container.padding-bottom` | `{spacing.100}` |
| `choice-group.base.choices.choice-1.label-container.padding-top` | `{spacing.100}` |
| `choice-group.base.choices.choice-1.label-container.label.color` | `{color.gray.min}` |
| `choice-group.base.choices.choice-1.label-container.label.font-family` | `{font.family.noto-sans}` |
| `choice-group.base.choices.choice-1.label-container.label.font-size` | `{font.size.16}` |
| `choice-group.base.choices.choice-1.label-container.label.font-weight` | `{font.weight.regular}` |
| `choice-group.base.choices.choice-1.label-container.label.line-height` | 24px |
| `choice-group.base.choices.choice-2.control.height` | 40px |
| `choice-group.base.choices.choice-2.control.width` | 40px |
| `choice-group.base.choices.choice-2.label-container.padding-bottom` | `{spacing.100}` |
| `choice-group.base.choices.choice-2.label-container.padding-top` | `{spacing.100}` |
| `choice-group.base.choices.choice-2.label-container.label.color` | `{color.gray.min}` |
| `choice-group.base.choices.choice-2.label-container.label.font-family` | `{font.family.noto-sans}` |
| `choice-group.base.choices.choice-2.label-container.label.font-size` | `{font.size.16}` |
| `choice-group.base.choices.choice-2.label-container.label.font-weight` | `{font.weight.regular}` |
| `choice-group.base.choices.choice-2.label-container.label.line-height` | 24px |
| `choice-group.base.choices.choice-3.control.height` | 40px |
| `choice-group.base.choices.choice-3.control.width` | 40px |
| `choice-group.base.choices.choice-3.label-container.padding-bottom` | `{spacing.100}` |
| `choice-group.base.choices.choice-3.label-container.padding-top` | `{spacing.100}` |
| `choice-group.base.choices.choice-3.label-container.label.color` | `{color.gray.min}` |
| `choice-group.base.choices.choice-3.label-container.label.font-family` | `{font.family.noto-sans}` |
| `choice-group.base.choices.choice-3.label-container.label.font-size` | `{font.size.16}` |
| `choice-group.base.choices.choice-3.label-container.label.font-weight` | `{font.weight.regular}` |
| `choice-group.base.choices.choice-3.label-container.label.line-height` | 24px |
| `choice-group.base.group-label.color` | `{color.gray.min}` |
| `choice-group.base.group-label.font-family` | `{font.family.noto-sans}` |
| `choice-group.base.group-label.font-size` | `{font.size.16}` |
| `choice-group.base.group-label.font-weight` | `{font.weight.bold}` |
| `choice-group.base.group-label.line-height` | 24px |
| `choice-group.type-checkbox.choices.choice-1.control.icon-color` | `{color.gray.max}` |
| `choice-group.type-checkbox.choices.choice-2.control.icon-color` | `{color.gray.max}` |
| `choice-group.type-checkbox.choices.choice-3.control.icon-color` | `{color.gray.max}` |
| `choice-group.size-desktop.error-message-container-shared.min-height` | 25px |
| `choice-group.size-desktop.root.width` | 388px |
| `choice-group.size-mobile.error-message-container-shared.min-height` | 22px |
| `choice-group.size-mobile.root.width` | 294px |

## Behavior and breakpoints

| Size value | Viewport |
|---|---|
| Desktop | Desktop, TabletH, TabletV |
| Mobile | Mobile, Fold |

*Same switch as Form Field (production breakpoint not re-checked for this export, Karl 2026-11-04).*

- **How many:** Type=Checkbox lets the reader select none, one, several or all. Type=Radio allows only one, ever; selecting another clears the first (Karl, 2026-12-23).
- **Group label:** Noto Sans Bold 16px, 24px line height, `color/gray/min` (18.4:1 on white), directly above the first row.
- **Rows:** 40px tall with no gap between them, so targets never overlap. Each is a 16px CheckBox or Radio Button in its 40x40 touch area, then the label.
- **Label:** Noto Sans Regular 16px, 24px line height, `color/gray/min`, 12px (`spacing/150`) from the box or circle, 8px (`spacing/100`) above and below. When it wraps, the row grows and the control stays on the first line.
- **Error row:** one per group, under the last choice, always reserved (25px Desktop, 22px Mobile) and taller if the message wraps. Noto Sans Regular 18px (Mobile 16px), `color/feedback/high-error` (5.3:1). The message wording depends on each use; the text here is a sample (Karl, 2026-12-23).
- **Choices:** up to 5 in Figma (Show choice 3, 4 and 5); in code, any number.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).
- A `fieldset` with a `legend` (the group label); each choice is a real `input` tied to its `label`; radio buttons in a group share one `name`.
- The error row is linked to the `fieldset` with `aria-describedby`; on submit, focus moves to the first field with an error.
- Targets are 40x40px or larger, above WCAG 2.2 AA's 24px (2.5.8).

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **4**.


**Built from:** CheckBox ×6, Radio Button ×6

## Production

Not in production yet: new 2026-12-22 (Karl).

## Known issues

1. Not in production yet: new 2026-12-22 (Karl).

## Files

- `choice-group.tokens.json`: component tokens (DTCG 2025.10).
- `choice-group.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-23 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
