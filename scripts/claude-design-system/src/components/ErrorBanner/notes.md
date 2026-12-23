- Rebuilt on `MessageBox` 2026-12-09 (Karl approved the Message box): the Embedded Login screens (main file and the Embedded Login file, 134 + 23 banners) now use Message box High / Modal / Mobile instances with each screen's text, and the Error banner set (7654:792) is retired in Figma (deleted 2026-12-23, Karl; its last 6 instances, in Custom Checkout Page, are Message boxes now). This component keeps the 16 messages' copy and link slots so layouts can ask for one by name.
- Look (from MessageBox): `color/gray/600` panel, `radius/utility` (5px), 8px padding and gap, `yield-filled` icon (16px in a 16 × 22 box, first line) and the title in `color/feedback/high-error` (Noto Sans Bold 16; 4.64:1 on `gray/600`), the message in `color/gray/min` (Noto Sans Regular 14; 16.0:1), links as Hyperlink in `color/theme/primary-dark` (4.77:1 or more in every theme).
- No close: the banner goes away with the next submit.
- Social sign-in failed · Apple / Facebook / Google (Log In and Register): "Unable to log in with <provider>" / "Please try again or log in with a different method.", where "log in with a different method" is a link (`links.logIn`) to the Log In view (approved, Karl, 2026-12-14; wording "a different method" 2026-12-16). Wrong email or password: "Please try again, use a login button above, reset your password, or create an account." (links `resetPassword`, `createAccount`; Karl, 2026-12-16). The One Tap versions say "Please try again or log in with a different method." (`links.differentMethod`, opens the Log In panel in the Standard view).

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
    Then "Unable to log in with <provider>" shows in a banner above the sign-in buttons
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
