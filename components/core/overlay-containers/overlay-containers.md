---
name: OverlayContainers
slug: overlay-containers
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "OverlayContainers"
figma_node: "7654:903"
component_key: 74fb7b9d194ede23138bd89bbc30c4e69a60b76b
variants: 12
tokens: overlay-containers.tokens.json
skeleton: overlay-containers.html
exported: 2026-12-08
---

# OverlayContainers

> The Embedded Login panel on screen: Header STICKY, Body and Footer STICKY over a 25% black overlay, for every Device (XS-Fold, SM-Mobile, MD-TabletVertical, LG-TabletHorizontal, XL-Desktop), Position (CenterScreen, NearLogin for Social One Tap, BottomDocked on phones) and Keyboard (Closed, Open). Body, Footer and Keyboard are exposed nested instances.

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **Embedded Login | 2026.11.20**
- Component set: [`OverlayContainers` · 7654:903](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-903) · key `74fb7b9d194ede23138bd89bbc30c4e69a60b76b`
- Documentation frame: [Block · Embedded Login Panel Components](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-875) · overview: [previews/overlay-containers--documentation.png](previews/overlay-containers--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Device | MD-TabletVertical | XS-Fold, SM-Mobile, MD-TabletVertical, LG-TabletHorizontal, XL-Desktop |
| Keyboard | Closed | Closed, Open |
| Position | CenterScreen | NearLogin, CenterScreen, BottomDocked |

| Other property | Type | Default |
|---|---|---|
| Show keyboard guide | boolean | True |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `XS-Fold / Closed / BottomDocked` | 340×882 | [7654:954](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-954) | 2 | ![](previews/overlay-containers--xs-fold-closed-bottomdocked.png) |
| `XS-Fold / Open / BottomDocked` | 340×882 | [7654:964](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-964) | 1 | ![](previews/overlay-containers--xs-fold-open-bottomdocked.png) |
| `SM-Mobile / Closed / BottomDocked` | 360×800 | [7654:959](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-959) | 0 | ![](previews/overlay-containers--sm-mobile-closed-bottomdocked.png) |
| `SM-Mobile / Open / BottomDocked` | 360×800 | [7654:974](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-974) | 2 | ![](previews/overlay-containers--sm-mobile-open-bottomdocked.png) |
| `MD-TabletVertical / Closed / NearLogin` | 768×1024 | [7654:939](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-939) | 0 | ![](previews/overlay-containers--md-tabletvertical-closed-nearlogin.png) |
| `MD-TabletVertical / Closed / CenterScreen` | 768×1024 | [7654:904](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-904) | 0 | ![](previews/overlay-containers--md-tabletvertical-closed-centerscreen.png) |
| `MD-TabletVertical / Open / CenterScreen` | 768×1024 | [7654:919](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-919) | 1 | ![](previews/overlay-containers--md-tabletvertical-open-centerscreen.png) |
| `LG-TabletHorizontal / Closed / NearLogin` | 1024×768 | [7654:944](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-944) | 0 | ![](previews/overlay-containers--lg-tablethorizontal-closed-nearlogin.png) |
| `LG-TabletHorizontal / Closed / CenterScreen` | 1024×768 | [7654:909](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-909) | 0 | ![](previews/overlay-containers--lg-tablethorizontal-closed-centerscreen.png) |
| `LG-TabletHorizontal / Open / CenterScreen` | 1024×768 | [7654:929](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-929) | 2 | ![](previews/overlay-containers--lg-tablethorizontal-open-centerscreen.png) |
| `XL-Desktop / Closed / NearLogin` | 1280×960 | [7654:949](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-949) | 1 | ![](previews/overlay-containers--xl-desktop-closed-nearlogin.png) |
| `XL-Desktop / Closed / CenterScreen` | 1280×960 | [7654:914](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-914) | 1 | ![](previews/overlay-containers--xl-desktop-closed-centerscreen.png) |

## Anatomy

Default variant `XS-Fold / Closed / BottomDocked` (hidden layers marked):

- **Device=XS-Fold, Position=BottomDocked, Keyboard=Closed** `COMPONENT`: 340×882, vertical, gap 0, padding 16/8/0/8, fixed×fixed
  - **Modal Frame** `FRAME`: 324×721, vertical, gap 0, padding 0/0/0/0, fill×hug
    - **Header STICKY** `INSTANCE`: 324×64, horizontal, gap 8, padding 16/0/16/0, fixed×fixed, instance of Header STICKY ()
    - **Body** `INSTANCE`: 324×500, vertical, gap 16, padding 16/16/16/16, fixed×hug, instance of Body (Content=Log In)
    - **Footer STICKY** `INSTANCE`: 324×157, vertical, gap 0, padding 0/0/0/0, fixed×hug, instance of Footer STICKY ()

## Component tokens

From `overlay-containers.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `overlay-containers.keyboard-open.keyboard-guide-visible-area.rectangle.background` | #e600e6 |
| `overlay-containers.keyboard-open.keyboard-guide-visible-area.rectangle.height` | 22px |
| `overlay-containers.keyboard-open.keyboard-guide-visible-area.visible-area-visualviewport-height.border-color` | #e600e6 |
| `overlay-containers.keyboard-open.keyboard-guide-visible-area.visible-area-visualviewport-height.border-style` | dashed |
| `overlay-containers.keyboard-open.keyboard-guide-visible-area.visible-area-visualviewport-height.border-width` | 2px |
| `overlay-containers.device-xs-fold.keyboard-guide-visible-area.rectangle.width` | 340px |
| `overlay-containers.device-xs-fold.keyboard-guide-visible-area.visible-area-visualviewport-height.height` | 535px |
| `overlay-containers.device-xs-fold.keyboard-guide-visible-area.visible-area-visualviewport-height.width` | 336px |
| `overlay-containers.device-xs-fold.keyboard-overlay.height` | 343px |
| `overlay-containers.device-xs-fold.keyboard-overlay.icon-color` | #e8ebed |
| `overlay-containers.device-xs-fold.keyboard-overlay.width` | 340px |
| `overlay-containers.device-xs-fold.modal-frame.height` | 531px |
| `overlay-containers.device-xs-fold.root.height` | 882px |
| `overlay-containers.device-xs-fold.root.width` | 340px |
| `overlay-containers.device-sm-mobile.keyboard-guide-visible-area.rectangle.width` | 360px |
| `overlay-containers.device-sm-mobile.keyboard-guide-visible-area.visible-area-visualviewport-height.height` | 410px |
| `overlay-containers.device-sm-mobile.keyboard-guide-visible-area.visible-area-visualviewport-height.width` | 356px |
| `overlay-containers.device-sm-mobile.keyboard-overlay.height` | 386px |
| `overlay-containers.device-sm-mobile.keyboard-overlay.icon-color` | #f2f2f7 |
| `overlay-containers.device-sm-mobile.keyboard-overlay.width` | 360px |
| `overlay-containers.device-sm-mobile.modal-frame.height` | 406px |
| `overlay-containers.device-sm-mobile.root.height` | 800px |
| `overlay-containers.device-sm-mobile.root.width` | 360px |
| `overlay-containers.device-md-tabletvertical.keyboard-guide-visible-area.rectangle.width` | 768px |
| `overlay-containers.device-md-tabletvertical.keyboard-guide-visible-area.visible-area-visualviewport-height.height` | 640px |
| `overlay-containers.device-md-tabletvertical.keyboard-guide-visible-area.visible-area-visualviewport-height.width` | 764px |
| `overlay-containers.device-md-tabletvertical.keyboard-overlay.height` | 380px |
| `overlay-containers.device-md-tabletvertical.keyboard-overlay.icon-color` | #c8cbd1 |
| `overlay-containers.device-md-tabletvertical.keyboard-overlay.width` | 768px |
| `overlay-containers.device-md-tabletvertical.modal-frame.height` | 628px |
| `overlay-containers.device-md-tabletvertical.root.height` | 1024px |
| `overlay-containers.device-md-tabletvertical.root.width` | 768px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-guide-visible-area.rectangle.width` | 1024px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-guide-visible-area.visible-area-visualviewport-height.height` | 364px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-guide-visible-area.visible-area-visualviewport-height.width` | 1020px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-overlay.height` | 400px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-overlay.icon-color` | #c8cbd1 |
| `overlay-containers.device-lg-tablethorizontal.keyboard-overlay.width` | 1024px |
| `overlay-containers.device-lg-tablethorizontal.modal-frame.height` | 352px |
| `overlay-containers.device-lg-tablethorizontal.root.height` | 768px |
| `overlay-containers.device-lg-tablethorizontal.root.width` | 1024px |
| `overlay-containers.base.keyboard-guide-visible-area.visible-368px-panel-352px-compact.color` | #ffffff |
| `overlay-containers.base.keyboard-guide-visible-area.visible-368px-panel-352px-compact.font-family` | Noto Sans |
| `overlay-containers.base.keyboard-guide-visible-area.visible-368px-panel-352px-compact.font-size` | 12px |
| `overlay-containers.base.keyboard-guide-visible-area.visible-368px-panel-352px-compact.font-weight` | 600 |
| `overlay-containers.base.keyboard-guide-visible-area.visible-414px-panel-406px-compact.color` | #ffffff |
| `overlay-containers.base.keyboard-guide-visible-area.visible-414px-panel-406px-compact.font-family` | Noto Sans |
| `overlay-containers.base.keyboard-guide-visible-area.visible-414px-panel-406px-compact.font-size` | 12px |
| `overlay-containers.base.keyboard-guide-visible-area.visible-414px-panel-406px-compact.font-weight` | 600 |
| `overlay-containers.base.keyboard-guide-visible-area.visible-539px-panel-531px-compact.color` | #ffffff |
| `overlay-containers.base.keyboard-guide-visible-area.visible-539px-panel-531px-compact.font-family` | Noto Sans |
| `overlay-containers.base.keyboard-guide-visible-area.visible-539px-panel-531px-compact.font-size` | 12px |
| `overlay-containers.base.keyboard-guide-visible-area.visible-539px-panel-531px-compact.font-weight` | 600 |
| `overlay-containers.base.keyboard-guide-visible-area.visible-644px-panel-628px.color` | #ffffff |
| `overlay-containers.base.keyboard-guide-visible-area.visible-644px-panel-628px.font-family` | Noto Sans |
| `overlay-containers.base.keyboard-guide-visible-area.visible-644px-panel-628px.font-size` | 12px |
| `overlay-containers.base.keyboard-guide-visible-area.visible-644px-panel-628px.font-weight` | 600 |
| `overlay-containers.base.modal-frame.background` | #ffffff |
| `overlay-containers.base.modal-frame.border-radius` | 8px |
| `overlay-containers.base.modal-frame.width` | 324px |
| `overlay-containers.base.modal-frame.body.icon-color` | `{color.gray.min}` |
| `overlay-containers.base.modal-frame.body.width` | 324px |
| `overlay-containers.base.modal-frame.footer-sticky.width` | 324px |
| `overlay-containers.base.modal-frame.header-sticky.icon-color` | `{color.gray.min}` |
| `overlay-containers.base.modal-frame.header-sticky.width` | 324px |
| `overlay-containers.base.root.background` | #000000 @ 0.25 |
| `overlay-containers.device-xs-fold.keyboard-closed.position-bottomdocked.modal-frame.body.height` | 500px |
| `overlay-containers.device-xs-fold.keyboard-open.position-bottomdocked.modal-frame.body.height` | 427px |
| `overlay-containers.device-sm-mobile.keyboard-closed.position-bottomdocked.modal-frame.body.height` | 500px |
| `overlay-containers.device-sm-mobile.keyboard-open.position-bottomdocked.modal-frame.body.height` | 302px |
| `overlay-containers.device-md-tabletvertical.keyboard-closed.position-nearlogin.modal-frame.body.height` | 171px |
| `overlay-containers.device-md-tabletvertical.keyboard-closed.position-centerscreen.modal-frame.body.height` | 500px |
| `overlay-containers.device-md-tabletvertical.keyboard-open.position-centerscreen.modal-frame.body.height` | 407px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-closed.position-nearlogin.modal-frame.body.height` | 171px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-closed.position-centerscreen.modal-frame.body.height` | 500px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-open.position-centerscreen.modal-frame.body.height` | 248px |
| `overlay-containers.device-xl-desktop.keyboard-closed.position-nearlogin.modal-frame.body.height` | 171px |
| `overlay-containers.device-xl-desktop.keyboard-closed.position-centerscreen.modal-frame.body.height` | 500px |
| `overlay-containers.device-xs-fold.keyboard-closed.modal-frame.footer-sticky.height` | 157px |
| `overlay-containers.device-xs-fold.keyboard-closed.modal-frame.header-sticky.height` | 64px |
| `overlay-containers.device-xs-fold.keyboard-open.modal-frame.footer-sticky.height` | 56px |
| `overlay-containers.device-xs-fold.keyboard-open.modal-frame.header-sticky.height` | 48px |
| `overlay-containers.device-xs-fold.keyboard-open.root.padding-bottom` | 343px |
| `overlay-containers.device-sm-mobile.keyboard-closed.modal-frame.footer-sticky.height` | 157px |
| `overlay-containers.device-sm-mobile.keyboard-closed.modal-frame.header-sticky.height` | 64px |
| `overlay-containers.device-sm-mobile.keyboard-open.modal-frame.footer-sticky.height` | 56px |
| `overlay-containers.device-sm-mobile.keyboard-open.modal-frame.header-sticky.height` | 48px |
| `overlay-containers.device-sm-mobile.keyboard-open.root.padding-bottom` | 386px |
| `overlay-containers.device-md-tabletvertical.keyboard-closed.modal-frame.footer-sticky.height` | 157px |
| `overlay-containers.device-md-tabletvertical.keyboard-closed.modal-frame.header-sticky.height` | 64px |
| `overlay-containers.device-md-tabletvertical.keyboard-closed.root.padding-bottom` | 16px |
| `overlay-containers.device-md-tabletvertical.keyboard-open.modal-frame.footer-sticky.height` | 157px |
| `overlay-containers.device-md-tabletvertical.keyboard-open.modal-frame.header-sticky.height` | 64px |
| `overlay-containers.device-md-tabletvertical.keyboard-open.root.padding-bottom` | 388px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-closed.modal-frame.footer-sticky.height` | 157px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-closed.modal-frame.header-sticky.height` | 64px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-closed.root.padding-bottom` | 16px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-open.modal-frame.footer-sticky.height` | 56px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-open.modal-frame.header-sticky.height` | 48px |
| `overlay-containers.device-lg-tablethorizontal.keyboard-open.root.padding-bottom` | 408px |
| `overlay-containers.device-xl-desktop.keyboard-closed.modal-frame.footer-sticky.height` | 157px |
| `overlay-containers.device-xl-desktop.keyboard-closed.modal-frame.header-sticky.height` | 64px |
| `overlay-containers.device-xl-desktop.keyboard-closed.root.padding-bottom` | 16px |
| `overlay-containers.device-xl-desktop.root.height` | 960px |
| `overlay-containers.device-xl-desktop.root.width` | 1280px |
| `overlay-containers.keyboard-closed.root.padding-left` | 8px |
| `overlay-containers.position-bottomdocked.root.padding-right` | 8px |
| `overlay-containers.position-nearlogin.root.padding-right` | 40px |
| `overlay-containers.position-centerscreen.root.padding-right` | 8px |
| `overlay-containers.keyboard-closed.position-bottomdocked.root.padding-top` | 16px |
| `overlay-containers.keyboard-open.position-bottomdocked.root.padding-top` | 8px |
| `overlay-containers.keyboard-closed.position-nearlogin.root.padding-top` | 80px |
| `overlay-containers.keyboard-closed.position-centerscreen.root.padding-top` | 16px |
| `overlay-containers.keyboard-open.position-centerscreen.root.padding-top` | 8px |

## Behavior and breakpoints

| Device | Screen | Panel |
|---|---|---|
| XS-Fold, SM-Mobile | 340, 360 | 324px wide, docked to the bottom of the screen |
| MD-TabletVertical, LG-TabletHorizontal, XL-Desktop | 768, 1024, 1280 | 324px wide, centered (Standard view) or 80px from the top and 40px from the right (Social One Tap view) |

*Screens narrower than 340px: the panel is the screen width minus 16px. Compact mode (header 48px, footer = main button only) whenever the visible area is under 560px, which is every phone with the keyboard open and iPad landscape.*

- **Panel** (Modal Frame): 324px wide on every device and placement (screens narrower than 340px: screen width minus 16px), white, 8px corners (`radius/lg`; top corners only when bottom-docked), drop shadow blur 16px, offset 6 / 8px, #000000 at 25%, clips its content. Header STICKY and Footer STICKY keep their own shadows (blur 8px, 25%) inside it, drawn over the body (Karl, 2026-12-08). Height hugs the content; when it is taller than the visible area the panel fills it and only the body scrolls.
- **Placement:** phones (XS, SM) bottom-docked; tablets and desktop centered. Social One Tap view on tablets and desktop: 80px from the top of the viewport, right-aligned with a 40px margin (so the account menu stays visible behind it).
- **Margins:** at least 16px top and bottom, 8px left and right.
- **Overlay:** covers the whole viewport, #000000 at 25%. Configurable (2026-11-17): footer items, overlay opacity, and tapping the overlay to close: Never, Always, or Only when the form is empty (default).
- **Keyboard** (approved 2026-11-04): the visible area is read from `window.visualViewport` (never hard-coded keyboard heights). Centered: stays centered in the visible area, or fills it with 8px gaps if taller. Near login: keeps its top anchor, at most the visible area minus 8px. Bottom-docked: rides the top of the keyboard, at most the visible area minus 8px. Compact mode under 560px: 48px header, footer = main button only, "Need an account?" and the Terms row at the end of the body.
- **Focus scroll:** when a field gets focus the body scrolls (never the page) so the label is at least 24px below the header and its hint or error is fully above the footer; the same rule runs on Next / Tab.
- **Build note** (bottom-docked): `bottom: 0` plus `translateY(-(innerHeight - visualViewport.height - visualViewport.offsetTop))`, `max-height` from `visualViewport.height`, re-run on every visualViewport resize and scroll; a 200–250ms ease-out transition; focus fields with `preventScroll`.
- **Show keyboard guide** (documentation only) draws the keyboard mock-up in Figma.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).
- **Dialog:** `role="dialog"` `aria-modal="true"`, named by the panel title (`aria-labelledby`); the close button is named "Close". Social One Tap is not modal and never takes focus.
- **Opening:** focus moves into the panel and the title is announced as a dialog. Tab wraps inside the panel. Esc closes it and focus returns to the control that opened it.
- **Behind:** the page is inert and scroll-locked; only the body scrolls.
- **Motion:** the keyboard move is a 200–250ms ease-out; none with `prefers-reduced-motion`.

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **10**.

