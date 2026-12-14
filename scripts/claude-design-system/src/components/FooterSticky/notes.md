- From Figma (exported 2026-12-14): `color/gray/max`, 8px bottom corners, no line above the footer. Figma variant Shadow = Off (default) / On: `shadow/sticky` (0 0 8, black 25%) only while content is cut off below the body (Karl, 2026-12-14). Prop `shadow`; LoginPanel sets it from the body's scroll position.
- The Terms row is `color/gray/200` with the links and the dot in `color/gray/max` (6.5:1). White on dark gray is right (Karl, 2026-12-08). Inside the panel the footer keeps its shadow, drawn over the body.
- Main button: Button Tertiary or Button Primary, Breakpoint Mobile (fills the 324px footer inside its 8px margin). Labels are Title Case ("Continue", "Create Account", "Send Link", "Send Code", "Verify Code", "Save Password").
- While the main button waits (`loading`), the link and the Terms links are disabled; the rest of the panel (sign-in buttons, close button) is the panel's job (`LoginPanel` / `Body` `waiting`).
- Compact mode keeps only the main button (56px); `Body` shows the link row and the Terms at the end of its content then (`compactExtras`).

### Behavior (Gherkin)

```gherkin
Feature: Main button style
  # Main buttons: Continue, Create Account, Send Link, Send Code, Verify Code, Save Password.
  Rule: On panels with fields, the main button shows whether the form has input

    Scenario: The form is empty
      Given every field and code box in the panel is empty
      Then the main button uses the Tertiary style

    Scenario: The reader enters something
      Given the main button uses the Tertiary style
      When any field or code box gets a value (typed or autofilled)
      Then the main button turns Primary

    Scenario: The reader empties every field
      Given the main button is Primary
      When the reader clears every field
      Then the main button goes back to Tertiary

    Scenario: The reader submits an empty form
      Given every field is empty
      When the reader selects the main button
      Then each required field shows its error message

    Scenario: An email is kept after an error
      Given a submit failed and the email field kept its value
      When the panel shows the error
      Then the main button is Primary

Feature: Main button · Waiting for a response
  # Quick actions: Log In, Continue, Create Account, Send Link, Send Code, Verify Code, Save Password.
  # Longer waits (subscription or entitlement checks, Apple Pay) use the panel loading screen instead.

  Background:
    Given the reader is on a panel with a main button

  Scenario: The reader submits a quick action
    When the reader selects the main button
    Then the main button shows a spinner and a waiting label, such as "Logging In…"
    And every other button and link in the panel is disabled
    # Sign-in buttons (Apple, Facebook, Google): Button Social-Login State=Disabled
    And the close button stays visible but disabled

  Scenario: The reader's device is set to reduce motion
    # Button Primary and Button Tertiary, State=Loading. @media (prefers-reduced-motion: reduce)
    Given the reader's device is set to reduce motion
    When the main button shows its spinner
    Then the spinner keeps turning, because it is the only sign the request is running

  Scenario: The response arrives
    Given the main button shows a spinner
    When the response arrives
    Then the spinner goes away and the panel shows the next step or the error
    And the buttons in the panel are enabled again

  Scenario: The reader selects the main button again while waiting
    Given the main button shows a spinner
    When the reader selects the main button again
    Then nothing is sent a second time

Feature: Footer · Compact mode
  Scenario: The keyboard opens on a small screen
    Given the visible area with the keyboard open is under 560px
    When the on-screen keyboard opens
    Then the footer shows only the main button
    And the account link and the Terms row move to the end of the body

  Scenario: The main button stays reachable
    Given the on-screen keyboard is open
    When the reader types in any field
    Then the main button is visible above the keyboard

Feature: Footer shadow
  # No line above the footer (Karl, 2026-12-14). shadow/sticky: 0 0 8px, black 25%.

  Scenario: Content is cut off below
    Given the body is taller than its space
    When the panel shows
    Then the footer shows its shadow

  Scenario: The reader reaches the end
    Given the footer shows its shadow
    When the reader scrolls to the end of the body
    Then the footer shadow hides
```
