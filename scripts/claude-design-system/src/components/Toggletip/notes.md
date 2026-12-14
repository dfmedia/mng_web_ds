- Built 2026-12-14 from the Figma set `Toggletip` (`7890:43186`; documentation in Toggletip Container `7890:43187`). It replaces the Tooltip (dark label removed 2026-12-10; its Toggletip type is this component) and the Popover (now Content=Actions); both were deleted from Figma and from this design system on 2026-12-14 (Karl).
- **Text vs Actions** (the Figma table "Text vs Actions: the differences"): Text explains (275px, 12px around the text, close button; focus stays on the trigger; `role="status"` so the text is announced). Actions offers actions (hugs its content, 8px padding, items 8px apart, no close; focus moves to the first item; Tab and the arrow keys move between items; `role="group"`). Never links or buttons in Text, never a long explanation in Actions.
- Same in both: white box, 1px `color/gray/300` inside edge, `radius/sm`, `shadow/lg`; the 12×6 caret overlaps the box by 1px and draws over it; Placement Top / Bottom / Left / Right; Caret Center / Start / End; 8px (`spacing/100`) from the trigger to the caret tip; flips when there isn't room; the trigger gets `aria-expanded` and `aria-controls` and focus back on close.
- Caret Start / End also move the anchored box so the caret stays on the trigger (the box is kept inside the page that way).
- SocialButtons' More panel uses Content=Actions (`anchored`, focus handled by SocialButtons).

### Behavior (Gherkin)

The same Gherkin as the Figma spec (Toggletip Container, 2026-12-14). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: Toggletip
  # Trigger: a button with aria-expanded and aria-controls="<toggletip id>".

  Rule: Both Content types

    Scenario Outline: No room on the preferred side
      Given there is no room <preferred> the trigger
      When the toggletip opens
      Then it opens <instead> the trigger

      Examples:
        | preferred | instead  |
        | above     | below    |
        | below     | above    |
        | left of   | right of |
        | right of  | left of  |

    Scenario: The box is kept inside the page
      Given centering the box on the trigger would push it off the page
      When the toggletip opens
      Then the box stays inside the page
      And the caret moves to Start or End to stay at the trigger

  Rule: Content=Text explains something

    Scenario: The reader opens a text toggletip
      Given an info button or the "New" callout's tab
      When the reader clicks or taps the trigger
      Then the toggletip opens beside it, caret pointing at the trigger
      And focus stays on the trigger
      # The text is announced (live region); never put links or buttons in it.

    Scenario: The reader closes it
      Given a text toggletip is open
      When the reader presses Esc, the close button or outside it
      Then it closes and focus returns to the trigger

    Scenario: First-time callout
      Given the "New" callout for a feature the reader hasn't seen
      When it shows
      Then it uses the same Toggletip
      And its close button is named "Dismiss"

  Rule: Content=Actions offers a few actions (was the Popover)

    Scenario: The reader opens an actions toggletip
      Given a trigger button such as the share bar's More button
      When the reader selects the trigger
      Then the toggletip opens beside it
      And focus moves to its first item

    Scenario: The reader moves between items
      Given an actions toggletip is open
      When the reader presses Tab or an arrow key
      Then focus moves to the next item

    Scenario Outline: The reader closes it
      Given an actions toggletip is open
      When the reader <action>
      Then it closes
      And focus returns to the trigger

      Examples:
        | action                    |
        | presses Esc               |
        | selects the trigger again |
        | clicks or taps outside it |
```
