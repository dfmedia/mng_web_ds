# Payment badges

> **Added 2026-12-04** (Karl): the credit card badges on the Figma Icons page now use each brand's official vector artwork, at exactly the sizes they had.

The credit card brand badges: American Express, Mastercard, Visa and Discover. In Figma they are the payment variants of the main library's Icons set (`4693:5`, page Icons | 2026.08.28) and the first four badges of the Payment Options row (`3737:2728`). Payment marks are kept out of the icon font on purpose (`components/icons.md`). In the Claude design system they are the `PaymentBadge` component and the **Payment Badges** asset group.

## Files

| File | What it is |
|---|---|
| `source/` | The brands' own files, exactly as downloaded (checked by SHA-256 in `payment-badges.json`; a C2PA content-credentials block added when the files were copied onto Karl's Mac is left in place and not counted). Never edit them. |
| `payment-badges.json` | Where each file came from, the brand colors and rules, the card style, and every badge's size and Figma node. Hand-written; the source for the build. |
| `badges/` | One SVG per Figma variant: `amex.svg`, `mastercard.svg`, `visa.svg`, `discover.svg` (Default, 40px tall) and the same with `-small` (24px); the wallet marks `applepay.svg`, `applepay-mark.svg`, `googlepay.svg`, `googlepay-logo.svg`, `paypal.svg`, `paypal-logo.svg`. Generated. |
| `source/figma/` | The wallet marks as Figma exports them (Icons set, 2026-12-09). Never edit them. |
| `preview.html` | Every badge and its sources. Generated. |

To rebuild `badges/` and `preview.html`: `python3 scripts/payment-badges/build.py` from the repo root.

## Sources (downloaded 2026-12-04)

| Brand | Artwork | From |
|---|---|---|
| Visa | Visa Brand Mark Blue (SVG), with its 0.5X clear space | [Visa Brand Center](https://brand.visa.com/d/jRrXyxW9FN93/logos) › Assets › Logos › Brand Mark (the Media Kits page has PNGs only) |
| Mastercard | Mastercard Symbol for all backgrounds (`mc_symbol_SVG.zip` › `Artwork/ma_symbol.svg`), with its clear space | [Mastercard Brand Center](https://www.mastercard.com/brandcenter/us/en/download-artwork.html) › Download artwork (downloading means agreeing to the Mastercard Artwork Download Agreement) |
| American Express | Blue Box, "AM EX" small-space version (`CHECKOUTDL.zip` › `Amex/Amex_logo_color.svg`) | [American Express Free Signs & Supplies › Checkout Logos](https://www.americanexpress.com/en-us/business/merchant/supplies/details/?pid=CHECKOUTDL) (Multi Card Logo Pack) |
| Discover | Discover Network Acceptance Mark, Primary, digital use (`DGN_AcceptanceMark_FC_Hrz_RGB.eps`, Illustrator, created 2025-11-21) | [Discover Signage › Acceptance Marks & Logos](https://www.discoversignage.com/free-signage-logos) (linked from discoverglobalnetwork.com) |

Discover offers vector artwork only as EPS and AI. `source/discover-network-acceptance-mark.svg` is that EPS converted path for path (same points, same paint order; the empty artboard margin kept). The EPS stores CMYK, so the colors are the ones in Discover's RGB PNG of the same mark: orange #EC6B29, black #000000, white #FFFFFF.

## How the badges are made

- **Visa and Mastercard** have no badge shape of their own, so each mark sits on a white card with a 1px #D6DCE5 inside border (5px corners, 3px on Small), as the Figma badges always had. The brand's whole file, its own clear space included, is scaled to fit inside the border and centered.
- **American Express and Discover** are their own badge shapes (the Blue Box and the acceptance mark). The file's empty margin is cropped (`crop` in `payment-badges.json`) and the shape fills the badge. American Express's letters are cut out of the box, so a white shape the size of the box sits behind it and the letters read white on any background.
- Nothing is redrawn, recolored or stretched: every badge scales the artwork uniformly.
- **Sizes are unchanged** (Karl, 2026-12-04): each badge has the width and height its Figma variant already had, so no variant or instance changed size.

| Brand | Default | Small | Figma variants |
|---|---|---|---|
| American Express | 62.51 × 40 | 37.5 × 24 | Name=AmEx, Name=AmExSMALL |
| Mastercard | 63 × 40 | 37.8 × 24 | Name=MasterCard, Name=MastcardSMALL |
| Visa | 62.89 × 40 | 37.73 × 24 | Name=Visa, Name=VisaSMALL |
| Discover | 58 × 40 | 34.8 × 24 | Name=Discover, Name=DiscoverSMALL |

The variants are auto-layout frames with 2px padding around the badge (66.48 × 44 and 42 × 28). Every small badge is an exact 0.6 scale-down of its default badge, so both sizes have the same width-to-height ratio (Karl, 2026-12-21; MastcardSMALL was 36.32 × 24 in a 40.32 × 28 frame, Discover small 35 × 24). The Payment Options row's badges are 63 × 40 (Discover 58 × 40).

## Brand rules to keep

- **Visa:** the Visa Brand Mark in Visa Blue on a light background, from Visa's files only; clear space of half the mark's height on every side; never stretched, recolored or modified.
- **Mastercard:** the Symbol in full color only; never altered.
- **American Express:** the files from the Checkout Logos pack, unchanged.
- **Discover:** the Discover Network acceptance mark from Discover's files; it replaces the older DISCOVER-only mark.
- Show only the brands the checkout accepts. In a row with wallet marks, Apple Pay goes last (Apple; see the Payment Options notes in Figma).

## Contrast

Brand marks keep the brands' own colors. Measured anyway: Visa Blue #1434CB on white 8.8:1; white letters on American Express #0071CE 4.9:1; Discover black on white 21:1; the card border #D6DCE5 on white 1.4:1 (decorative, as before).

## Discover fits the existing sizes (decided)

Discover's new acceptance mark is wider than the old one (25:16). Karl, 2026-12-04: fit it into the existing sizes, no size change. So it fills the width of its 58 × 40 and 35 × 24 badges and is centered top to bottom: 58 × 37.1 (1.4px above and below) and 35 × 22.4 (0.8px). Never stretched to fill the height.

## Wallet and payment-service marks (added 2026-12-09)

Karl: use the Icons page's **Payment Options** artwork everywhere. In Figma (2026-12-09) the Icons set's ApplePay, ApplePayMARK, GooglePay, googlepayIconOnly, PayPal and PayPalIcon variants now draw that artwork: Apple's Apple Pay mark in pure black #000000 (was #141414), Google's pill-shaped Google Pay mark (the GooglePay variant grew to 82 × 44 to fit it at 40px), its G Pay lockup, and **PayPal's current wordmark**, taken from PayPal's own `https://www.paypalobjects.com/paypal-ui/logos/svg/paypal-wordmark-color.svg` (checked byte for byte; the Payment Badges row's two PayPal cards and the Button Pay Vendor PayPal logos use it too). Venmo, Amazon Pay, Square and Stripe come from the Payment Badges row.

`source/figma/` holds the Figma exports (never edited). The build crops each to its card or mark (`viewBox` in `payment-badges.json` › `wallets`); card versions keep the artwork's paths on the card badges' white card with a 1px #D6DCE5 inside border, mark versions keep the whole drawing (Figma's clip and soft shadow dropped, stroke outlines inlined).
