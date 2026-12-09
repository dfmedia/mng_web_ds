- Built from the Figma variants' text (2026-12-08). Each variant wraps InLineMessage (Device=Menus, Priority=High, Location=Registration, PanelType=Alert); the system has no general InLineMessage component yet, so the banner draws it: `color/gray/600` panel, `radius/utility` (5px), 8px padding and gap, the `yield-filled` icon (16px, in a 16×22 box so it centers on the first line) and the title in `color/feedback/high-error` (Noto Sans Bold 16; 4.6:1 on `gray/600`), the message in `color/gray/min` (Noto Sans Regular 14; 16.0:1), links as Hyperlink in `color/theme/primary-dark` (Karl, 2026-12-09: links on gray containers; 4.77:1 or more on gray/600 in every theme, where `primary` is 4.13:1 on Orlando Sentinel).
- The InLineMessage close button is at 0% in this slot, so it isn't drawn: the banner goes away with the next submit.
- The exported token file only has the variants' sizes (the InLineMessage instance isn't broken down), so the CSS uses the system tokens named above.
- Social sign-in failed · Apple / Facebook / Google (Log In and Register): "Couldn't sign in with <provider>" / "Try again, or log in with your email and password." (the second line is placeholder copy until approved). The One Tap versions say "Please try again or log in with a different method.", and that link opens the Log In panel in the Standard view (292 × 88px).

### Behavior (Gherkin)

```gherkin
Feature: Body · Error banner
  Scenario: A submit fails with a panel-level error
    Given the reader submitted the form
    When the response is an error for the whole panel
    Then one error banner shows below the OR divider, above the fields

Feature: Social One Tap · Social sign-in fails
  # Banner: Error banner, Message = Social sign-in failed · One Tap · <provider>, between the heading and the sign-in buttons. role="alert".
  # The panel never takes focus (Social One Tap isn't modal).

  Background:
    Given the Social One Tap panel is open

  Scenario Outline: The provider's window fails
    When the <provider> sign-in window fails
    Then "Couldn't sign in with <provider>" shows in a banner above the sign-in buttons
    And a screen reader announces the banner
    And both sign-in buttons stay available
    And focus stays where it was

    Examples:
      | provider |
      | Apple    |
      | Facebook |
      | Google   |

  Scenario: The reader picks another way to log in
    Given the banner shows
    When the reader selects "log in with a different method"
    Then the Log In panel opens in the Standard view
    And it offers email and password and every social sign-in option
```
