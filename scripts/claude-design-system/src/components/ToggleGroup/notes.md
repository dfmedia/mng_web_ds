- New 2026-12-30 (Karl).
- A `fieldset` with a `legend`, so a screen reader says the group's name with each switch.
- "Unsubscribe from all emails" changes the other rows through the consumer's state; the group doesn't do it by itself.
- Reader Dashboard's newsletters and notifications lists keep their check boxes on purpose (Karl, 2026-12-30).

### Behavior (Gherkin)

The same Gherkin as the Figma spec (2026-12-30). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: Toggle Group
  # <fieldset> with the heading as its <legend>
  # With no heading, role="group" and an aria-label

  Scenario Outline: The reader uses "Unsubscribe from all emails"
    Given the reader's lists are shown
    When the reader turns "Unsubscribe from all emails" <state>
    Then every list's switch turns <lists>
    # Important Account Emails are still sent to active subscribers

    Examples:
      | state | lists |
      | on    | off   |
      | off   | on    |
```