Placed on pages: Embedded Login | 2026.11.20 ×10.

**Built from:** Header STICKY ×12, Body ×12, Footer STICKY ×9, Keyboard ×4

## Production

Embedded Login design (main library page "Embedded Login", and the Embedded Login file `TNNwY1VzAbexGLLFglO4EM`, where every screen uses these components). Not checked against production.

## Known issues

1. Variants are whole screens with sample content; the Keyboard mock-ups are drawings of iOS / Android / iPad keyboards, not part of the product.
2. The panel and overlay shadows and the 25% overlay are raw values, not tokens.
3. **Values not bound to a token** (literal in the component tokens): `keyboard-open` keyboard-guide-visible-area.rectangle background = #e600e6; `base` keyboard-guide-visible-area.visible-368px-panel-352px-compact color = #ffffff; `base` keyboard-guide-visible-area.visible-368px-panel-352px-compact font-family = Noto Sans; `base` keyboard-guide-visible-area.visible-368px-panel-352px-compact font-size = 12px; `base` keyboard-guide-visible-area.visible-368px-panel-352px-compact font-weight = 600; `base` keyboard-guide-visible-area.visible-414px-panel-406px-compact color = #ffffff; `base` keyboard-guide-visible-area.visible-414px-panel-406px-compact font-family = Noto Sans; `base` keyboard-guide-visible-area.visible-414px-panel-406px-compact font-size = 12px; `base` keyboard-guide-visible-area.visible-414px-panel-406px-compact font-weight = 600; `base` keyboard-guide-visible-area.visible-539px-panel-531px-compact color = #ffffff; `base` keyboard-guide-visible-area.visible-539px-panel-531px-compact font-family = Noto Sans; `base` keyboard-guide-visible-area.visible-539px-panel-531px-compact font-size = 12px; and 29 more.

## Files

- `overlay-containers.tokens.json`: component tokens (DTCG 2025.10).
- `overlay-containers.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-08 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
