- New 2026-12-30 (Karl). The info button is 24x24, an exception to the 40x40 tap target rule (Karl, 2026-12-30).
- The name is the switch's `<label>` and fills the row, so tapping anywhere on it flips the switch. The info button is outside the label, so it never does.
- The switch always shows its handle icon (`close` / `checkmark3`), as in Figma.
- The info button has no focus look in Figma; it uses the system's 2px `color/gray/black` ring.

### Behavior (Gherkin)

The same Gherkin as the Figma spec (2026-12-30). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: Toggle Row
  # The name is the switch's <label>; the description is its aria-describedby
  # The info button is outside the label: aria-label="About <name>"

  Scenario Outline: The reader turns a list on or off
    Given the list is <before>
    When the reader chooses the switch or anywhere on the row but the info button
    Then the list is <after>
    And the change is saved right away

    Examples:
      | before | after |
      | on     | off   |
      | off    | on    |

  Scenario: The reader wants to know what a list is
    Given the row has an info button
    When the reader chooses the info button
    Then a Toggletip shows the list's description
    And the switch doesn't change

  Scenario: The change can't be saved
    Given the reader has just turned a list on or off
    When the change can't be saved
    Then the switch goes back to where it was
    And a Message box says what went wrong
```
