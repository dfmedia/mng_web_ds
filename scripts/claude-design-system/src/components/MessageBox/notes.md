- Built from the Figma set 7870:17287 (42 variants; exported 2026-12-09). Priority × Placement × Size × Message style; Menu is Mobile only, Italic is for Neutral and Low only.
- **Panel:** `color/gray/600`, `radius/utility` (5px). Header adds a `color/gray/max` band: 8px top and sides, 16px below.
- **Spacing** (matches today's InLineMessage): padding Header Desktop and Page Desktop 24, Header Mobile, Page Mobile and Menu 16, Modal 8; title to message Page Desktop 16, the rest 8; text to button Header, Menu and Page Desktop 16, Page Mobile and Modal 8. Header Desktop puts text and button in a row; every other variant stacks them and centers the button.
- **Title:** Noto Sans Bold 16 / 22. The 16px icon sits in a 16 × 22 box, 8px before the title, row top-aligned, so it stays on the first line when the title wraps. Colors on `gray/600`: High `color/feedback/high-error` 4.64:1, Low `color/feedback/medium` 4.51:1, Neutral and Confirmation `color/gray/min` 16.0:1. Confirmation's green (`color/feedback/low-success`, 4.35:1) is on its icon only (icons need 3:1).
- **Message:** Noto Sans Regular 16 (Modal Mobile 14), `color/gray/min` (16.0:1). Italic only when the reader can't act and has to wait. Links: `color/theme/primary-dark` with its 1px underline (4.77:1 or more on `gray/600` in every theme; `primary` is 4.13:1 on Orlando Sentinel). Production still uses `primary` there: design-vs-production 41.1.
- **Close:** Button In-Line Close (40 × 40) pinned to the top-right corner; the title row keeps room for it (40px less the padding: 16 / 24 / 32) only when it shows.
- **Details:** a slot under the message (customer-service hours, a payment mark, app-store badges and a QR code). Which kind-of-device content shows is decided by each message's own rule, not by a variant.
- The Embedded Login error banners are this component (High, Modal, Mobile); `ErrorBanner` here draws them with it. The old Figma Error banner set was deleted 2026-12-23; every screen uses the Message box directly.
- The old InLineMessage (2776:2) moved to Reader Dashboard v2.0 (2026-12-21) and its instances move to the Message box, InLine Panel and Status Notice (status open item 6). `InLineMessageDashSubsNonSub` was retired on 2026-12-23 (Karl): it is the Message box, Low, Page. Its old name still works (`MessageBoxDashSubsNonSub` maps the old props: `device`, `description`, `buttonLabel`, `linkLabel` …) so the For You prototype keeps working.
- 2026-12-10 (Karl, For You): **Show link**, an optional second action. `link: { label, href, onClick }` adds a Button Linkstyle 8px (`spacing/100`) under the Button Primary, both centered, at both sizes (as a modal's footer); new in Figma the same day (Show link, an Actions stack around the button). Its label and hover box use `color/theme/primary-dark` (links on gray/600: 4.77:1 or more in every theme; `primary` is 4.13:1 on Orlando Sentinel). The exported token paths for the button moved under `actions` (`…content.actions.button.*`); this code doesn't use them.

### Behavior (Gherkin)

```gherkin
Feature: Message box
  # Messages only: an icon and a title, a line or two of text, maybe a button or a close

  Rule: The priority sets the icon and the title color

    Scenario Outline: A message shows
      Given a <priority> message
      When it shows
      Then the title is <title color>
      And the icon is <icon>

      Examples:
        | priority     | title color         | icon                              |
        | Neutral      | gray/min            | info2, gray/min (or none)         |
        | Confirmation | gray/min            | checkmark3, feedback/low-success  |
        | Low          | feedback/medium     | notification2, feedback/medium    |
        | High         | feedback/high-error | yield-filled, feedback/high-error |

  Rule: A message that appears after something the reader did is announced
    # High: role="alert"; the others: role="status"; none for messages already on the page when it loads

    Scenario: A message appears after an action
      Given the reader just did something
      When a message about it appears
      Then a screen reader announces it once
      And focus stays where it was

  Rule: The reader can close a message that shows the close button
    # Button In-Line Close: aria-label "Close", 40 x 40

    Scenario: The reader closes the message
      Given the message shows the close button
      When the reader presses it
      Then the message goes away
      And focus moves to the next control after where the message was

  Rule: The icon sits on the title's first line

    Scenario: The title wraps
      Given a title longer than one line
      When it wraps
      Then the icon stays centered on the first line

  Rule: The header bar follows the screen size

    Scenario Outline: A Header message on a <size> screen
      Given a Header message
      When the screen is <size>
      Then the title and the message are <arrangement>

      Examples:
        | size    | arrangement                            |
        | Desktop | in a row, with the button at the right |
        | Mobile  | stacked, above a centered button       |

  Rule: A message the reader can only wait out is italic
    # Message style = Italic; Regular when the reader can act now

    Scenario Outline: The reader <situation>
      Given a <priority> message that says "<message>"
      When it shows
      Then the message is Noto Sans <style>
      And the title stays Noto Sans Bold

      Examples:
        | situation               | priority | message                                  | style   |
        | has to wait for a reset | Low      | Your gift article allowance will replen… | Italic  |
        | can act now             | Neutral  | Simply click the Save icon on any artic… | Regular |

  Rule: Links in a message look like links
    # color/theme/primary-dark, underlined: 4.77:1 or more on gray/600 in every theme
    # (color/theme/primary is 4.13:1 on Orlando Sentinel and 4.50:1 on Daily Herald)

    Scenario: A message names something the reader can open
      Given a message with a link in its text
      When it shows
      Then the link is color/theme/primary-dark and underlined
      And the rest of the message stays color/gray/min

  Rule: A second action is a link under the button
    # Show link: Button Linkstyle, 8px (spacing/100) below the Button Primary, both centered
    # Its label is color/theme/primary-dark on gray/600

    Scenario: The message offers a second, lighter action
      Given a message with the button "Subscribe Now"
      When it also offers "Log In"
      Then "Log In" shows as a link-style button under "Subscribe Now"
      And both are centered
```
