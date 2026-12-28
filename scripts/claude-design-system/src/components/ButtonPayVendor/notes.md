- **Developer rule** (Karl, 2026-12-28): never build these buttons from our artwork or this component. Each vendor's own code draws its button, set to match the design: 40px tall, 4px corners, the full width of the payment column, 8px apart. Settings are in the table above.
- **Apple's minimums:** 30px tall; 140px wide with words, 100px for the logo-only button; clear space 1/10 of the height (Apple Human Interface Guidelines, "Apple Pay"; "Displaying Apple Pay Buttons Using JavaScript"; checked 2026-12-28).
- **Google Pay:** `buttonSizeMode: 'fill'` is needed because the default, `static`, ignores the container's size (checked 2026-12-28).
- **PayPal:** `borderRadius` overrides `shape`, and PayPal gives no pixel value for `shape: 'rect'`, so the radius is set directly. Heights can be 25 to 55px. If the checkout uses SDK v6 (`<paypal-button>`), set `--paypal-button-border-radius: 4px` and `width: 100%`; PayPal documents no height setting there, so check that it renders at 40px (checked 2026-12-28).
- **Vendor exception** (Karl, 2026-12-28; CLAUDE.md, Design vs. production): raw vendor values and fonts are allowed. Tokens only where a value matches one exactly: 4px corners `radius/sm`, 8px clear space `spacing/100`.
- The words and logos are the Figma variants' own vectors at a fixed size, so they're never stretched. No hover or pressed look: each vendor's code draws its own. The focus ring here is ours, for mockups.
- Contrast: Google Pay Dark 21:1, Light 10.5:1 ("Pay" 6.1:1); PayPal Blue 5.2:1, White 21:1, Black 13.7:1; Apple Pay 21:1.
- Replaces Button Pay (retired 2026-11-12); a proposal until 2026-12-28.

### Behavior (Gherkin)

The same Gherkin as the Figma spec (2026-12-28). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: Pay buttons (Apple Pay, Google Pay, PayPal)
  # Never build these buttons from our artwork. Each vendor's own code draws its button, set to match the design.
  # Apple Pay JS, <apple-pay-button>: --apple-pay-button-height: 40px;
  #   --apple-pay-button-border-radius: 4px; --apple-pay-button-width: 100%
  # Google Pay, pay.js: a 40px-tall container; createButton({ buttonSizeMode: 'fill', buttonRadius: 4 })
  # PayPal, JavaScript SDK v5: style: { height: 40, borderRadius: 4 }

  Scenario: The vendors' code draws the pay buttons
    Given a payment step offers Apple Pay, Google Pay or PayPal
    When the payment step loads
    Then each vendor's own code draws its button
    And the logo, words, colors, hover, pressed and focus looks are the vendor's

  Scenario Outline: Every pay button is the same height
    When the <wallet> button loads
    Then it is 40px tall with 4px corners

    Examples:
      | wallet     |
      | Apple Pay  |
      | Google Pay |
      | PayPal     |

  Scenario: The pay buttons fill the payment column
    Given the payment step offers more than one wallet
    When the pay buttons load
    Then each one is as wide as the payment column
    And they stack 8px apart

  Scenario: The reader's device supports Apple Pay
    # Check with Apple Pay JS (ApplePaySession) before showing it.
    Given the reader's device and browser support Apple Pay
    When the payment step loads
    Then the Apple Pay button shows, never smaller than the other pay buttons
    And it is never hidden or disabled after that

  Scenario: The reader's device doesn't support Apple Pay
    Given the reader's device or browser doesn't support Apple Pay
    When the payment step loads
    Then the Apple Pay button doesn't show
    And the other pay buttons leave no gap where it would be

  Scenario: The reader selects Apple Pay before the page is ready to pay
    # The button stays enabled; Apple doesn't allow an unavailable look.
    Given something the payment needs is missing
    When the reader selects the Apple Pay button
    Then the page points out what is missing
```
