# PaymentBadge

The credit card brand badges: American Express, Mastercard, Visa and Discover, each drawn with the brand's own official artwork (Figma: main library, Icons | 2026.08.28, the Icons set's payment variants, `4693:5`). Payment marks aren't in the icon font, so they have their own component. Source: `tokens/icons/payment-badges/` (badges built from the brands' files by `scripts/payment-badges/build.py`).

## Use

```js
const { PaymentBadge } = window.mng_web_design_system;
h(PaymentBadge, { brand: 'Visa' })                     // 40px badge, named "Visa" for screen readers
h(PaymentBadge, { brand: 'AmEx', size: 'Small' })      // 24px badge
h(PaymentBadge, { brand: 'Discover', label: null })    // decorative, next to text that already names the card

// The card brand badge in a card number field
h(FormField, { label: 'Card Number', showCardBadge: true, cardBadge: h(PaymentBadge, { brand: 'MasterCard', label: null }) })
```

| Prop | Values | Default |
|---|---|---|
| `brand` | `'AmEx'`, `'MasterCard'`, `'Visa'`, `'Discover'` (the Figma variant names) | `'Visa'` |
| `size` | `'Default'` (Figma Name=AmEx, MasterCard, Visa, Discover) or `'Small'` (Name=AmExSMALL, MastcardSMALL, VisaSMALL, DiscoverSMALL) | `'Default'` |
| `label` | accessible name; `null` or `''` for decorative | the brand name |

`PaymentBadge.brands` lists the brands; `PaymentBadge.sizes` gives each badge's width and height.

## Sizes (the Figma sizes, unchanged)

| Brand | Default | Small |
|---|---|---|
| American Express | 62.51 × 40 | 37.5 × 24 |
| Mastercard | 63 × 40 | 36.32 × 24 |
| Visa | 62.89 × 40 | 37.73 × 24 |
| Discover | 58 × 40 | 35 × 24 |

The Figma variants add 2px of padding around the badge (66.48 × 44, 42 × 28, 40.32 × 28), and so does this component.

## Artwork and rules

- **Visa:** Visa Brand Mark Blue (#1434CB) from the Visa Brand Center, with Visa's own clear space, on a white card with a 1px #D6DCE5 border. Never stretch, recolor or redraw it.
- **Mastercard:** the Mastercard Symbol (#EB001B, #F79E1B, #FF5F00) from the Mastercard Brand Center, with its own clear space, on the same white card. Full color only.
- **American Express:** the Blue Box (#0071CE) from American Express's Checkout Logos pack. Its letters are cut out of the box, so the badge has a white backing the size of the box and the letters read white on any background.
- **Discover:** the Discover Network Acceptance Mark (Primary, digital use) from Discover's Acceptance Marks & Logos page; it replaces the older DISCOVER-only mark.
- Show only the brands the checkout really accepts. In a row of payment marks, Apple Pay goes last (Apple's rule; Figma's Payment Options notes).
- Contrast: Visa Blue on white 8.8:1; American Express's white letters on #0071CE 4.9:1; Discover's black on white 21:1. Brand marks keep the brands' colors (they aren't recolored to MNG grays), like the vendor sign-in buttons.

## Known issues

- The Discover acceptance mark is wider than the old one (25:16), so at the unchanged 58 × 40 size it's 58 × 37.1, centered, and reads a little smaller than the other three. Widening Discover's badge to 62.5 × 40 would match the others' height (a size change: Karl to decide).
- The Figma variants' own backgrounds differ (white with 5px corners on Visa, AmEx and the small ones; none on MasterCard; white square on Discover). This component leaves the 2px padding transparent.
