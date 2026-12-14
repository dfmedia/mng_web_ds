---
name: Status Notice
slug: status-notice
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "Status Notice"
figma_node: "7874:33517"
component_key: c22af70a1e500c961ea9a9faf6e5b31c186c36a8
variants: 4
tokens: status-notice.tokens.json
skeleton: status-notice.html
exported: 2026-12-09
---

# Status Notice

> A one-line status at the bottom of the screen after something the reader did (Unsubscribed, Resubscribed, Saved). Not called a toast: its timer follows the title's length and pauses on hover and focus, it's announced, and it never takes focus. Priority = Neutral, Confirmation, Low, High. New 2026-12-09 (Karl), replacing the InLineMessage OptOutUnsub / OptOutReSub bars.

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **In-Line Content Containers | 2026.01.02**
- Component set: [`Status Notice` · 7874:33517](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7874-33517) · key `c22af70a1e500c961ea9a9faf6e5b31c186c36a8`
- Documentation frame: [Status Notice — Container](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7874-33518) · overview: [previews/status-notice--documentation.png](previews/status-notice--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Priority | Neutral | Neutral, Confirmation, Low, High |

| Other property | Type | Default |
|---|---|---|
| Title | text | Status title |
| Show icon | boolean | True |
| Show close | boolean | True |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Neutral` | 878×56 | [7874:33429](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7874-33429) | 0 | ![](previews/status-notice--neutral.png) |
| `Confirmation` | 878×56 | [7874:33440](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7874-33440) | 0 | ![](previews/status-notice--confirmation.png) |
| `Low` | 878×56 | [7874:33451](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7874-33451) | 0 | ![](previews/status-notice--low.png) |
| `High` | 878×56 | [7874:33462](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7874-33462) | 0 | ![](previews/status-notice--high.png) |

## Anatomy

Default variant `Neutral` (hidden layers marked):

- **Priority=Neutral** `COMPONENT`: 878×56, horizontal, gap 0, padding 8/48/8/48, fixed×fixed
  - **Title row** `FRAME`: 113×22, horizontal, gap 8, padding 0/0/0/0, hug×hug
    - **Icon box** `FRAME`: 16×22, horizontal, gap 0, padding 0/0/0/0, fixed×fixed
      - **Icon** `INSTANCE`: 16×16, horizontal, gap 8, padding 0/0/0/0, fixed×fixed, instance of Icons (Name=info2)
    - **Title** `TEXT`: 89×22, hug×hug, "Status title", Noto Sans Bold 16px
  - **Close** `INSTANCE`: 40×40, horizontal, gap 8, padding 0/0/0/0, hug×hug, absolute, instance of Button In-Line Close (State=Default)

## Component tokens

From `status-notice.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `status-notice.base.close.height` | 40px |
| `status-notice.base.close.width` | 40px |
| `status-notice.base.root.background` | `{color.gray.600}` |
| `status-notice.base.root.border-radius` | `{radius.utility}` |
| `status-notice.base.root.height` | 56px |
| `status-notice.base.root.padding-bottom` | `{spacing.100}` |
| `status-notice.base.root.padding-left` | 48px |
| `status-notice.base.root.padding-right` | 48px |
| `status-notice.base.root.padding-top` | `{spacing.100}` |
| `status-notice.base.root.width` | 878px |
| `status-notice.base.title-row.gap` | `{spacing.100}` |
| `status-notice.base.title-row.icon-box.height` | 22px |
| `status-notice.base.title-row.icon-box.width` | 16px |
| `status-notice.base.title-row.icon-box.icon.height` | 16px |
| `status-notice.base.title-row.icon-box.icon.width` | 16px |
| `status-notice.base.title-row.title.font-family` | Noto Sans |
| `status-notice.base.title-row.title.font-size` | `{font.size.16}` |
| `status-notice.base.title-row.title.font-weight` | 700 |
| `status-notice.base.title-row.title.line-height` | 22px |
| `status-notice.priority-neutral.title-row.icon-box.icon.icon-color` | `{color.gray.min}` |
| `status-notice.priority-neutral.title-row.title.color` | `{color.gray.min}` |
| `status-notice.priority-confirmation.title-row.icon-box.icon.icon-color` | `{color.feedback.low-success}` |
| `status-notice.priority-confirmation.title-row.title.color` | `{color.gray.min}` |
| `status-notice.priority-low.title-row.icon-box.icon.icon-color` | `{color.feedback.medium}` |
| `status-notice.priority-low.title-row.title.color` | `{color.feedback.medium}` |
| `status-notice.priority-high.title-row.icon-box.icon.icon-color` | `{color.feedback.high-error}` |
| `status-notice.priority-high.title-row.title.color` | `{color.feedback.high-error}` |

## Behavior and breakpoints

No Size variant: only the width changes (column up to 878px; screen less 32px on narrow screens).

- **Panel:** `color/gray/600`, `radius/utility`, `shadow/lg`; padding 8px (`spacing/100`) top and bottom, 48px each side so the centered title never runs under the close; 56px tall.
- **Title:** Noto Sans Bold 16 / 22, centered; icon 16px in a 16 × 22 box, 8px before it. Colors and icons as the Message box: Neutral gray/min + info2, Confirmation gray/min + checkmark3 (low-success), Low feedback/medium + notification2, High feedback/high-error + yield-filled.
- **Close:** Button In-Line Close (40 × 40), 8px from the right edge.
- **Position:** fixed at the bottom of the screen, centered, 40px (`spacing/500`) above the bottom edge (plus the safe area), or 40px above the Mobile Adhesion ad when it shows. Fills the content column up to 878px; on narrow screens the screen less 16px each side.
- **Timer:** shows for max(6 s, 5 s + 50 ms × characters in the title); pauses while the pointer or focus is on it; fades out in 200ms (no fade with reduced motion).
- **Announced:** `role="status"` (`aria-live="polite"`); focus stays where it was.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **0**.


**Built from:** Icons ×4, Button In-Line Close ×4
Icon variants: `info2` ×1, `checkmark3` ×1, `notification2` ×1, `yield-filled` ×1.

## Production

Newsletter opt-out / opt-in confirmations (Unsubscribed, Resubscribed).

## Known issues

1. Production's Unsubscribed / Resubscribed bars are the old InLineMessage OptOut variants (green Resubscribed title, 4.35:1).
2. **Values not bound to a token** (literal in the component tokens): `base` root padding-left = 48px; `base` root padding-right = 48px; `base` title-row.title font-family = Noto Sans; `base` title-row.title font-weight = 700.

## Files

- `status-notice.tokens.json`: component tokens (DTCG 2025.10).
- `status-notice.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-09 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
