---
name: Body
slug: body
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "Body"
figma_node: "7654:675"
component_key: c30d9a35e396b372598791867ffe74d6201c4e4e
variants: 10
tokens: body.tokens.json
skeleton: body.html
exported: 2026-12-18
---

# Body

> The Embedded Login panel body, the only part of the panel that scrolls. Content = Log In, Register, Social One Tap, a password reset step (Reset 1 Email · Link, Reset 1 Email · Code, Reset 2 Link sent, Reset 3 New password, Reset 4 Password updated, Reset Alt Enter code) or Loading (the panel loading screen). Properties: Show error banner, Show scroll indicator, Message (Loading). Its component lives on the Modal Panels page (moved from Embedded Login, Karl, 2026-12-09); the Embedded Login page shows it assembled.

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **Modal Panels | 2026.11.10**
- Component set: [`Body` · 7654:675](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-675) · key `c30d9a35e396b372598791867ffe74d6201c4e4e`
- Documentation frame: [Body Container](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7852-25425) · overview: [previews/body--documentation.png](previews/body--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Content | Log In | Log In, Register, Social One Tap, Reset 1 Email · Link, Reset 1 Email · Code, Reset 2 Link sent, Reset 3 New password, Reset 4 Password updated, Reset Alt Enter code, Loading |

| Other property | Type | Default |
|---|---|---|
| Show error banner | boolean | False |
| Show scroll indicator | boolean | False |
| Message | text | Getting your subscription status |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Log In` | 324×500 | [7654:676](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-676) | 12 | ![](previews/body--log-in.png) |
| `Register` | 324×586 | [7654:693](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-693) | 8 | ![](previews/body--register.png) |
| `Social One Tap` | 324×171 | [7654:708](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-708) | 6 | ![](previews/body--social-one-tap.png) |
| `Reset 1 Email · Link` | 324×240 | [7654:717](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-717) | 1 | ![](previews/body--reset-1-email-link.png) |
| `Reset 1 Email · Code` | 324×240 | [7654:761](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-761) | 1 | ![](previews/body--reset-1-email-code.png) |
| `Reset 2 Link sent` | 324×331 | [7654:725](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-725) | 1 | ![](previews/body--reset-2-link-sent.png) |
| `Reset 3 New password` | 324×344 | [7654:737](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-737) | 1 | ![](previews/body--reset-3-new-password.png) |
| `Reset 4 Password updated` | 324×179 | [7654:753](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-753) | 1 | ![](previews/body--reset-4-password-updated.png) |
| `Reset Alt Enter code` | 324×514 | [7654:769](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-769) | 1 | ![](previews/body--reset-alt-enter-code.png) |
| `Loading` | 324×324 | [7686:25912](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7686-25912) | 7 | ![](previews/body--loading.png) |

## Anatomy

Default variant `Log In` (hidden layers marked):

- **Content=Log In** `COMPONENT`: 324×500, vertical, gap 16, padding 16/16/16/16, fixed×hug
  - **Heading** `FRAME`: 292×35, horizontal, gap 8, padding 8/0/8/0, fill×hug
    - **Line 3** `LINE`: 52.5×0, fill×fixed
    - **To continue, please log in.** `TEXT`: 171×19, hug×hug, "To continue, please log in.", Noto Sans Regular 14px
    - **Line 1** `LINE`: 52.5×0, fill×fixed
  - **Social Login Buttons** `INSTANCE`: 292×136, vertical, gap 8, padding 0/0/0/0, fill×hug, instance of Social Login Buttons (Layout=Full width)
  - **OR divider** `FRAME`: 292×35, horizontal, gap 8, padding 8/0/8/0, fill×hug
    - **Line 3** `LINE`: 128×0, fill×fixed
    - **OR** `TEXT`: 20×19, hug×hug, "OR", Noto Sans Regular 14px
    - **Line 1** `LINE`: 128×0, fill×fixed
  - **Message box · error** `INSTANCE`: 292×151, vertical, gap 0, padding 0/0/0/0, fixed×hug, instance of Message box (Priority=High, Placement=Modal, Size=Mobile, Message style=Regular), **hidden**
  - **Fields** `FRAME`: 292×214, vertical, gap 14, padding 0/0/0/0, fill×hug
    - **Email field** `INSTANCE`: 292×81, vertical, gap 0, padding 0/0/0/0, fill×hug, instance of Form Field (Size=Mobile, State=Blank)
    - **Password + Reset link** `FRAME`: 292×119, vertical, gap 0, padding 0/0/0/0, fill×hug
      - **Password field** `INSTANCE`: 292×81, vertical, gap 0, padding 0/0/0/0, fill×hug, instance of Form Field (Size=Mobile, State=Blank)
      - **Reset Password link** `INSTANCE`: 138×38, horizontal, gap 8, padding 8/8/8/8, hug×hug, instance of Button Linkstyle (Icon=None, Style=1 Row, State=Default)
  - **Scroll indicator** `INSTANCE`: 4×492, vertical, gap 0, padding 0/0/0/0, fixed×fixed, absolute, instance of Scroll indicator (Position=Top), **hidden**

## Component tokens

From `body.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `body.content-reset-3-new-password.account-email.color` | `{color.gray.min}` |
| `body.content-reset-3-new-password.account-email.font-family` | Noto Sans |
| `body.content-reset-3-new-password.account-email.font-size` | 14px |
| `body.content-reset-3-new-password.account-email.font-weight` | 400 |
| `body.content-reset-3-new-password.account-email.line-height` | 1.4 |
| `body.content-reset-3-new-password.heading-create-a-new-password.gap` | 8px |
| `body.content-reset-3-new-password.heading-create-a-new-password.padding-bottom` | 8px |
| `body.content-reset-3-new-password.heading-create-a-new-password.padding-top` | 8px |
| `body.content-reset-3-new-password.heading-create-a-new-password.create-a-new-password.color` | `{color.gray.min}` |
| `body.content-reset-3-new-password.heading-create-a-new-password.create-a-new-password.font-family` | Noto Sans |
| `body.content-reset-3-new-password.heading-create-a-new-password.create-a-new-password.font-size` | `{font.size.14}` |
| `body.content-reset-3-new-password.heading-create-a-new-password.create-a-new-password.font-weight` | 400 |
| `body.content-reset-3-new-password.heading-create-a-new-password.line-1.border-color` | `{color.gray.500}` |
| `body.content-reset-3-new-password.heading-create-a-new-password.line-1.border-style` | solid |
| `body.content-reset-3-new-password.heading-create-a-new-password.line-1.border-width` | 1px |
| `body.content-reset-3-new-password.heading-create-a-new-password.line-1.height` | 0px |
| `body.content-reset-3-new-password.heading-create-a-new-password.line-3.border-color` | `{color.gray.500}` |
| `body.content-reset-3-new-password.heading-create-a-new-password.line-3.border-style` | solid |
| `body.content-reset-3-new-password.heading-create-a-new-password.line-3.border-width` | 1px |
| `body.content-reset-3-new-password.heading-create-a-new-password.line-3.height` | 0px |
| `body.content-reset-3-new-password.password-assembly.height` | 205px |
| `body.content-reset-3-new-password.password-assembly.icon-color` | `{color.gray.min}` |
| `body.content-reset-3-new-password.password-assembly.width` | 292px |
| `body.content-reset-3-new-password.root.gap` | 16px |
| `body.content-reset-3-new-password.root.padding-bottom` | 16px |
| `body.content-reset-3-new-password.root.padding-left` | 16px |
| `body.content-reset-3-new-password.root.padding-right` | 16px |
| `body.content-reset-3-new-password.root.padding-top` | 16px |
| `body.content-reset-alt-enter-code.code-buttons-verify-code-tertiary-button-resend-link.gap` | 8px |
| `body.content-reset-alt-enter-code.code-buttons-verify-code-tertiary-button-resend-link.button-tertiary-verify-code-fallback-code-submits-on-the-6th-digit.height` | 40px |
| `body.content-reset-alt-enter-code.code-buttons-verify-code-tertiary-button-resend-link.button-tertiary-verify-code-fallback-code-submits-on-the-6th-digit.width` | 292px |
| `body.content-reset-alt-enter-code.code-buttons-verify-code-tertiary-button-resend-link.link-resend-code-countdown-0-59-then-resend-code.height` | 38px |
| `body.content-reset-alt-enter-code.code-buttons-verify-code-tertiary-button-resend-link.link-resend-code-countdown-0-59-then-resend-code.width` | 160px |
| `body.content-reset-alt-enter-code.root.gap` | 16px |
| `body.content-reset-alt-enter-code.root.padding-bottom` | 16px |
| `body.content-reset-alt-enter-code.root.padding-left` | 16px |
| `body.content-reset-alt-enter-code.root.padding-right` | 16px |
| `body.content-reset-alt-enter-code.root.padding-top` | 16px |
| `body.content-reset-alt-enter-code.verification-code.height` | 119px |
| `body.content-reset-alt-enter-code.verification-code.icon-color` | `{color.gray.black}` |
| `body.content-reset-alt-enter-code.verification-code.width` | 236px |
| `body.content-reset-4-password-updated.done-text.color` | `{color.gray.min}` |
| `body.content-reset-4-password-updated.done-text.font-family` | Noto Sans |
| `body.content-reset-4-password-updated.done-text.font-size` | 14px |
| `body.content-reset-4-password-updated.done-text.font-weight` | 400 |
| `body.content-reset-4-password-updated.done-text.line-height` | 1.4 |
| `body.content-reset-4-password-updated.heading-password-updated.gap` | 8px |
| `body.content-reset-4-password-updated.heading-password-updated.padding-bottom` | 8px |
| `body.content-reset-4-password-updated.heading-password-updated.padding-top` | 8px |
| `body.content-reset-4-password-updated.heading-password-updated.line-1.border-color` | `{color.gray.500}` |
| `body.content-reset-4-password-updated.heading-password-updated.line-1.border-style` | solid |
| `body.content-reset-4-password-updated.heading-password-updated.line-1.border-width` | 1px |
| `body.content-reset-4-password-updated.heading-password-updated.line-1.height` | 0px |
| `body.content-reset-4-password-updated.heading-password-updated.line-3.border-color` | `{color.gray.500}` |
| `body.content-reset-4-password-updated.heading-password-updated.line-3.border-style` | solid |
| `body.content-reset-4-password-updated.heading-password-updated.line-3.border-width` | 1px |
| `body.content-reset-4-password-updated.heading-password-updated.line-3.height` | 0px |
| `body.content-reset-4-password-updated.heading-password-updated.password-updated.color` | `{color.gray.min}` |
| `body.content-reset-4-password-updated.heading-password-updated.password-updated.font-family` | Noto Sans |
| `body.content-reset-4-password-updated.heading-password-updated.password-updated.font-size` | `{font.size.14}` |
| `body.content-reset-4-password-updated.heading-password-updated.password-updated.font-weight` | 400 |
| `body.content-reset-4-password-updated.next-step.color` | `{color.gray.min}` |
| `body.content-reset-4-password-updated.next-step.font-family` | Noto Sans |
| `body.content-reset-4-password-updated.next-step.font-size` | 14px |
| `body.content-reset-4-password-updated.next-step.font-weight` | 400 |
| `body.content-reset-4-password-updated.next-step.line-height` | 1.4 |
| `body.content-reset-4-password-updated.root.gap` | 16px |
| `body.content-reset-4-password-updated.root.padding-bottom` | 16px |
| `body.content-reset-4-password-updated.root.padding-left` | 16px |
| `body.content-reset-4-password-updated.root.padding-right` | 16px |
| `body.content-reset-4-password-updated.root.padding-top` | 16px |
| `body.base.email-field.height` | 81px |
| `body.base.email-field.icon-color` | `{color.gray.min}` |
| `body.base.email-field.width` | 292px |
| `body.base.fields.gap` | 14px |
| `body.base.fields.email-field.height` | 81px |
| `body.base.fields.email-field.icon-color` | `{color.gray.min}` |
| `body.base.fields.email-field.width` | 292px |
| `body.base.heading.gap` | 8px |
| `body.base.heading.padding-bottom` | 8px |
| `body.base.heading.padding-top` | 8px |
| `body.base.heading.line-1.border-color` | `{color.gray.500}` |
| `body.base.heading.line-1.border-style` | solid |
| `body.base.heading.line-1.border-width` | 1px |
| `body.base.heading.line-1.height` | 0px |
| `body.base.heading.line-3.border-color` | `{color.gray.500}` |
| `body.base.heading.line-3.border-style` | solid |
| `body.base.heading.line-3.border-width` | 1px |
| `body.base.heading.line-3.height` | 0px |
| `body.base.heading-check-your-email.gap` | 8px |
| `body.base.heading-check-your-email.padding-bottom` | 8px |
| `body.base.heading-check-your-email.padding-top` | 8px |
| `body.base.heading-check-your-email.check-your-email.color` | `{color.gray.min}` |
| `body.base.heading-check-your-email.check-your-email.font-family` | Noto Sans |
| `body.base.heading-check-your-email.check-your-email.font-size` | `{font.size.14}` |
| `body.base.heading-check-your-email.check-your-email.font-weight` | 400 |
| `body.base.heading-check-your-email.line-1.border-color` | `{color.gray.500}` |
| `body.base.heading-check-your-email.line-1.border-style` | solid |
| `body.base.heading-check-your-email.line-1.border-width` | 1px |
| `body.base.heading-check-your-email.line-1.height` | 0px |
| `body.base.heading-check-your-email.line-3.border-color` | `{color.gray.500}` |
| `body.base.heading-check-your-email.line-3.border-style` | solid |
| `body.base.heading-check-your-email.line-3.border-width` | 1px |
| `body.base.heading-check-your-email.line-3.height` | 0px |
| `body.base.heading-reset-your-password.gap` | 8px |
| `body.base.heading-reset-your-password.padding-bottom` | 8px |
| `body.base.heading-reset-your-password.padding-top` | 8px |
| `body.base.heading-reset-your-password.line-1.border-color` | `{color.gray.500}` |
| `body.base.heading-reset-your-password.line-1.border-style` | solid |
| `body.base.heading-reset-your-password.line-1.border-width` | 1px |
| `body.base.heading-reset-your-password.line-1.height` | 0px |
| `body.base.heading-reset-your-password.line-3.border-color` | `{color.gray.500}` |
| `body.base.heading-reset-your-password.line-3.border-style` | solid |
| `body.base.heading-reset-your-password.line-3.border-width` | 1px |
| `body.base.heading-reset-your-password.line-3.height` | 0px |
| `body.base.heading-reset-your-password.reset-your-password.color` | `{color.gray.min}` |
| `body.base.heading-reset-your-password.reset-your-password.font-family` | Noto Sans |
| `body.base.heading-reset-your-password.reset-your-password.font-size` | `{font.size.14}` |
| `body.base.heading-reset-your-password.reset-your-password.font-weight` | 400 |
| `body.base.help.color` | `{color.gray.min}` |
| `body.base.help.font-family` | Noto Sans |
| `body.base.help.font-size` | `{font.size.14}` |
| `body.base.help.font-weight` | 400 |
| `body.base.help.line-height` | 1.4 |
| `body.base.intro.color` | `{color.gray.min}` |
| `body.base.intro.font-family` | Noto Sans |
| `body.base.intro.font-size` | 14px |
| `body.base.intro.font-weight` | 400 |
| `body.base.intro.line-height` | 1.4 |
| `body.base.or-divider.gap` | 8px |
| `body.base.or-divider.padding-bottom` | 8px |
| `body.base.or-divider.padding-top` | 8px |
| `body.base.or-divider.line-1.border-color` | `{color.gray.500}` |
| `body.base.or-divider.line-1.border-style` | solid |
| `body.base.or-divider.line-1.border-width` | 1px |
| `body.base.or-divider.line-1.height` | 0px |
| `body.base.or-divider.line-3.border-color` | `{color.gray.500}` |
| `body.base.or-divider.line-3.border-style` | solid |
| `body.base.or-divider.line-3.border-width` | 1px |
| `body.base.or-divider.line-3.height` | 0px |
| `body.base.or-divider.or.color` | `{color.gray.min}` |
| `body.base.or-divider.or.font-family` | Noto Sans |
| `body.base.or-divider.or.font-size` | `{font.size.14}` |
| `body.base.or-divider.or.font-weight` | 400 |
| `body.base.root.width` | 324px |
| `body.base.sent-to.link-change-email.height` | 38px |
| `body.base.sent-to.link-change-email.width` | 119px |
| `body.base.sent-to.sent-to-text.color` | `{color.gray.min}` |
| `body.base.sent-to.sent-to-text.font-family` | Noto Sans |
| `body.base.sent-to.sent-to-text.font-size` | 14px |
| `body.base.sent-to.sent-to-text.font-weight` | 400 |
| `body.base.sent-to.sent-to-text.line-height` | 1.4 |
| `body.base.social-login-buttons.height` | 136px |
| `body.base.social-login-buttons.width` | 292px |
| `body.content-register.fields.password-assembly.height` | 205px |
| `body.content-register.fields.password-assembly.icon-color` | `{color.gray.min}` |
| `body.content-register.fields.password-assembly.width` | 292px |
| `body.content-register.heading.create-a-login.color` | `{color.gray.min}` |
| `body.content-register.heading.create-a-login.font-family` | Noto Sans |
| `body.content-register.heading.create-a-login.font-size` | `{font.size.14}` |
| `body.content-register.heading.create-a-login.font-weight` | 400 |
| `body.content-register.root.gap` | 16px |
| `body.content-register.root.padding-bottom` | 16px |
| `body.content-register.root.padding-left` | 16px |
| `body.content-register.root.padding-right` | 16px |
| `body.content-register.root.padding-top` | 16px |
| `body.content-log-in.fields.password-reset-link.password-field.height` | 81px |
| `body.content-log-in.fields.password-reset-link.password-field.icon-color` | `{color.gray.min}` |
| `body.content-log-in.fields.password-reset-link.password-field.width` | 292px |
| `body.content-log-in.fields.password-reset-link.reset-password-link.height` | 38px |
| `body.content-log-in.fields.password-reset-link.reset-password-link.width` | 138px |
| `body.content-log-in.heading.to-continue-please-log-in.color` | `{color.gray.min}` |
| `body.content-log-in.heading.to-continue-please-log-in.font-family` | Noto Sans |
| `body.content-log-in.heading.to-continue-please-log-in.font-size` | `{font.size.14}` |
| `body.content-log-in.heading.to-continue-please-log-in.font-weight` | 400 |
| `body.content-log-in.root.gap` | 16px |
| `body.content-log-in.root.padding-bottom` | 16px |
| `body.content-log-in.root.padding-left` | 16px |
| `body.content-log-in.root.padding-right` | 16px |
| `body.content-log-in.root.padding-top` | 16px |
| `body.content-loading.graphic.newspaper-icon-font-newspaper-pulsing.height` | 96px |
| `body.content-loading.graphic.newspaper-icon-font-newspaper-pulsing.icon-color` | `{color.gray.300}` |
| `body.content-loading.graphic.newspaper-icon-font-newspaper-pulsing.width` | 96px |
| `body.content-loading.message-row.gap` | 1px |
| `body.content-loading.message-row.animated-dots-each-fades-in-turn-static-here.color` | `{color.gray.min}` |
| `body.content-loading.message-row.animated-dots-each-fades-in-turn-static-here.font-family` | Noto Sans |
| `body.content-loading.message-row.animated-dots-each-fades-in-turn-static-here.font-size` | 18px |
| `body.content-loading.message-row.animated-dots-each-fades-in-turn-static-here.font-weight` | 700 |
| `body.content-loading.message-row.animated-dots-each-fades-in-turn-static-here.letter-spacing` | 1px |
| `body.content-loading.message-row.animated-dots-each-fades-in-turn-static-here.line-height` | 1.4 |
| `body.content-loading.message-row.message.color` | `{color.gray.min}` |
| `body.content-loading.message-row.message.font-family` | Noto Sans |
| `body.content-loading.message-row.message.font-size` | 18px |
| `body.content-loading.message-row.message.font-weight` | 400 |
| `body.content-loading.message-row.message.line-height` | 1.4 |
| `body.content-loading.root.gap` | `{spacing.300}` |
| `body.content-loading.root.height` | 324px |
| `body.content-loading.root.padding-bottom` | `{spacing.600}` |
| `body.content-loading.root.padding-left` | `{spacing.200}` |
| `body.content-loading.root.padding-right` | `{spacing.200}` |
| `body.content-loading.root.padding-top` | `{spacing.600}` |
| `body.content-social-one-tap.heading.test-this-language.color` | `{color.gray.min}` |
| `body.content-social-one-tap.heading.test-this-language.font-family` | Noto Sans |
| `body.content-social-one-tap.heading.test-this-language.font-size` | `{font.size.14}` |
| `body.content-social-one-tap.heading.test-this-language.font-weight` | 400 |
| `body.content-social-one-tap.root.gap` | 16px |
| `body.content-social-one-tap.root.padding-bottom` | 16px |
| `body.content-social-one-tap.root.padding-left` | 16px |
| `body.content-social-one-tap.root.padding-right` | 16px |
| `body.content-social-one-tap.root.padding-top` | 16px |
| `body.content-social-one-tap.social-buttons.gap` | 8px |
| `body.content-social-one-tap.social-buttons.button-social-login.height` | 40px |
| `body.content-social-one-tap.social-buttons.button-social-login.width` | 292px |
| `body.content-reset-2-link-sent.resend-link-centered-as-in-production-reader-dashboard.link-resend-link-countdown-0-59-then-resend-link.height` | 38px |
| `body.content-reset-2-link-sent.resend-link-centered-as-in-production-reader-dashboard.link-resend-link-countdown-0-59-then-resend-link.width` | 153px |
| `body.content-reset-2-link-sent.root.gap` | 16px |
| `body.content-reset-2-link-sent.root.padding-bottom` | 16px |
| `body.content-reset-2-link-sent.root.padding-left` | 16px |
| `body.content-reset-2-link-sent.root.padding-right` | 16px |
| `body.content-reset-2-link-sent.root.padding-top` | 16px |
| `body.content-reset-1-email-link.root.gap` | 16px |
| `body.content-reset-1-email-link.root.padding-bottom` | 16px |
| `body.content-reset-1-email-link.root.padding-left` | 16px |
| `body.content-reset-1-email-link.root.padding-right` | 16px |
| `body.content-reset-1-email-link.root.padding-top` | 16px |
| `body.content-reset-1-email-code.root.gap` | 16px |
| `body.content-reset-1-email-code.root.padding-bottom` | 16px |
| `body.content-reset-1-email-code.root.padding-left` | 16px |
| `body.content-reset-1-email-code.root.padding-right` | 16px |
| `body.content-reset-1-email-code.root.padding-top` | 16px |

## Behavior and breakpoints

The panel is 324px wide in every placement (screens narrower than 340px: screen width minus 16px), so this part is the same at every breakpoint; Login Panel places the panel per device.

- **Size:** 324px wide; height hugs the content. When the panel is taller than the visible area the panel fills it and only the body scrolls (header and footer stay fixed). Loading is about square (324 × 324).
- **Padding:** 16px all round (`spacing/200`), 16px between parts; the column inside is 292px.
- **Text:** Noto Sans Regular 16px, `color/gray/min`. Headings ("To continue, please log in.", "Create A Login", the Social One Tap heading, "Reset your password", "Check your email", "Create a new password", "Password updated"), the OR divider and the "Can't find it? …" help line are Noto Sans Regular 14px (`font/size/14`; no 12px text on mobile, 2026-12-07), auto line height (help line 140%).
- **Dividers:** the heading and OR rows are a line, the text, a line (8px apart, 8px above and below): 1px `color/gray/500` lines filling the width. "Create A Login" is uppercase (text case).
- **Social Login Buttons** (Log In, Register): the Social Login Buttons component, Layout Full width (stacked) or Icons only.
- **Error banner** ("Show error banner"): one slot. Log In and Register: below the OR divider, above the fields. Social One Tap: between the heading and the sign-in buttons, 16px above and below (Message = Social sign-in failed · One Tap · <provider>); the One Tap panel grows from 232 to 336px.
- **Scroll indicator** ("Show scroll indicator"): shows whenever the body has more content than fits; a 4px `color/gray/300` track 4px in from the right, stretched to the body height (4px inset top and bottom); Position Top, Middle or Bottom.
- **Fields** are DS Form Field instances (Filled, Focus, Error set on them). Register and Reset 3 New password use Form Field Assembly / Password (3 Password Requirement rows between Create Password and Confirm Password).
- **Loading** (Karl, 2026-11-24, option A2b): the newspaper glyph, 96 × 96, `color/gray/300`, pulsing (fades to about a third and shrinks slightly, one cycle every 3s); the Message (Noto Sans Regular 18 / 140%, `color/gray/min`, centered) followed by three bold periods that fade in turn (2s cycle). 48px top and bottom, 24px between, 16px at the sides. Shows only if the step is still running after 0.5s. With reduced motion the newspaper stays still and the dots keep fading (Karl, 2026-12-07).

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).
- **Fields:** email `type="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next"`; sign-in password `autocomplete="current-password" enterkeyhint="go"`; new passwords `autocomplete="new-password"`, the last field `enterkeyhint="go"`. Input text at least 16px (no iOS zoom).
- **Errors:** the error banner is `role="alert"`; field errors set `aria-invalid` and link the error with `aria-describedby`.
- **Password requirements:** each row is read with its state (met or not met); a requirement is announced once when it becomes met, other keystrokes aren't announced.
- **Loading:** the message is `role="status"` with `aria-live="polite"`; the newspaper and the dots are `aria-hidden`.
- **Scrolling:** if the body scrolls and holds nothing focusable it gets `tabindex="0"` and the panel title as its name.

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **39**.

