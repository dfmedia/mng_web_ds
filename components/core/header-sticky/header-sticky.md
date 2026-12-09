---
name: Header STICKY
slug: header-sticky
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "Header STICKY"
figma_node: "7654:642"
component_key: 8b7a2d6de8a2c001996929ec778aa495da9cea58
variants: 1
tokens: header-sticky.tokens.json
skeleton: header-sticky.html
exported: 2026-12-09
---

# Header STICKY

> The Embedded Login panel header: the site logo and the close button, fixed at the top of the panel while the body scrolls. Its component lives on the Modal Panels page (moved from Embedded Login, Karl, 2026-12-09); the Embedded Login page shows it assembled.

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **Modal Panels | 2026.11.10**
- Component set: [`Header STICKY` · 7654:642](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-642) · key `8b7a2d6de8a2c001996929ec778aa495da9cea58`
- Documentation frame: [Header STICKY Container](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7852-24618) · overview: [previews/header-sticky--documentation.png](previews/header-sticky--documentation.png)

## Properties

No variant properties (single component).

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Header STICKY` | 324×64 | [7654:642](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-642) | 29 | ![](previews/header-sticky--default.png) |

## Anatomy

Default variant `Header STICKY` (hidden layers marked):

- **Header STICKY** `COMPONENT`: 324×64, horizontal, gap 8, padding 16/32/16/32, fixed×fixed
  - **Logo Container** `FRAME`: 260×32, vertical, gap 0, padding 0/0/0/0, fill×fill
    - **Logo** `GROUP`: 156.83×32, fixed×fill
      - **Vector** `VECTOR`: 8.29×10.53, fixed×fixed
      - **Vector** `VECTOR`: 7.64×7.48, fixed×fixed
      - **Vector** `VECTOR`: 8.41×7.38, fixed×fixed
      - **Vector** `VECTOR`: 6.28×7.37, fixed×fixed
      - **Vector** `VECTOR`: 8.06×7.54, fixed×fixed
      - **Vector** `VECTOR`: 3.4×7.38, fixed×fixed
      - **Vector** `VECTOR`: 6.35×7.37, fixed×fixed
      - **Vector** `VECTOR`: 6.35×7.37, fixed×fixed
      - **Vector** `VECTOR`: 6.28×7.37, fixed×fixed
      - **Vector** `VECTOR`: 22.31×21.32, fixed×fixed
      - **Vector** `VECTOR`: 14.96×15.02, fixed×fixed
      - **Vector** `VECTOR`: 7.5×14.73, fixed×fixed
      - **Vector** `VECTOR`: 13.26×14.73, fixed×fixed
      - **Vector** `VECTOR`: 15.06×14.74, fixed×fixed
      - **Vector** `VECTOR`: 23.07×21.24, fixed×fixed
      - **Vector** `VECTOR`: 13.31×14.73, fixed×fixed
      - **Vector** `VECTOR`: 21.27×15, fixed×fixed
      - **Vector** `VECTOR`: 10.53×15.26, fixed×fixed
  - **Button In-Line Close** `INSTANCE`: 40×40, horizontal, gap 8, padding 0/0/0/0, hug×hug, absolute, instance of Button In-Line Close (State=Default)

## Component tokens

From `header-sticky.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `header-sticky.base.button-in-line-close.height` | 40px |
| `header-sticky.base.button-in-line-close.width` | 40px |
| `header-sticky.base.logo-container.logo.width` | 156.83px |
| `header-sticky.base.logo-container.logo.vector.background` | `{color.gray.min}` |
| `header-sticky.base.logo-container.logo.vector.height` | 15.26px |
| `header-sticky.base.logo-container.logo.vector.width` | 10.53px |
| `header-sticky.base.root.background` | `{color.gray.max}` |
| `header-sticky.base.root.border-bottom-width` | 1px |
| `header-sticky.base.root.border-color` | `{color.gray.500}` |
| `header-sticky.base.root.border-style` | solid |
| `header-sticky.base.root.height` | 64px |
| `header-sticky.base.root.padding-bottom` | 16px |
| `header-sticky.base.root.padding-left` | 32px |
| `header-sticky.base.root.padding-right` | 32px |
| `header-sticky.base.root.padding-top` | 16px |
| `header-sticky.base.root.width` | 324px |

## Behavior and breakpoints

The panel is 324px wide in every placement (screens narrower than 340px: screen width minus 16px), so this part is the same at every breakpoint; Login Panel places the panel per device.

- **Size:** 324px wide, 64px tall; compact mode (visible area under 560px) 48px, logo row only.
- **Look:** `color/gray/max` background, a 1px `color/gray/500` bottom border, top corners 8px (`radius/lg`), bottom 0px; drop shadow blur 8px, #000000 at 25%. The header keeps its own shadow inside the panel, and the panel has its own (Karl, 2026-12-08).
- **Layout:** 16px top and bottom (compact mode 8px), 32px left and right in the component; the logo (`Logo Container`, the site logo, 32px tall) is centered across the header; the close button (Button In-Line Close, 40×40) sits at the right.
- **Behavior:** stays in place while the body scrolls; shrinks to 48px when the keyboard opens and the visible area is under 560px, and returns to 64px when it closes.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).
- **Close button:** a real `button` named "Close" (`aria-label`), the icon `aria-hidden`; it stays visible while the main button is loading (disabled) and active on the panel loading screen.
- The logo is decorative inside the dialog; the panel is named by its title (`aria-labelledby`), not the logo.

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **29**.

Inside components: Login Panel ×12.
Placed on pages: Embedded Login | 2026.11.20 ×16.

**Built from:** Button In-Line Close ×1

## Production

Embedded Login design (main library page "Embedded Login", and the Embedded Login file `TNNwY1VzAbexGLLFglO4EM`, where every screen uses these components). Not checked against production.

## Known issues

1. The drop shadow (blur 8px, #000000 at 25%) is a raw value, not a shadow token.
2. **Values not bound to a token** (literal in the component tokens): `base` root padding-bottom = 16px; `base` root padding-left = 32px; `base` root padding-right = 32px; `base` root padding-top = 16px.

## Files

- `header-sticky.tokens.json`: component tokens (DTCG 2025.10).
- `header-sticky.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-09 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
