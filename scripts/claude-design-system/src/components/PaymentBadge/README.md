# PaymentBadge

The credit card brand badges (American Express, Mastercard, Visa and Discover, each drawn with the brand's own official artwork) and the wallet marks (Apple Pay, Google Pay, PayPal; Karl, 2026-12-09) (Figma: main library, Icons | 2026.08.28, the Icons set's payment variants, `4693:5`). Payment marks aren't in the icon font, so they have their own component. Source: `tokens/icons/payment-badges/` (badges built from the brands' files by `scripts/payment-badges/build.py`).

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
| `brand` | Cards: `'AmEx'`, `'MasterCard'`, `'Visa'`, `'Discover'`. Wallets: `'ApplePay'`, `'ApplePayMark'`, `'GooglePay'`, `'GooglePayLogo'`, `'PayPal'`, `'PayPalLogo'` (the Figma variant names; `GooglePayLogo` is googlepayIconOnly, `PayPalLogo` is PayPalIcon) | `'Visa'` |
| `size` | `'Default'` (Figma Name=AmEx, MasterCard, Visa, Discover) or `'Small'` (Name=AmExSMALL, MastcardSMALL, VisaSMALL, DiscoverSMALL; cards only) | `'Default'` |
| `label` | accessible name; `null` or `''` for decorative | the brand name |

`PaymentBadge.brands` lists every brand, `PaymentBadge.cards` and `PaymentBadge.wallets` the two groups; `PaymentBadge.sizes` gives each badge's width and height.

## Wallet and payment-service marks (2026-12-09)

From the Icons page's **Payment Options** (Karl, 2026-12-09: the Figma Icons set variants and the Payment Badges row use the same artwork).

| Brand | Size | Figma | Drawn as |
|---|---|---|---|
| `ApplePay`, `ApplePayMark` | 62.48 × 40 | Name=ApplePay (`4693:152`), Name=ApplePayMARK (`4693:118`), row icon-apple-pay | Apple's Apple Pay mark, pure black #000000 (its own badge shape) |
| `GooglePay` | 62.48 × 40 | Name=GooglePay (`4693:149`), row icon-google-pay | Google's pill-shaped Google Pay mark, scaled down to fit the badge (62.48 × 32; Google asks for the same height as the other marks: design-vs-production 42) |
| `GooglePayLogo` | 56 × 26 | Name=googlepayIconOnly (`5830:4946`) | the G Pay lockup alone, no padding |
| `PayPal` | 62.48 × 40 | Name=PayPal (`4693:146`), row icon-paypal-1 / -2 | PayPal's current wordmark (paypal-ui, 2026-12-09) on the white card |
| `PayPalLogo` | 71 × 18.95 | Name=PayPalIcon (`5830:4949`) | PayPal's current wordmark alone, fitted to the variant's height |
| `Venmo`, `AmazonPay`, `Square`, `Stripe` | 63 × 40 | row icon-venmo, icon-amazon-pay, icon-square, icon-stripe | each logo on the white card |

The artwork is Figma's, as Figma exports it (`tokens/icons/payment-badges/source/figma/`); card versions get the card badges' white card and 1px #D6DCE5 inside border. Default size only; every mark keeps the badge size the Figma variants already had (Karl, 2026-12-09). In a row of marks, Apple Pay goes last (Apple's rule).

## Sizes (the Figma sizes; small = an exact 0.6 scale-down of default, Karl 2026-12-21)

| Brand | Default | Small |
|---|---|---|
| American Express | 62.51 × 40 | 37.5 × 24 |
| Mastercard | 63 × 40 | 37.8 × 24 |
| Visa | 62.89 × 40 | 37.73 × 24 |
| Discover | 58 × 40 | 34.8 × 24 |

The Figma variants add 2px of padding around the badge (66.48 × 44 and 42 × 28), and so does this component.

## Artwork and rules

- **Visa:** Visa Brand Mark Blue (#1434CB) from the Visa Brand Center, with Visa's own clear space, on a white card with a 1px #D6DCE5 border. Never stretch, recolor or redraw it.
- **Mastercard:** the Mastercard Symbol (#EB001B, #F79E1B, #FF5F00) from the Mastercard Brand Center, with its own clear space, on the same white card. Full color only.
- **American Express:** the Blue Box (#0071CE) from American Express's Checkout Logos pack. Its letters are cut out of the box, so the badge has a white backing the size of the box and the letters read white on any background.
- **Discover:** the Discover Network Acceptance Mark (Primary, digital use) from Discover's Acceptance Marks & Logos page; it replaces the older DISCOVER-only mark.
- Show only the brands the checkout really accepts. In a row of payment marks, Apple Pay goes last (Apple's rule; Figma's Payment Options notes).
- Contrast: Visa Blue on white 8.8:1; American Express's white letters on #0071CE 4.9:1; Discover's black on white 21:1. Brand marks keep the brands' colors (they aren't recolored to MNG grays), like the vendor sign-in buttons.

## Known issues

- **PayPal** is PayPal's own current wordmark (`https://www.paypalobjects.com/paypal-ui/logos/svg/paypal-wordmark-color.svg`, checked byte for byte 2026-12-09); **Apple Pay** is Apple's mark in pure black. Google Pay, Venmo, Amazon Pay, Square and Stripe are the Payment Options artwork as it is in Figma.
- The wallet marks are acceptance marks ("we take Apple Pay"), not pay buttons: the checkouts draw Apple's, Google's and PayPal's own buttons with the vendors' code.

- Discover's new acceptance mark is wider than the old one (25:16). It's fitted into the existing sizes, as decided (Karl, 2026-12-04): full width, centered top to bottom, 58 × 37.1 in the 58 × 40 badge and 35 × 22.4 in the 35 × 24 one. Never stretched.
- The Figma variants' own backgrounds differ (white with 5px corners on Visa, AmEx and the small ones; none on MasterCard; white square on Discover). This component leaves the 2px padding transparent.
