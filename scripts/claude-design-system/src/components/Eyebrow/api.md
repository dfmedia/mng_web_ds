A short uppercase label that names what follows it (moved from WordPress Elements' Article Section Kicker to the main library and renamed, 2026-12-21). Consumer supplies the text as written (`text`); the uppercase comes from the style. It sets no outer spacing: the parent puts 8px (`spacing/100`) between a kicker and its headline in cards and rows, 4px (`spacing/050`) in the lead.

```js
const { Eyebrow } = window.mng_web_design_system;
h(Eyebrow, { text: 'Crime and Public Safety' })                       // Kicker 10, above a headline
h(Eyebrow, { style: 'Kicker 12', text: 'Baby, Kids, And Toys' })      // BestReviews
h(Eyebrow, { style: 'Band', text: 'Subscription Details' })           // a block's label, fills its container
h(Eyebrow, { style: 'Label', text: 'Offer Summary' })                 // a card section
```

| Prop | Values | Default |
|---|---|---|
| `style` | `'Kicker 10'`, `'Kicker 12'`, `'Band'`, `'Label'` (Figma Style; not the CSS attribute, see `rootStyle`) | `'Kicker 10'` |
| `text` | text (Figma Text; children work too) | `'Crime and Public Safety'` |
| `rootStyle` | inline style for the root | |
| `className`, other attributes | passed to the root `<span>` | |

| Style | Type | Color | Use |
|---|---|---|---|
| Kicker 10 | Noto Sans Bold 10 / 12.5 | `color/theme/primary` | Above a headline: For You cards, rows, the featured story |
| Kicker 12 | Noto Sans Bold 12 / 12.5 | `color/theme/primary` | Above a headline in BestReviews |
| Band | Noto Sans Bold 12 / 16, 4px padding, `color/gray/600` band | `color/gray/min` | A block's label (Single Use Landing Pages); fills its container |
| Label | Noto Sans Bold 15 / 24 | `color/gray/200` | A card section (the checkout Offer Card's "Offer Summary") |

The root is a block-level `<span>` that hugs its text (Band fills the container) and stays on one line, ending in an ellipsis when the column is too narrow. Kicker colors follow the page's theme. Not a section title: homepage block headers are `SectionTitle`.
