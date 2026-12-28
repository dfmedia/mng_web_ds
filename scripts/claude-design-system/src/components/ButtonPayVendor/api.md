**For developers: never build these buttons from our artwork or this component** (Karl, 2026-12-28). It draws the look for mockups only. In production each vendor's own code draws its button, set to match the design: **40px tall, 4px corners, the full width of the payment column, 8px apart.**

| Button | Vendor code | Settings |
|---|---|---|
| Apple Pay | Apple Pay JS, `<apple-pay-button>` | `--apple-pay-button-height: 40px; --apple-pay-button-border-radius: 4px; --apple-pay-button-width: 100%` |
| Google Pay | pay.js, `createButton` | a 40px-tall container, `buttonSizeMode: 'fill'`, `buttonRadius: 4` |
| PayPal | JavaScript SDK v5, `paypal.Buttons` | `style: { height: 40, borderRadius: 4 }` |

Apple Pay shows only where the device and browser support it, is never smaller than the other pay buttons, and is never hidden or disabled once shown.

In a mockup:

```js
const { ButtonPayVendor } = window.mng_web_design_system;
h('div', { style: { width: 308 } },   // the payment column plus the 8px clear space on each side; no gap
  h(ButtonPayVendor, { brand: 'Apple Pay', type: 'Pay', fill: true }),
  h(ButtonPayVendor, { brand: 'Google Pay', type: 'Pay', fill: true }),
  h(ButtonPayVendor, { brand: 'PayPal', type: 'Pay', fill: true }))
```

| Prop | Values | Default |
|---|---|---|
| `brand` | `'Google Pay'`, `'PayPal'`, `'Apple Pay'` | `'Google Pay'` |
| `style` | Google Pay `'Dark'`, `'Light'`; PayPal `'Blue'`, `'White'`, `'Black'`; Apple Pay `'Black'`, `'White'` (outlined) | the brand's first |
| `type` | Google Pay `'Buy'`, `'Pay'`, `'Subscribe'`; PayPal `'Logo'`, `'Pay'`; Apple Pay `'Pay'`, `'Subscribe'`, `'Logo'` | the brand's first |
| `fill` | the button fills its column (inside the 8px clear space) | `false` (240px) |
| `onClick`, `aria-label` | passed to the button | `aria-label`: "Pay with Apple Pay" and so on |

Each button carries its 8px clear space. Stacked in a column with no gap, the clear spaces overlap and the buttons sit 8px apart.

**Alignment** (Karl, 2026-12-24): center buttons in their container, whether they hug or fill; a stack of buttons is centered as a group.
