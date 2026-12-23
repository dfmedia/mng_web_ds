- New 2026-12-22 (Karl): check boxes and radio buttons share one size, one label style and one place for the error message.
- Radio rows are `RadioButton` with its label; check box rows are `CheckBox` plus the text in a `<label>`. Both measure the same: a 16px control, 12px, then 16px text on a 24px line, in a row at least 40px tall.
- The error row's space is always there, so nothing moves when the message shows. The message is linked to the `fieldset` with `aria-describedby`.
- The group doesn't move focus by itself, because a form can have several groups in error; the form moves it to the first one.

### Behavior (Gherkin)

The same Gherkin as the Figma spec (2026-12-23). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: Choice Group
  # A fieldset with a legend (the group label). Each choice is a real input tied to a label element.
  # The error row is linked to the fieldset with aria-describedby.

  Scenario: The reader chooses from check boxes
    When the reader clicks a box or its label, or presses Space on it
    Then that box changes
    And the other boxes stay as they are, so several can be selected

  Scenario: The reader chooses from radio buttons
    When the reader clicks a circle or its label
    Then that choice is selected
    And the other choices in the group are unselected, so only one is ever selected

  Scenario: The reader clicks the radio button that is already selected
    Given a radio button is selected
    When the reader clicks it again
    Then it stays selected

  Scenario: A required group is left empty
    Given the group is required and nothing is chosen
    When the reader submits the form
    Then one error message shows in the row under the last choice
    And focus moves to the first field with an error
    And nothing on the page moves

  Scenario: The reader fixes the error
    Given the group shows its error message
    When the reader makes a choice
    Then the error message goes away
    And the row stays empty
```
