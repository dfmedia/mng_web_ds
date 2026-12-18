- From Figma (2026-12-08). 324px wide; 16px padding (`spacing/200`) and 16px between parts; the column is 292px. Heights in Figma: Log In 500 (fixed in the panel), Register 586, Social One Tap 171, Reset 1 240, Reset 2 331, Reset 3 344, Reset 4 179, Reset Alt 514, Loading 324.
- Headings, the OR divider and the copy are Noto Sans Regular 14 (`font/size/14`; no 12px text on mobile, 2026-12-07), auto line height for the headings, 140% for the copy, `color/gray/min` (18.4:1). "Create A Login" is uppercase (text case). The rows are a line, the text, a line: 1px `color/gray/500`, 8px apart and 8px above and below.
- The heading is an `h2` and the panel title: `LoginPanel` points the dialog's `aria-labelledby` at it. The Social One Tap heading is placeholder copy ("Test this language.").
- Fields: email (`type="email"`, `autocomplete="email"`, label "Email Address", placeholder "email@address.com", `email` icon); Log In password (`autocomplete="current-password"`, `padlock` icon, `eye-blocked` right icon, placeholder dots) with "Reset Password" (Button Linkstyle) under it; Register and Reset 3 use Password (Form Field Assembly / Password, Mobile), Reset Alt uses VerificationCode (Size Desktop, as in Figma), then Verify Code (Button Tertiary, Mobile) and "Resend Code (0:59)".
- Error banner: one slot; Log In and Register below the OR divider (above the fields), Social One Tap between the heading and the sign-in buttons, the reset steps above the field. Defaults per content: Wrong email or password, Account already exists, Social sign-in failed · One Tap · Google, Link expired.
- Scroll indicator: shown whenever the content is taller than the body (thumb sized to the visible share, at least 24px, moving with the scroll), as Modal. A scrolling body with nothing focusable gets `tabindex="0"` and the heading as its name. Focusing a field scrolls the body (never the page) so its label is at least 24px below the top and its error stays visible.
- Loading (Karl, 2026-11-24, A2b): the icon font's `newspaper` glyph, 96px, `color/gray/300` (3.8:1, decorative), pulsing (fades to a third and shrinks slightly, 3s cycle); the message (Noto Sans Regular 18 / 140%) and three bold dots that fade in turn (2s cycle, 0.33s apart), kept on the last word's line. The message is `role="status"`; the graphic and dots are `aria-hidden`. Reduced motion (Karl, 2026-12-07): the newspaper stays still; the dots keep fading. The 0.5s delay before showing the loading screen is the panel's job (not drawn here).
- `waiting` disables the fields, links and the sign-in buttons (Button Social-Login State=Disabled, Karl 2026-12-08); the main button's loading state is in FooterSticky.

### Behavior (Gherkin)