Inside components: Login Panel ×12.
Placed on pages: Embedded Login | 2026.11.20 ×25, Loading Animation | 2026.11.25 ×1.

**Built from:** Form Field ×5, Button Linkstyle ×5, Social Login Buttons ×2, Form Field Assembly / Password ×2, Button Social-Login ×2, Form Field Assembly / Verification Code ×1, Button Tertiary ×1, Icons ×1
Icon variants: `newspaper` ×1.

## Production

Embedded Login design (main library page "Embedded Login", and the Embedded Login file `TNNwY1VzAbexGLLFglO4EM`, where every screen uses these components). Not checked against production.

## Known issues

1. The Loading screen's pulse and dot animation aren't drawn in Figma (static frames).
2. **Values not bound to a token** (literal in the component tokens): `content-reset-3-new-password` account-email font-family = Noto Sans; `content-reset-3-new-password` account-email font-size = 14px; `content-reset-3-new-password` account-email font-weight = 400; `content-reset-alt-enter-code` code-buttons-verify-code-tertiary-button-resend-link gap = 8px; `content-reset-4-password-updated` done-text font-family = Noto Sans; `content-reset-4-password-updated` done-text font-size = 14px; `content-reset-4-password-updated` done-text font-weight = 400; `base` fields gap = 14px; `base` heading gap = 8px; `base` heading padding-bottom = 8px; `base` heading padding-top = 8px; `content-register` heading.create-a-login font-family = Noto Sans; and 94 more.

## Files

- `body.tokens.json`: component tokens (DTCG 2025.10).
- `body.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-18 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
