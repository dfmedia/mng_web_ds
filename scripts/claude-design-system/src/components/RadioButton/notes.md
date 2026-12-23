- A native `<input type="radio">` sits invisibly over the whole control (inside a `<label>`), so keyboard, form and screen-reader behavior are the browser's: arrow keys move the choice within a `name` group.
- The ring (2px `color/gray/black`, `radius/utility` corners) is an outer `box-shadow` on a 40x40 `::before` (Figma's "Touch Area"), around the circle and not the label; it touches the start of the label, which is fine (Karl, 2026-11-12). It's the focus ring only (inFocus, or keyboard `:focus-visible`); hover and pressed show no ring, as on CheckBox.
- Label 16px Regular on a 24px line in `color/gray/min`, 12px from the circle: the same as CheckBox (Karl, 2026-12-22; it was 18px SemiBold `color/gray/100`, 8px away).
- The touch area's 40x40 isn't a token: it's 12 + 16 + 12 (`spacing/150` around the 16px circle). With a label the control is 8 + 24 + 8 = 40px tall.
- The dot's `border-radius: 50%` and the circle's 8px radius are the round shape; Figma draws the dot as an ellipse.
- Production differs (the checkout's payment-method choice): a `#d6d6d6` border (1.4:1), a 5px black dot, no hover, focus or disabled styles, and the input is `display: none`. See design-vs-production entry 40.
- Contrast: hover and pressed use `color/theme/primary-light` (Karl, 2026-12-23; was `primary-lighter`, 1.6:1 on The Mercury News + East Bay Times). White on it is 4.5:1 or more in every theme.

### Behavior (Gherkin)

The same Gherkin as the Figma spec (2026-12-23). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: Radio Button
  # A real input type="radio" per choice, grouped by name inside a fieldset with a legend; the label is a label element tied to its input.

  Scenario: The reader picks a choice
    # Only one choice in a group can ever be selected.
    When the reader clicks a circle or its label
    Then that choice is selected
    And the other choices in the group are unselected

  Scenario: The reader clicks the choice that is already selected
    Given a choice is selected
    When the reader clicks it again
    Then it stays selected

  Scenario: The reader moves the choice with the keyboard
    Given a choice in the group has focus
    When the reader presses an arrow key
    Then the next or previous choice is selected and gets focus

  Scenario: The reader leaves the group
    Given a choice in the group has focus
    When the reader presses Tab
    Then focus moves to the next control after the group

  Scenario: Keyboard focus doesn't move anything
    When the reader tabs to the control
    Then the focus ring shows around it
    And nothing on the page moves or changes size

  Scenario: No choice is made in a required group
    Given the group is required and no choice is selected
    When the reader submits the form
    Then one error message shows in the row under the whole group
    And nothing on the page moves

  Scenario: A disabled choice
    Given a choice is disabled
    When the reader clicks it
    Then nothing changes
```
