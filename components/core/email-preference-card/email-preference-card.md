---
name: Email Preference Card
slug: email-preference-card
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "Email Preference Card"
figma_node: "8111:28458"
component_key: 2e87388b3abe641a145ff4c7a7d92edc9dda7f1c
variants: 6
tokens: email-preference-card.tokens.json
skeleton: email-preference-card.html
exported: 2026-12-30
---

# Email Preference Card

> The list the reader's email came from: its picture, its name, and a Toggle Switch with its status under it.

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **New Components (proposal) | 2026.12.30**
- Component set: [`Email Preference Card` · 8111:28458](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28458) · key `2e87388b3abe641a145ff4c7a7d92edc9dda7f1c`
- Documentation frame: [Email Preference Card Container](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28805) · overview: [previews/email-preference-card--documentation.png](previews/email-preference-card--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Size | Desktop | Desktop, Mobile |
| Status | Subscribed | Subscribed, Unsubscribed, Paused |

| Other property | Type | Default |
|---|---|---|
| List name | text | Business and Real Estate and Sports Breaking News |
| Show pause button | boolean | False |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Desktop / Subscribed` | 544×64 | [8111:28314](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28314) | 1 | ![](previews/email-preference-card--desktop-subscribed.png) |
| `Desktop / Unsubscribed` | 544×64 | [8111:28338](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28338) | 0 | ![](previews/email-preference-card--desktop-unsubscribed.png) |
| `Desktop / Paused` | 544×64 | [8111:28362](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28362) | 0 | ![](previews/email-preference-card--desktop-paused.png) |
| `Mobile / Subscribed` | 290×84 | [8111:28386](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28386) | 1 | ![](previews/email-preference-card--mobile-subscribed.png) |
| `Mobile / Unsubscribed` | 290×84 | [8111:28410](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28410) | 0 | ![](previews/email-preference-card--mobile-unsubscribed.png) |
| `Mobile / Paused` | 290×84 | [8111:28434](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8111-28434) | 0 | ![](previews/email-preference-card--mobile-paused.png) |

## Anatomy

Default variant `Desktop / Subscribed` (hidden layers marked):

- **Size=Desktop, Status=Subscribed** `COMPONENT`: 544×64, vertical, gap 16, padding 0/0/0/0, fixed×hug
  - **List** `FRAME`: 544×64, horizontal, gap 16, padding 0/0/0/0, fill×hug
    - **Image column** `FRAME`: 96×64, vertical, gap 0, padding 0/0/0/0, hug×fill
      - **List image** `RECTANGLE`: 96×64, fixed×fixed
    - **List name** `TEXT`: 336×48, fill×hug, "Business and Real Estate and Sports Brea", Noto Sans Bold 18px
    - **Toggle and status** `FRAME`: 80×56, vertical, gap 0, padding 0/0/0/0, fixed×hug
      - **Toggle Switch** `INSTANCE`: 64×40, horizontal, gap 0, padding 8/8/8/8, fixed×fixed, instance of Toggle Switch (status=selected, inFocus=False, interaction=Default, icon=True)
      - **Status** `TEXT`: 80×16, fill×hug, "Subscribed", Noto Sans Regular 12px
  - **Button row** `FRAME`: 544×40, horizontal, gap 0, padding 0/0/0/0, fixed×hug, **hidden**
    - **Button Primary** `INSTANCE`: 323.75×40, vertical, gap 8, padding 0/8/0/8, fixed×hug, instance of Button Primary (Icon=None, State=Default, Breakpoint=Desktop, Width=Hug)

## Component tokens

From `email-preference-card.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `email-preference-card.size-desktop.list.gap` | `{spacing.200}` |
| `email-preference-card.size-desktop.list.min-height` | 64px |
| `email-preference-card.size-desktop.list.image-column.list-image.height` | 64px |
| `email-preference-card.size-desktop.list.image-column.list-image.width` | 96px |
| `email-preference-card.size-desktop.list.list-name.font-size` | `{font.size.18}` |
| `email-preference-card.size-desktop.root.width` | 544px |
| `email-preference-card.size-mobile.list.gap` | `{spacing.100}` |
| `email-preference-card.size-mobile.list.min-height` | 40px |
| `email-preference-card.size-mobile.list.image-column.list-image.height` | 40px |
| `email-preference-card.size-mobile.list.image-column.list-image.width` | 64px |
| `email-preference-card.size-mobile.list.list-name.font-size` | `{font.size.16}` |
| `email-preference-card.size-mobile.root.width` | 290px |
| `email-preference-card.base.list.image-column.list-image.border-radius` | `{radius.sm}` |
| `email-preference-card.base.list.list-name.color` | `{color.gray.min}` |
| `email-preference-card.base.list.list-name.font-family` | `{font.family.noto-sans}` |
| `email-preference-card.base.list.list-name.font-weight` | `{font.weight.bold}` |
| `email-preference-card.base.list.list-name.line-height` | 1.33 |
| `email-preference-card.base.list.toggle-and-status.width` | 80px |
| `email-preference-card.base.list.toggle-and-status.status.color` | `{color.gray.min}` |
| `email-preference-card.base.list.toggle-and-status.status.font-family` | `{font.family.noto-sans}` |
| `email-preference-card.base.list.toggle-and-status.status.font-size` | `{font.size.12}` |
| `email-preference-card.base.list.toggle-and-status.status.font-weight` | `{font.weight.regular}` |
| `email-preference-card.base.list.toggle-and-status.status.line-height` | 1.33 |
| `email-preference-card.base.list.toggle-and-status.toggle-switch.height` | 40px |
| `email-preference-card.base.list.toggle-and-status.toggle-switch.width` | 64px |

## Behavior and breakpoints

| Size value | Viewport |
|---|---|
| Desktop | Desktop, TabletH, TabletV |
| Mobile | Mobile, Fold |

*As on the single-use page template (Karl, 2026-12-23).*

- **Status:** Subscribed (switch on), Unsubscribed or Paused (switch off).
- **Picture:** 96x64 on Desktop, 64x40 on Mobile, cropped to fill, 4px corners (`radius/sm`).
- **Picture position:** its top lines up with the first line of the name. When the picture is taller than the name, the name is centered beside it. The switch is always centered (Karl, 2026-12-30).
- **Name:** Noto Sans Bold 18 on Desktop, 16 on Mobile, line height 133%, `color/gray/min`.
- **Status text:** Noto Sans Regular 12, line height 133%, `color/gray/min`, centered under the switch in a fixed 80px column, so the name doesn't re-wrap when the status changes.
- **Gaps:** 16px (`spacing/200`) on Desktop, 8px (`spacing/100`) on Mobile.
- **Pause button** (Show pause button, future): Button Primary, hugging its label, centered, 16px (`spacing/200`) under the list. "[Timeframe]" is a placeholder.
- **No border or padding:** it sits inside a card.
- **Contrast (WCAG AA):** name and status 18.42:1 on white.
- **Used in:** Email Opt-Out, every screen that shows the email's list.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).
- The list name is the switch's `label`; the status is linked with `aria-describedby`.
- The picture is decorative (`alt=""`).

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **2**.


**Built from:** Toggle Switch ×6

## Production

Not in production yet: new 2026-12-30 (Karl).

## Known issues

1. Not in production yet: new 2026-12-30 (Karl).

## Files

- `email-preference-card.tokens.json`: component tokens (DTCG 2025.10).
- `email-preference-card.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-30 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
