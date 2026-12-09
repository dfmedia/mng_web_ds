- Built from the Figma set 7874:33517 (4 variants, Priority; exported 2026-12-09). Not called a toast (Karl, 2026-12-09).
- **Panel:** `color/gray/600`, `radius/utility` (5px), `shadow/lg`; padding 8px top and bottom, 48px each side so the centered title never runs under the close; 56px tall.
- **Title:** Noto Sans Bold 16 / 22, centered. Neutral and Confirmation `color/gray/min` (16.0:1 on gray/600), Low `color/feedback/medium` (4.51:1), High `color/feedback/high-error` (4.64:1). Icon 16px in a 16 × 22 box, 8px before it; Confirmation's icon is `color/feedback/low-success` (4.35:1; icons need 3:1).
- **Close:** Button In-Line Close (40 × 40, aria-label "Close"), 8px from the right edge, centered top to bottom.
- **Position:** fixed, centered, 40px (`spacing/500`) above the bottom of the screen plus the safe area, or 40px above the Mobile Adhesion ad (`bottomOffset`). Width: the content column up to 878px; on narrow screens the screen less 16px each side.
- **Timer:** max(6 s, 5 s + 50 ms × title characters) ("Resubscribed" 6 s, 40 characters 7 s); pauses on hover and focus, restarts with the time left when both leave; fades out in 200ms (none with reduced motion).
- Replaces InLineMessage Location=OptOutUnsub / OptOutReSub (status open item 6), which had a green Resubscribed title (4.35:1, fails) and a 6 / 8 / 16px shadow that isn't a token.

### Behavior (Gherkin)

```gherkin
Feature: Status Notice
  # A one-line status at the bottom of the screen; not a toast

  Rule: It appears after something the reader did

    Scenario Outline: The reader <action>
      Given the reader is on the page
      When the reader <action>
      Then a <priority> status notice says "<title>" at the bottom of the screen
      And a screen reader announces it once
      And focus stays where it was
      # role="status"; aria-live="polite"

      Examples:
        | action           | priority     | title        |
        | unsubscribes     | Low          | Unsubscribed |
        | subscribes again | Confirmation | Resubscribed |

  Rule: It stays long enough to read, then goes away

    Scenario Outline: Time passes
      Given a status notice whose title has <characters> characters
      When <seconds> seconds pass with no pointer or focus on it
      Then the status notice fades out
      # duration = max(6000, 5000 + 50 x characters) ms
      # fade 200ms; none with prefers-reduced-motion

      Examples:
        | characters | seconds |
        | 12         | 6       |
        | 40         | 7       |

    Scenario: The reader points at it or tabs to it
      Given a status notice is showing
      When the reader's pointer or focus is on the status notice
      Then its timer pauses until the pointer and focus leave

    Scenario: The reader closes it
      Given a status notice is showing
      When the reader presses the close button
      Then the status notice goes away
      And focus moves to where it was before, if focus was on the notice
      # Button In-Line Close: aria-label "Close"

  Rule: It sits 40px above the bottom of the screen

    Scenario Outline: A status notice appears
      Given <bottom> is at the bottom of the screen
      When a status notice appears
      Then the status notice sits 40px above <bottom>
      # spacing/500; plus the device's safe area

      Examples:
        | bottom                 |
        | the edge of the screen |
        | the Mobile Adhesion ad |
```
