- Context only (Karl, 2026-12-08): the regwall is here to show the circular social sign-in buttons in the existing screen. Its own design (the raw values below) isn't being worked on for now.
- From Figma (2026-12-08). Each variant is a whole screen with a placeholder paragraph above the card; the component is the card (plus `articleText` for previews).
- Card: white, 1px #D0D0D0 border, 4px corners, drop shadow blur 8px offset 0 / 2px at 15%. Width, padding (top-bottom × sides), gap: Narrow Mobile 308px, 20 × 20, 20; Mobile 320px, 24 × 28, 22; Tablet Vertical 720px, 28 × 32, 24; Tablet Horizontal 600px and Desktop 640px, 32 × 40, 24. These come straight from Figma (several aren't on the 4 / 8 grid) and the card isn't checked against production yet (export known issue).
- Text: "Thanks for reading!" Noto Serif Bold 20 / 24 / 26 / 26 / 28px and the subtext Noto Serif Regular 15 / 16 / 16 / 17 / 17px, both #1F1E1C (16.6:1 on white). "Or continue with:" Noto Sans Regular 14px on Narrow Mobile and Mobile (no 12px text on mobile, 2026-12-07), 12px on tablets and desktop, `color/gray/min`, between 1px `color/gray/500` lines.
- Email field: Form Field, Mobile, label "Email Address" (Title Case, Karl 2026-12-16), placeholder "email@address.com", `email` icon, `type="email" autocomplete="email" enterkeyhint="go"`.
- Social: SocialLoginButtons, Layout Icons only; the buttons are named "Continue with Apple / Facebook / Google".
- Subscribe: Button Primary (Mobile on phones, Desktop on tablets and desktop), filling the card on Narrow Mobile and centered elsewhere. The Figma description still mentions the Orange County Register teal; the button is `color/theme/primary`.
- The card is a `section` named by its heading (an `h2`). Share buttons aren't part of the Regiwall (Karl, 2026-12-07).
- Keyboard: not a modal. The field has `scroll-margin-bottom` so, when it gets focus on a phone, the page scrolls the field and the Subscribe row above the keyboard.

### Behavior (Gherkin)

```gherkin
Feature: Keyboard example · Regiwall inline in an article, email focused
  # SM 360×800 · iOS Safari. Not a modal: the page itself scrolls and there is no scroll lock.
  # Build note: set scroll-margin-bottom on the field, or call scrollIntoView on the Button Row.

  Scenario: The reader focuses the email field
    Given the Regiwall card is inline in an article
    When the reader focuses the email field
    Then the page scrolls so the field and the Subscribe button are above the keyboard with 16px to spare
    And the share icons below the card may stay hidden under the keyboard

  Scenario: The reader submits from the email field
    Given the email field has focus
    When the reader taps the keyboard's Go key
    Then the form is submitted
```
