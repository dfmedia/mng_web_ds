---
name: Scroll indicator
slug: scroll-indicator
layer: core
figma_file: jFHYqhZbJjvWQmDI4myCsd
figma_set: "Scroll indicator"
figma_node: "7654:809"
component_key: 032639673f0fd869b5477960e242acfebd6f5919
variants: 3
tokens: scroll-indicator.tokens.json
skeleton: scroll-indicator.html
exported: 2026-12-09
---

# Scroll indicator

> The Body's scroll indicator: a 4px track that stretches to the Body height (4px inset top, bottom and right) with a 96px thumb. Position = Top, Middle or Bottom (where the thumb sits). Its component lives on the Modal Panels page (moved from Embedded Login, Karl, 2026-12-09); the Embedded Login page shows it assembled.

## Figma

- File: **MNG Web Design System** (`jFHYqhZbJjvWQmDI4myCsd`), page **Modal Panels | 2026.11.10**
- Component set: [`Scroll indicator` · 7654:809](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-809) · key `032639673f0fd869b5477960e242acfebd6f5919`
- Documentation frame: [Scroll indicator Container](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7852-25730) · overview: [previews/scroll-indicator--documentation.png](previews/scroll-indicator--documentation.png)

## Properties

| Property | Default | Options |
|---|---|---|
| Position | Top | Top, Middle, Bottom |

## Variants

| Variant | Size | Node | Instances | Preview |
|---|---|---|---|---|
| `Top` | 4×240 | [7654:810](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-810) | 37 | ![](previews/scroll-indicator--top.png) |
| `Middle` | 4×240 | [7654:812](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-812) | 7 | ![](previews/scroll-indicator--middle.png) |
| `Bottom` | 4×240 | [7654:814](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7654-814) | 1 | ![](previews/scroll-indicator--bottom.png) |

## Anatomy

Default variant `Top` (hidden layers marked):

- **Position=Top** `COMPONENT`: 4×240, vertical, gap 0, padding 0/0/0/0, fixed×fixed
  - **Thumb** `RECTANGLE`: 4×96, fixed×fixed

## Component tokens

From `scroll-indicator.tokens.json`. References point at system tokens (`tokens/core/`, `tokens/themes/`); the CSS variable is `--mng-` + the token path. A literal value means the Figma layer isn't bound to a token.

| Token | Value |
|---|---|
| `scroll-indicator.base.root.height` | 240px |
| `scroll-indicator.base.root.width` | 4px |
| `scroll-indicator.base.thumb.background` | `{color.gray.300}` |
| `scroll-indicator.base.thumb.border-radius` | `{radius.sm}` |
| `scroll-indicator.base.thumb.height` | 96px |
| `scroll-indicator.base.thumb.width` | 4px |

## Behavior and breakpoints

The panel is 324px wide in every placement (screens narrower than 340px: screen width minus 16px), so this part is the same at every breakpoint; Login Panel places the panel per device.

- **Track and thumb:** 4px wide, `color/gray/300` (#838280; 3.84:1 on white, passes the 3:1 non-text check), `radius/sm`; the same as ModalsCenter (2026-11-04). It replaced black at 35% (about 2.4:1).
- **When:** shown whenever the body has more content than fits; never when the content fits.
- In code the thumb follows the scroll position; Top / Middle / Bottom are the three positions drawn in Figma.

## Accessibility

- No InFocus state in Figma.
- Text color on its background must meet WCAG AA contrast (4.5:1 for text under 18px) in every theme; theme colors change per site.
- Icons inside a labelled control are decorative (`aria-hidden`); an icon-only control needs an accessible name (`aria-label`).
- Decorative (`aria-hidden`); the body itself scrolls with the keyboard and screen reader.

## Where it is used

Scope: instances in the Figma file **MNG Web Design System** only (other files that use the library are not counted). Total: **45**.

Inside components: Body ×10.
Placed on pages: Embedded Login | 2026.11.20 ×3.
32 instances are nested inside other instances.

**Built from:** no nested components.

## Production

Embedded Login design (main library page "Embedded Login", and the Embedded Login file `TNNwY1VzAbexGLLFglO4EM`, where every screen uses these components). Not checked against production.

## Known issues

None open.

## Files

- `scroll-indicator.tokens.json`: component tokens (DTCG 2025.10).
- `scroll-indicator.html`: HTML/CSS skeleton of every variant, using the `dist/` CSS variables (open it in a browser).
- `previews/`: PNG of every variant @2x and the documentation frame.

*Generated 2026-12-09 by `scripts/component-export/export.py` (EXPORT-STANDARD.md section 7). Edit the text in `scripts/component-export/registry.json`, not here.*