```gherkin
Feature: Body scrolling
  Rule: The body is the only part of the panel that scrolls

    Scenario: The content fits
      Given the panel content is shorter than the visible area
      When the panel opens
      Then the panel hugs its content
      And no scroll indicator shows

    Scenario: The content is too tall
      Given the panel content is taller than the visible area
      When the panel opens
      Then the panel fills the visible area
      And the body scrolls while the header and footer stay in place
      And a scroll indicator shows

    Scenario: A field gets focus
      Given the on-screen keyboard is open
      When a field in the body gets focus
      Then the body scrolls, never the page
      And the field's label sits at least 24px below the header
      And its hint or error is fully above the footer

Feature: Body · Error banner
  Scenario: A submit fails with a panel-level error
    Given the reader submitted the form
    When the response is an error for the whole panel
    Then one error banner shows below the OR divider, above the fields

Feature: Register · Password requirements
  # Requirements: at least 6 characters · at least 1 letter · at least 1 number.
  # Register and Reset 3 New password; the list sits between Create Password and Confirm Password.

  Background:
    Given the reader is on Register or Reset 3 New password
    And the requirements list shows under Create Password with none met
    And each requirement shows as not met (near-black open circle and text)

  Scenario: A requirement becomes met while typing
    When the reader types a password that meets a requirement
    Then that requirement shows as met (green check, green text)
    And the requirements not yet met still show as not met

  Scenario: A met requirement stops being met
    Given a requirement shows as met
    When the reader edits the password so it no longer meets that requirement
    Then that requirement shows as not met again

  Scenario: Every requirement is met
    When the reader types a password that meets all three requirements
    Then all three requirements show as met

  Scenario: A screen reader user checks the requirements
    Given a screen reader is on
    When the reader moves to the requirements list
    Then each requirement is read with its state, met or not met
    # Met is never shown by color alone.

  Scenario: A requirement becomes met while a screen reader is on
    Given a screen reader is on
    When the reader types a password that meets a requirement
    Then the screen reader announces that requirement once, as met
    And no other keystroke is announced

Feature: Email and password fields
  # Email: type="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next".
  # Password (sign-in): autocomplete="current-password" enterkeyhint="go". Create / Re-enter: autocomplete="new-password"; last field enterkeyhint="go".
  # Input text at least 16px (prevents iOS zoom). The user name is the email address.

  Scenario: The reader moves on from the email field
    Given the email field has focus
    When the reader taps the keyboard's Next key
    Then the next field gets focus

  Scenario: The reader submits from the last field
    Given the last field has focus
    When the reader taps the keyboard's Go key
    Then the form is submitted

  Scenario: A field is checked when the reader leaves it
    Given the reader typed in a field
    When the field loses focus
    Then the field is validated

  Scenario: A field is not checked on focus
    Given a field is empty
    When the reader focuses it
    Then no error shows for that field

Feature: Panel · Screen readers and keyboard
  # role="dialog" aria-modal="true" aria-labelledby = panel title. Close button name: "Close".
  # Errors: role="alert"; aria-invalid on the field; error text linked with aria-describedby.

  Scenario: The panel opens
    When the panel opens
    Then focus moves into the panel
    And a screen reader announces the panel title as a dialog

  Scenario: Focus stays in the panel
    Given focus is on the last control in the panel
    When the reader presses Tab
    Then focus moves to the first control in the panel

  Scenario: The reader presses Esc
    Given the panel is open
    When the reader presses Esc
    Then the panel closes
    And focus returns to the control that opened it

  Scenario: A field shows an error
    Given a screen reader is on
    When a field shows an error
    Then the error is announced
    And the field is marked invalid with the error text as its description

Feature: Body · Social sign-in failed
  # Log In and Register: "Unable to log in with <provider>" / "Please try again or log in with a different method." (approved, Karl, 2026-12-14; wording 2026-12-16)
  # Social One Tap: "Please try again or log in with a different method."

  Scenario: The reader selects the link in the error
    Given the error banner says "Unable to log in with <provider>"
    When the reader selects "log in with a different method"
    Then the Log In view shows with focus on the email field
    # On the Log In view the panel stays; on Register it switches to Log In.
```

```gherkin
Feature: Panel loading screen
  # Message: role="status" with aria-live="polite"; the newspaper and the dots are aria-hidden.
  # Newspaper: pulses once every 3s. Dots: each fades in after the last, a 2s cycle.
  # The message text comes from config.
  # Delay: 0.5s, so quick responses don't flash the loading screen.

  Background:
    Given the reader did something that needs a longer wait

  Scenario Outline: The panel waits for <wait>
    When the wait is still running 0.5 seconds after it started
    Then the panel shows the pulsing newspaper and "<message>"
    And the panel shows the site logo and the close button, with no footer
    And the page behind the panel can't be used until the wait ends
    And the dots after the message cycle
    And the panel is only as tall as the newspaper and message need

    Examples:
      | wait                                 | message                          |
      | the subscription status after log in | Getting your subscription status |
      | a purchase, a new start or Apple Pay | Finishing your purchase          |
      | subscription offers on checkout      | Loading subscription offers      |

  Scenario: The response arrives quickly
    When the response arrives within 0.5 seconds
    Then the loading screen never shows
    And the panel shows the next step

  Scenario: The wait ends
    Given the loading screen is showing
    When the response arrives
    Then the panel shows the next step
    And the panel grows only as much as that step needs

  Scenario: The loading screen gets stuck
    Given the loading screen has been showing for a while
    When the reader selects the close button
    Then the panel closes
    # the close button stays active here (Karl, 2026-11-24), unlike a main button's quick loading state

  Scenario: The wait times out
    Given the loading screen is showing
    When the wait passes its timeout
    Then an error message replaces the newspaper and the message
    And the reader can try again, or close the panel to go back to something else
    And the message suggests reloading the page if it keeps happening
    # Error message: InLineMessage, Priority=High. The timeout length is set per request.

  Scenario: The reader prefers reduced motion
    Given the reader's device asks for reduced motion
    When the loading screen shows
    Then the newspaper icon stays still
    And the three dots after the message keep fading in turn
    # @media (prefers-reduced-motion: reduce): only the newspaper's pulse stops (Karl, 2026-12-07)
```
