---
name: Regiwall
slug: regiwall
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "Regiwall"
figma_node: "7654:18867"
component_key: 246fb1c6f25456ffab02434eada3fcf23950919d
variants: 5
tokens: regiwall.tokens.json
skeleton: regiwall.html
exported: 2026-12-18
---

# Regiwall

> The registration wall (regwall) inline in an article: a card with "Thanks for reading!", a subtext, the email field, "Or continue with:" and the icon-only social sign-in buttons, and the Subscribe button. Breakpoint = Narrow Mobile, Mobile, Tablet Vertical, Tablet Horizontal, Desktop; each variant is a whole screen with a placeholder paragraph above the card. Context only (Karl, 2026-12-08): these screens are here to show the circular social sign-in buttons in the existing regwall; the regwall design itself isn't part of the system work for now, so its known issues are noted, not worked.

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **In-Line Content Containers | 2026.01.02**
- Component set: [`Regiwall` · 7654:18867](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-18867) · key `246fb1c6f25456ffab02434eada3fcf23950919d`
- Documentation frame: [Regiwall](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-26981) · overview: [previews/regiwall--documentation.png](previews/regiwall--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Breakpoint | Narrow Mobile | Desktop, Mobile, Tablet Horizontal, Tablet Vertical, Narrow Mobile |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Desktop` | 1280×960 | [7654:18988](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-18988) | 0 | ![](previews/regiwall--desktop.png) |
| `Mobile` | 360×800 | [7654:18898](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-18898) | 1 | ![](previews/regiwall--mobile.png) |
| `Tablet Horizontal` | 1024×768 | [7654:18958](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-18958) | 0 | ![](previews/regiwall--tablet-horizontal.png) |
| `Tablet Vertical` | 768×1024 | [7654:18928](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-18928) | 0 | ![](previews/regiwall--tablet-vertical.png) |
| `Narrow Mobile` | 340×882 | [7654:18868](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-18868) | 0 | ![](previews/regiwall--narrow-mobile.png) |

## Anatomy

Default variant `Desktop` (hidden layers marked):

- **Breakpoint=Desktop** `COMPONENT`: 1280×960, vertical, gap 20, padding 24/0/24/0, fixed×fixed
  - **This is placeholder article body copy simulating the paragraph directly above the Regiwall prompt.** `TEXT`: 640×46, fixed×hug, "This is placeholder article body copy si", Noto Serif Regular 17px
  - **Regiwall Card** `FRAME`: 640×446, vertical, gap 24, padding 32/40/32/40, fixed×hug
    - **Text Block** `FRAME`: 558×69, vertical, gap 8, padding 0/0/0/0, fill×hug
      - **Thanks for reading!** `TEXT`: 558×38, fill×hug, "Thanks for reading!", Noto Serif Bold 28px
      - **Unlock this story by subscribing to our newsletter.** `TEXT`: 558×23, fill×hug, "Unlock this story by subscribing to our ", Noto Serif Regular 17px
    - **Form Group** `FRAME`: 558×103, vertical, gap 8, padding 0/0/0/0, fill×hug
      - **Email field** `INSTANCE`: 558×103, vertical, gap 0, padding 0/0/0/0, fill×hug, instance of Form Field (Size=Desktop, State=Blank)
    - **or** `FRAME`: 558×32, horizontal, gap 8, padding 8/0/8/0, fill×hug
      - **Line 3** `LINE`: 222×0, fill×fixed
      - **Or continue with:** `TEXT`: 98×16, hug×hug, "Or continue with:", Noto Sans Regular 12px
      - **Line 1** `LINE`: 222×0, fill×fixed
    - **Social Login Buttons** `INSTANCE`: 558×40, horizontal, gap 0, padding 0/0/0/0, fill×hug, instance of Social Login Buttons (Layout=Icons only)
    - **Button Row** `FRAME`: 558×40, horizontal, gap 0, padding 0/0/0/0, fill×hug
      - **Subscribe (Button Primary)** `INSTANCE`: 124×40, vertical, gap 8, padding 0/8/0/8, hug×hug, instance of Button Primary (Icon=None, State=Default, Breakpoint=Desktop)

## Component tokens

From `regiwall.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `regiwall.base.regiwall-card.background` | #ffffff |
| `regiwall.base.regiwall-card.border-color` | #d0d0d0 |
| `regiwall.base.regiwall-card.border-radius` | 4px |
| `regiwall.base.regiwall-card.border-style` | solid |
| `regiwall.base.regiwall-card.border-width` | 1px |
| `regiwall.base.regiwall-card.button-row.subscribe-button-primary.height` | 40px |
| `regiwall.base.regiwall-card.form-group.email-field.icon-color` | `{color.gray.min}` |
| `regiwall.base.regiwall-card.or.gap` | 8px |
| `regiwall.base.regiwall-card.or.padding-bottom` | 8px |
| `regiwall.base.regiwall-card.or.padding-top` | 8px |
| `regiwall.base.regiwall-card.or.line-1.border-color` | `{color.gray.500}` |
| `regiwall.base.regiwall-card.or.line-1.border-style` | solid |
| `regiwall.base.regiwall-card.or.line-1.border-width` | 1px |
| `regiwall.base.regiwall-card.or.line-1.height` | 0px |
| `regiwall.base.regiwall-card.or.line-3.border-color` | `{color.gray.500}` |
| `regiwall.base.regiwall-card.or.line-3.border-style` | solid |
| `regiwall.base.regiwall-card.or.line-3.border-width` | 1px |
| `regiwall.base.regiwall-card.or.line-3.height` | 0px |
| `regiwall.base.regiwall-card.or.or-continue-with.color` | `{color.gray.min}` |
| `regiwall.base.regiwall-card.or.or-continue-with.font-family` | Noto Sans |
| `regiwall.base.regiwall-card.or.or-continue-with.font-weight` | 400 |
| `regiwall.base.regiwall-card.social-login-buttons.height` | 40px |
| `regiwall.base.regiwall-card.text-block.thanks-for-reading.color` | #1f1e1c |
| `regiwall.base.regiwall-card.text-block.thanks-for-reading.font-family` | Noto Serif |
| `regiwall.base.regiwall-card.text-block.thanks-for-reading.font-weight` | 700 |
| `regiwall.base.regiwall-card.text-block.unlock-this-story-by-subscribing-to-our-newsletter.color` | #1f1e1c |
| `regiwall.base.regiwall-card.text-block.unlock-this-story-by-subscribing-to-our-newsletter.font-family` | Noto Serif |
| `regiwall.base.regiwall-card.text-block.unlock-this-story-by-subscribing-to-our-newsletter.font-weight` | 400 |
| `regiwall.base.root.background` | #ffffff |
| `regiwall.base.root.padding-bottom` | 24px |
| `regiwall.base.root.padding-top` | 24px |
| `regiwall.base.this-is-placeholder-article-body-copy-simulating-the-paragraph-directly-above-the-regiwall-prompt.color` | #3a3a3a |
| `regiwall.base.this-is-placeholder-article-body-copy-simulating-the-paragraph-directly-above-the-regiwall-prompt.font-family` | Noto Serif |
| `regiwall.base.this-is-placeholder-article-body-copy-simulating-the-paragraph-directly-above-the-regiwall-prompt.font-weight` | 400 |
| `regiwall.breakpoint-desktop.regiwall-card.gap` | 24px |
| `regiwall.breakpoint-desktop.regiwall-card.padding-bottom` | 32px |
| `regiwall.breakpoint-desktop.regiwall-card.padding-left` | 40px |
| `regiwall.breakpoint-desktop.regiwall-card.padding-right` | 40px |
| `regiwall.breakpoint-desktop.regiwall-card.padding-top` | 32px |
| `regiwall.breakpoint-desktop.regiwall-card.width` | 640px |
| `regiwall.breakpoint-desktop.regiwall-card.button-row.subscribe-button-primary.width` | 124px |
| `regiwall.breakpoint-desktop.regiwall-card.form-group.email-field.height` | 103px |
| `regiwall.breakpoint-desktop.regiwall-card.form-group.email-field.width` | 558px |
| `regiwall.breakpoint-desktop.regiwall-card.or.or-continue-with.font-size` | 12px |
| `regiwall.breakpoint-desktop.regiwall-card.social-login-buttons.width` | 558px |
| `regiwall.breakpoint-desktop.regiwall-card.text-block.gap` | 8px |
| `regiwall.breakpoint-desktop.regiwall-card.text-block.thanks-for-reading.font-size` | 28px |
| `regiwall.breakpoint-desktop.regiwall-card.text-block.unlock-this-story-by-subscribing-to-our-newsletter.font-size` | 17px |
| `regiwall.breakpoint-desktop.root.gap` | 20px |
| `regiwall.breakpoint-desktop.root.height` | 960px |
| `regiwall.breakpoint-desktop.root.width` | 1280px |
| `regiwall.breakpoint-desktop.this-is-placeholder-article-body-copy-simulating-the-paragraph-directly-above-the-regiwall-prompt.font-size` | 17px |
| `regiwall.breakpoint-mobile.regiwall-card.gap` | 22px |
| `regiwall.breakpoint-mobile.regiwall-card.padding-bottom` | 24px |
| `regiwall.breakpoint-mobile.regiwall-card.padding-left` | 28px |
| `regiwall.breakpoint-mobile.regiwall-card.padding-right` | 28px |
| `regiwall.breakpoint-mobile.regiwall-card.padding-top` | 24px |
| `regiwall.breakpoint-mobile.regiwall-card.width` | 320px |
| `regiwall.breakpoint-mobile.regiwall-card.button-row.subscribe-button-primary.width` | 124px |
| `regiwall.breakpoint-mobile.regiwall-card.form-group.email-field.height` | 81px |
| `regiwall.breakpoint-mobile.regiwall-card.form-group.email-field.width` | 262px |
| `regiwall.breakpoint-mobile.regiwall-card.or.or-continue-with.font-size` | `{font.size.14}` |
| `regiwall.breakpoint-mobile.regiwall-card.social-login-buttons.width` | 262px |
| `regiwall.breakpoint-mobile.regiwall-card.text-block.gap` | 8px |
| `regiwall.breakpoint-mobile.regiwall-card.text-block.thanks-for-reading.font-size` | 24px |
| `regiwall.breakpoint-mobile.regiwall-card.text-block.unlock-this-story-by-subscribing-to-our-newsletter.font-size` | 16px |
| `regiwall.breakpoint-mobile.root.gap` | 18px |
| `regiwall.breakpoint-mobile.root.height` | 800px |
| `regiwall.breakpoint-mobile.root.width` | 360px |
| `regiwall.breakpoint-mobile.this-is-placeholder-article-body-copy-simulating-the-paragraph-directly-above-the-regiwall-prompt.font-size` | 16px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.gap` | 24px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.padding-bottom` | 32px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.padding-left` | 40px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.padding-right` | 40px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.padding-top` | 32px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.width` | 600px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.button-row.subscribe-button-primary.width` | 124px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.form-group.email-field.height` | 103px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.form-group.email-field.width` | 518px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.or.or-continue-with.font-size` | 12px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.social-login-buttons.width` | 518px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.text-block.gap` | 8px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.text-block.thanks-for-reading.font-size` | 26px |
| `regiwall.breakpoint-tablet-horizontal.regiwall-card.text-block.unlock-this-story-by-subscribing-to-our-newsletter.font-size` | 17px |
| `regiwall.breakpoint-tablet-horizontal.root.gap` | 20px |
| `regiwall.breakpoint-tablet-horizontal.root.height` | 768px |
| `regiwall.breakpoint-tablet-horizontal.root.width` | 1024px |
| `regiwall.breakpoint-tablet-horizontal.this-is-placeholder-article-body-copy-simulating-the-paragraph-directly-above-the-regiwall-prompt.font-size` | 17px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.gap` | 24px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.padding-bottom` | 28px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.padding-left` | 32px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.padding-right` | 32px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.padding-top` | 28px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.width` | 720px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.button-row.subscribe-button-primary.width` | 124px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.form-group.email-field.height` | 103px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.form-group.email-field.width` | 654px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.or.or-continue-with.font-size` | 12px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.social-login-buttons.width` | 654px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.text-block.gap` | 8px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.text-block.thanks-for-reading.font-size` | 26px |
| `regiwall.breakpoint-tablet-vertical.regiwall-card.text-block.unlock-this-story-by-subscribing-to-our-newsletter.font-size` | 16px |
| `regiwall.breakpoint-tablet-vertical.root.gap` | 20px |
| `regiwall.breakpoint-tablet-vertical.root.height` | 1024px |
| `regiwall.breakpoint-tablet-vertical.root.width` | 768px |
| `regiwall.breakpoint-tablet-vertical.this-is-placeholder-article-body-copy-simulating-the-paragraph-directly-above-the-regiwall-prompt.font-size` | 16px |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.gap` | 20px |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.padding-bottom` | 20px |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.padding-left` | 20px |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.padding-right` | 20px |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.padding-top` | 20px |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.width` | 308px |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.button-row.subscribe-button-primary.width` | 266px |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.form-group.email-field.height` | 81px |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.form-group.email-field.width` | 266px |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.or.or-continue-with.font-size` | `{font.size.14}` |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.social-login-buttons.width` | 266px |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.text-block.gap` | 6px |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.text-block.thanks-for-reading.font-size` | 20px |
| `regiwall.breakpoint-narrow-mobile.regiwall-card.text-block.unlock-this-story-by-subscribing-to-our-newsletter.font-size` | 15px |
| `regiwall.breakpoint-narrow-mobile.root.gap` | 16px |
| `regiwall.breakpoint-narrow-mobile.root.height` | 882px |
| `regiwall.breakpoint-narrow-mobile.root.width` | 340px |
| `regiwall.breakpoint-narrow-mobile.this-is-placeholder-article-body-copy-simulating-the-paragraph-directly-above-the-regiwall-prompt.font-size` | 15px |

## Behavior and breakpoints

| Breakpoint | Screen |
|---|---|
| Narrow Mobile | 340 |
| Mobile | 360 |
| Tablet Vertical | 768 |
| Tablet Horizontal | 1024 |
| Desktop | 1280 |

*Screen widths are the Figma frame widths (MNG Device breakpoints); production breakpoints not checked.*

- **Card:** white, 1px #D0D0D0 border, 4px corners, drop shadow blur 8px, offset 0 / 2px, #000000 at 15%. Padding and gaps by breakpoint: Narrow Mobile 20px / 20px, Mobile 28 × 24px / 22px, Tablet Vertical 32 × 28px / 24px, Tablet Horizontal and Desktop 40 × 32px / 24px. Card width: the column (308, 320, 720px), 600px on Tablet Horizontal, 640px on Desktop.
- **Text:** "Thanks for reading!" Noto Serif Bold 20 / 24 / 26 / 26 / 28px; "Unlock this story by subscribing to our newsletter." Noto Serif Regular 15 / 16 / 16 / 17 / 17px; both #1F1E1C. The article placeholder above it is Noto Serif Regular in #3A3A3A.
- **Email field:** Form Field, Size = Mobile (State = Blank), label "email address".
- **"Or continue with:"** a divider row (lines in `color/gray/500`): Noto Sans Regular 14px (`font/size/14`) on Narrow Mobile and Mobile (no 12px text on mobile, 2026-12-07), 12px on Tablet and Desktop; then Social Login Buttons, Layout = Icons only.
- **Subscribe:** Button Primary (Icon None, Default; Mobile on phones, Desktop on tablets and desktop): fills the card on Narrow Mobile, hugs and is centered on the other breakpoints.
- **Share buttons** aren't part of the Regiwall: they belong to the Article Page (WordPress Elements SocialButtons), placed outside it (Karl, 2026-12-07).
- **Keyboard:** not a modal; the page itself scrolls so the field and the Subscribe button sit above the keyboard with 16px to spare (`scroll-margin-bottom` on the field, or `scrollIntoView` on the button row).

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).
- The icon-only Apple, Facebook and Google buttons are read as "Continue with Apple", "Continue with Facebook", "Continue with Google" (`aria-label`); the logos are decorative.
- The email field has a visible label ("email address"); `type="email" autocomplete="email" enterkeyhint="go"`.

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **1**.

Placed on pages: Embedded Login | 2026.11.20 ×1.

**Built from:** Form Field ×5, Social Login Buttons ×5, Button Primary ×5

## Production

Inline in articles (the regwall). Not checked against production for this export.

## Known issues

1. Raw values: the card border, shadow, paddings and gaps (20, 22, 28px: off the 4 / 8 grid) and the text colors and sizes (15, 17, 26px) aren't tokens; not checked against production or the 4 / 8 grid yet.
2. The Figma description still says the Subscribe button is the Orange County Register teal (#007580); it is Button Primary, `color/theme/primary`.
3. **Values not bound to a token** (literal in the component tokens): `base` regiwall-card background = #ffffff; `base` regiwall-card border-color = #d0d0d0; `base` regiwall-card border-radius = 4px; `breakpoint-desktop` regiwall-card gap = 24px; `breakpoint-mobile` regiwall-card gap = 22px; `breakpoint-tablet-horizontal` regiwall-card gap = 24px; `breakpoint-tablet-vertical` regiwall-card gap = 24px; `breakpoint-narrow-mobile` regiwall-card gap = 20px; `breakpoint-desktop` regiwall-card padding-bottom = 32px; `breakpoint-mobile` regiwall-card padding-bottom = 24px; `breakpoint-tablet-horizontal` regiwall-card padding-bottom = 32px; `breakpoint-tablet-vertical` regiwall-card padding-bottom = 28px; and 61 more.

## Files

- `regiwall.tokens.json`: component tokens (DTCG 2025.10).
- `regiwall.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-18 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
