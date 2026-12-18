---
name: Footer STICKY
slug: footer-sticky
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "Footer STICKY"
figma_node: "7922:46467"
component_key: 2e7a364086f596e13c73c86425693280bebd8f4b
variants: 2
tokens: footer-sticky.tokens.json
skeleton: footer-sticky.html
exported: 2026-12-18
---

# Footer STICKY

> The Embedded Login panel footer: the main button, the "Need an account?" question and link, and the Terms row, fixed at the bottom of the panel while the body scrolls. Its component lives on the Modal Panels page (moved from Embedded Login, Karl, 2026-12-09); the Embedded Login page shows it assembled.

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **Modal Panels | 2026.11.10**
- Component set: [`Footer STICKY` · 7922:46467](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7922-46467) · key `2e7a364086f596e13c73c86425693280bebd8f4b`
- Documentation frame: [Footer STICKY Container](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7852-25591) · overview: [previews/footer-sticky--documentation.png](previews/footer-sticky--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Shadow | Off | Off, On |

| Other property | Type | Default |
|---|---|---|
| Main button | instance_swap | 7015:34896 |
| Show main button | boolean | True |
| Show link | boolean | True |
| Link question | text | Need an account? |
| Show Terms | boolean | True |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Off` | 324×157 | [7654:664](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-664) | 13 | ![](previews/footer-sticky--off.png) |
| `On` | 324×157 | [7922:46456](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7922-46456) | 11 | ![](previews/footer-sticky--on.png) |

## Anatomy

Default variant `Off` (hidden layers marked):

- **Shadow=Off** `COMPONENT`: 324×157, vertical, gap 0, padding 0/0/0/0, fixed×hug
  - **Button Container** `FRAME`: 324×102, vertical, gap 8, padding 8/8/8/8, fill×hug
    - **Main button + link** `FRAME`: 308×86, vertical, gap 8, padding 0/0/0/0, fill×hug
      - **Button Tertiary** `INSTANCE`: 308×40, vertical, gap 8, padding 0/8/0/8, fill×hug, instance of Button Tertiary (Breakpoint=Mobile, Icon=None, State=Default)
      - **or Alternative** `FRAME`: 308×38, horizontal, gap 8, padding 0/0/0/0, fill×hug
        - **Need an account?** `TEXT`: 118×19, hug×hug, "Need an account?", Noto Sans Regular 14px
        - **Button Linkstyle** `INSTANCE`: 138×38, horizontal, gap 8, padding 8/8/8/8, hug×hug, instance of Button Linkstyle (Icon=None, Style=1 Row, State=Default)
  - **TOS** `FRAME`: 324×55, horizontal, gap 8, padding 16/0/16/0, fill×hug
    - **Hyperlink** `INSTANCE`: 127×23, horizontal, gap 0, padding 0/0/1/0, hug×hug, instance of Hyperlink (State=Default)
    - **•** `TEXT`: 7×22, hug×hug, "•", Noto Sans Regular 16px
    - **Hyperlink** `INSTANCE`: 105×23, horizontal, gap 0, padding 0/0/1/0, hug×hug, instance of Hyperlink (State=Default)

## Component tokens

From `footer-sticky.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `footer-sticky.base.button-container.padding-bottom` | 8px |
| `footer-sticky.base.button-container.padding-left` | 8px |
| `footer-sticky.base.button-container.padding-right` | 8px |
| `footer-sticky.base.button-container.padding-top` | 8px |
| `footer-sticky.base.button-container.main-button-link.gap` | 8px |
| `footer-sticky.base.button-container.main-button-link.button-tertiary.height` | 40px |
| `footer-sticky.base.button-container.main-button-link.button-tertiary.width` | 308px |
| `footer-sticky.base.button-container.main-button-link.or-alternative.gap` | 8px |
| `footer-sticky.base.button-container.main-button-link.or-alternative.button-linkstyle.height` | 38px |
| `footer-sticky.base.button-container.main-button-link.or-alternative.button-linkstyle.width` | 138px |
| `footer-sticky.base.button-container.main-button-link.or-alternative.need-an-account.color` | `{color.gray.min}` |
| `footer-sticky.base.button-container.main-button-link.or-alternative.need-an-account.font-family` | Noto Sans |
| `footer-sticky.base.button-container.main-button-link.or-alternative.need-an-account.font-size` | 14px |
| `footer-sticky.base.button-container.main-button-link.or-alternative.need-an-account.font-weight` | 400 |
| `footer-sticky.base.root.background` | `{color.gray.max}` |
| `footer-sticky.base.root.width` | 324px |
| `footer-sticky.base.tos.background` | `{color.gray.200}` |
| `footer-sticky.base.tos.gap` | 8px |
| `footer-sticky.base.tos.padding-bottom` | 16px |
| `footer-sticky.base.tos.padding-top` | 16px |
| `footer-sticky.base.tos.hyperlink.height` | 23px |
| `footer-sticky.base.tos.hyperlink.icon-color` | `{color.gray.max}` |
| `footer-sticky.base.tos.hyperlink.width` | 105px |
| `footer-sticky.base.tos.layer.color` | `{color.gray.max}` |
| `footer-sticky.base.tos.layer.font-family` | Noto Sans |
| `footer-sticky.base.tos.layer.font-size` | 16px |
| `footer-sticky.base.tos.layer.font-weight` | 400 |

## Behavior and breakpoints

The panel is 324px wide in every placement (screens narrower than 340px: screen width minus 16px), so this part is the same at every breakpoint; Login Panel places the panel per device.

- **Size:** 324px wide; height hugs the content (157px with all parts).
- **Look:** `color/gray/max` background, no line above it (Karl, 2026-12-14), bottom corners 8px (`radius/lg`). **Shadow** = Off (default) / On: `shadow/sticky` (0 0 8, black 25%) only while content is cut off below the body (Karl, 2026-12-14). The panel has its own shadow.
- **Button container:** 8px padding, 8px between the main button and the link row.
- **Main button:** Button Tertiary or Button Primary (Mobile); the label is the button's own text (Title Case: "Continue", "Create Account", "Send Link", "Send Code", "Verify Code", "Save Password"). Tertiary while every field is empty, Primary once any field has a value.
- **Link row:** the "Link question" text ("Need an account?", Noto Sans Regular 14px, `color/gray/min`) and a Button Linkstyle link ("Create Account"), centered, 8px apart.
- **Terms row:** `color/gray/200` background, 16px top and bottom, 8px between; "Terms of Service • Privacy Policy" as Hyperlinks in `color/gray/max`, white on dark gray (6.5:1 on `color/gray/200`; Karl, 2026-12-08).
- **Properties:** Show main button, Show link, Link question, Show Terms. Compact mode (visible area under 560px): the footer keeps only the main button (56px); the link and the Terms row move to the end of the body.
- **Waiting for a response:** the main button shows State=Loading (Spinner, waiting label such as "Logging In…"); every other button and link in the panel is disabled, the sign-in buttons included (Button Social-Login State=Disabled), and the close button stays visible but disabled.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).
- The main button is the form's submit button; while it waits it has `aria-busy="true"` and can't be pressed again.
- Terms links are real links in sentence case; they open in a new tab only if the site says so.

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **24**.

Inside components: Login Panel ×12.
Placed on pages: Embedded Login | 2026.11.20 ×11.

**Built from:** Hyperlink ×4, Button Tertiary ×2, Button Linkstyle ×2

## Production

Embedded Login design (main library page "Embedded Login", and the Embedded Login file `TNNwY1VzAbexGLLFglO4EM`, where every screen uses these components). Not checked against production.

## Known issues

1. **Values not bound to a token** (literal in the component tokens): `base` button-container padding-bottom = 8px; `base` button-container padding-left = 8px; `base` button-container padding-right = 8px; `base` button-container padding-top = 8px; `base` button-container.main-button-link gap = 8px; `base` button-container.main-button-link.or-alternative gap = 8px; `base` button-container.main-button-link.or-alternative.need-an-account font-family = Noto Sans; `base` button-container.main-button-link.or-alternative.need-an-account font-size = 14px; `base` button-container.main-button-link.or-alternative.need-an-account font-weight = 400; `base` tos gap = 8px; `base` tos padding-bottom = 16px; `base` tos padding-top = 16px; and 3 more.

## Files

- `footer-sticky.tokens.json`: component tokens (DTCG 2025.10).
- `footer-sticky.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-18 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
