- New 2026-12-30 (Karl). The picture's top lines up with the first line of the name; when the picture is taller, the name is centered beside it.
- The status column is a fixed 80px, so the name doesn't re-wrap between "Subscribed" and "Unsubscribed".
- The pause button is for later; "[Timeframe]" is a placeholder.

### Behavior (Gherkin)

The same Gherkin as the Figma spec (2026-12-30). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: Email Preference Card
  # The list name is the switch's <label>; the status is its aria-describedby
  # The picture is decorative: alt=""

  Scenario Outline: The reader turns the list on or off
    Given the list is <before>
    When the reader turns the switch <state>
    Then the status says <after>
    And the list's name doesn't move

    Examples:
      | before         | state | after          |
      | "Subscribed"   | off   | "Unsubscribed" |
      | "Unsubscribed" | on    | "Subscribed"   |
      | "Paused"       | on    | "Subscribed"   |

  Scenario: The reader takes a break (future)
    Given the list is "Subscribed"
    When the reader chooses "Take A Break For [Timeframe]"
    Then the switch turns off
    And the status says "Paused"
    # It turns back on by itself when the time is up

  Scenario: The list's name is taller than its picture
    Given a list name that wraps to more lines than the picture is tall
    When the card is shown
    Then the top of the picture lines up with the first line of the name
    # picture: align-self: flex-start; row: align-items: center
```
