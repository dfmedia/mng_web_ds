- **Show / hide stays** (option B, Karl 2026-12-08): both fields have the show / hide button (`passwordToggle`) in every state, with no checkmark or warning in the field. Password's success is the green outline and the requirements list; Confirm Password's is the green outline and "Passwords match" (checkmark + text, `color/feedback/low-success`) in the shared row, where errors show too (`fields.confirm.successMessage` changes it).
- The requirements are a list of 3 `PasswordRequirement` rows (Figma, 2026-11-23). They start near-black and turn green when met (Karl, 2026-11-25): Not met = open circle, `color/gray/min` (18.4:1 on white); Met = check circle, `color/feedback/low-success` (5.0:1). Before 2026-11-25 this component drew one always-green hint; `hint` and `showHint` still work (a `hint` string becomes rows, not met).
- Confirm Password's error row is drawn by this component (the FormField inside has `errorRow: false`) so it can show an error for either field; it looks the same as Form Field's row (25px Desktop, 22px Mobile, from the spec).

### Behavior (Gherkin)

The same Gherkin as the Figma spec (2026-11-25; screen reader announcements 2026-12-07; show / hide 2026-12-08). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: Password requirements
  # Requirements: at least 6 characters · at least 1 letter · at least 1 number.
  # Used on Register and Reset 3 New password, between Create Password and Confirm Password.

  Background:
    Given the requirements list shows under Create Password with none met
    And each requirement shows as not met (near-black open circle and text)

  Scenario: A requirement becomes met while typing
    When the reader types a password that meets a requirement
    Then that requirement shows as met (green check, green text)
    And the requirements not yet met still show as not met

  Scenario: A met requirement stops being met
    Given a requirement shows as met
    When the reader edits the password so it no longer meets it
    Then that requirement shows as not met again

  Scenario: Every requirement is met
    When the reader types a password that meets all three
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

  Rule: Show / hide password
    # A button in the field, 40 x 40: aria-label "Show password", aria-pressed true / false
    # The eye shows what pressing it will do, like the open / close chevrons (Karl, 2026-12-09)

    Scenario Outline: The reader presses the eye
      Given the password is <before>
      When the reader presses the eye
      Then the password is <after>
      And the button shows <icon>
      And the field keeps its state (Success, Error) and what was typed

      Examples:
        | before | after  | icon        |
        | hidden | shown  | eye-blocked |
        | shown  | hidden | eye         |
```
- **Masked value:** the dots that show while the password is hidden have 10% letter spacing on the 16px value (CSS `letter-spacing: 0.1em`, 1.6px), so they don't run together; the same in Reader Dashboard (Karl, 2026-11-24: no token needed, documented in the spec).
