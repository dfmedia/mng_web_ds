---
name: Social Login Buttons
slug: social-login-buttons
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "Social Login Buttons"
figma_node: "7654:783"
component_key: ed6dc535042edb21e3130d376a4ba56560c3bdd0
variants: 2
tokens: social-login-buttons.tokens.json
skeleton: social-login-buttons.html
exported: 2026-12-18
---

# Social Login Buttons

> The Apple, Facebook and Google sign-in buttons as a group (Button Social-Login, Brand = Apple, Facebook, Google). Layout = Full width (stacked, label and logo; Body Log In and Register) or Icons only (one centered row of 40px circles; the Regiwall). Renamed from "Social buttons" and moved to the Buttons page (Karl, 2026-12-09); not the Social Sharing buttons (the WordPress `social-buttons`, the article share bar). Its component lives on the Buttons page (moved from Embedded Login, Karl, 2026-12-09); the Embedded Login page shows it assembled.

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **Buttons | 2026.09.30**
- Component set: [`Social Login Buttons` · 7654:783](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-783) · key `ed6dc535042edb21e3130d376a4ba56560c3bdd0`
- Documentation frame: [Social Login Buttons Container](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7852-25909) · overview: [previews/social-login-buttons--documentation.png](previews/social-login-buttons--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Layout | Full width | Full width, Icons only |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Full width` | 292×136 | [7654:784](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-784) | 23 | ![](previews/social-login-buttons--full-width.png) |
| `Icons only` | 292×40 | [7654:788](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-788) | 7 | ![](previews/social-login-buttons--icons-only.png) |

## Anatomy

Default variant `Full width` (hidden layers marked):

- **Layout=Full width** `COMPONENT`: 292×136, vertical, gap 8, padding 0/0/0/0, fixed×hug
  - **Button Social-Login** `INSTANCE`: 292×40, vertical, gap 0, padding 0/8/0/8, fill×hug, instance of Button Social-Login (Brand=Apple, Icon position=left, State=Default)
  - **Button Social-Login** `INSTANCE`: 292×40, vertical, gap 0, padding 0/8/0/8, fill×hug, instance of Button Social-Login (Brand=Facebook, Icon position=left, State=Default)
  - **Button Social-Login** `INSTANCE`: 292×40, vertical, gap 0, padding 0/8/0/8, fill×hug, instance of Button Social-Login (Brand=Google, Icon position=left, State=Default)

## Component tokens

From `social-login-buttons.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `social-login-buttons.base.button-social-login.height` | 40px |
| `social-login-buttons.base.root.width` | 292px |
| `social-login-buttons.layout-full-width.button-social-login.width` | 292px |
| `social-login-buttons.layout-full-width.root.gap` | 8px |
| `social-login-buttons.layout-icons-only.button-social-login.width` | 56px |

## Behavior and breakpoints

The panel is 324px wide in every placement (screens narrower than 340px: screen width minus 16px), so this part is the same at every breakpoint; Login Panel places the panel per device.

- **Full width:** three Button Social-Login instances stacked, Icon position = left, each filling the 292px column (inside its 8px margin), 8px apart.
- **Icons only:** three Icon position = only circles in one centered row; the buttons' 8px margins make them 16px apart.
- **Labels** stay sentence case: "Continue with Apple", "Continue with Facebook", "Continue with Google"; never `text-transform: capitalize` (Karl, 2026-12-01).
- **Waiting:** while the panel waits for a response the buttons show State=Disabled (Karl, 2026-12-08).

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).
- Icon-only buttons are named "Continue with Apple", "Continue with Facebook", "Continue with Google" (`aria-label`); the logos are decorative.

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **30**.

Inside components: Regiwall ×5, Body ×2.
Placed on pages: Embedded Login | 2026.11.20 ×3.
20 instances are nested inside other instances.

**Built from:** Button Social-Login ×6

## Production

Embedded Login design (main library page "Embedded Login", and the Embedded Login file `TNNwY1VzAbexGLLFglO4EM`, where every screen uses these components). Not checked against production.

## Known issues

1. **Values not bound to a token** (literal in the component tokens): `layout-full-width` root gap = 8px.

## Files

- `social-login-buttons.tokens.json`: component tokens (DTCG 2025.10).
- `social-login-buttons.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-18 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*

## Alignment

**Center buttons in their container** (Karl, 2026-12-24), whether the button hugs its label or fills (Width = Fill): a lone button sits in the middle of its column, and a row or stack of buttons is centered as a group. In code: the container centers its buttons (`display: flex; justify-content: center` for a row, `align-items: center` for a stack). Exception: the close buttons (Button Modal Close, Button In-Line Close) stay pinned to their corner.
