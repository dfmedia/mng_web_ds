- Renamed from OverlayContainers (Karl, 2026-12-08), in Figma too: same component set (`7654:903`), now "Login Panel".
- From Figma (exported 2026-12-14). Every variant is a whole screen: XS-Fold 340×882, SM-Mobile 360×800, MD-TabletVertical 768×1024, LG-TabletHorizontal 1024×768, XL-Desktop 1280×960, with the `color/surface/overlay` overlay (black 33%, Karl 2026-12-10); Social One Tap (NearLogin, and its phone screens) has no overlay (Karl, 2026-12-14). The panel (Modal Frame) is 324px, white, 8px corners (top only when bottom-docked), a 1px `color/gray/400` outline inside (top and sides when bottom-docked), `shadow/lg` (0 8 16, black 20%), and clips its content. HeaderSticky and FooterSticky have no lines; their `shadow/sticky` (0 0 8, black 25%) shows only while the body is cut off: the header once scrolled, the footer while more is below (Karl, 2026-12-14).
- Placement: phones bottom-docked (16px from the top at most, 8px at the sides); tablets and desktop centered (16px top and bottom); the Social One Tap view 80px from the top and 40px from the right. Screens under 340px: the panel is the screen width minus 16px.
- Keyboard (inline drawing): the keyboard area is the Figma mock-up's height (XS 343, SM 386, MD 380, LG 400px); the panel sits 8px above it and 8px from the top at most. Visible areas: XS 539, SM 414, MD 644, LG 368px, so XS, SM and LG are compact (48px header, footer = main button only, "Need an account?" and Terms at the end of the body). Desktop has no on-screen keyboard and One Tap has no fields, so they never show it.
- Fixed mode reads `window.visualViewport` (never hard-coded keyboard heights): the overlay covers the visible area (`top` = offsetTop, `height` = visible height), so a bottom-docked panel rides the top of the keyboard and a centered one stays centered in what's left; it moves with a 220ms ease-out (none with reduced motion). The keyboard counts as open when the visible area is at least 100px shorter than the window.
- Standard view is a modal dialog (`role="dialog"`, `aria-modal`, named by the Body heading, which gets focus on open); Tab wraps inside the panel; Esc and the close button close; the rest of the page is `inert` and scroll-locked; focus goes back on close. Social One Tap is a `region`, not modal, with no overlay over the page, and never takes focus.
- Overlay tap (pointer only, not announced): Never / Always / Only when the form is empty (default; pass `formEmpty`). With a focused field, the tap only closes the keyboard.
- While `footer.loading` (the main button waits), the close button and every control in the body are disabled; on the Loading screen there is no footer and the close button stays active.
- The panel loading screen's 0.5s delay is the page's job: show `body.content: 'Loading'` only if the step is still running after 0.5s.

### Behavior (Gherkin)

```gherkin
Feature: Standard Panel view · Placement
  Scenario Outline: The panel opens
    Given the reader is on a <device>
    When the Standard view opens
    Then the panel is <placement>

    Examples:
      | device            | placement                          |
      | phone (XS, SM)    | docked to the bottom of the screen |
      | tablet or desktop | centered on the screen             |

  Scenario: The keyboard opens on a phone
    Given the panel is docked to the bottom of a phone screen
    When the on-screen keyboard opens
    Then the panel sits on top of the keyboard
    And it is at most the visible area minus 8px tall

  Scenario: The keyboard opens on a tablet
    Given the panel is centered on a tablet
    When the on-screen keyboard opens
    Then the panel stays centered in the visible area
    And if it is taller, it fills the visible area with 8px gaps and the body scrolls

  Scenario: The keyboard closes
    Given the on-screen keyboard is open
    When the keyboard closes
    Then the panel returns to its normal placement

Feature: Standard Panel view · Tap the overlay
  # Setting: Never / Always / Only when the form is empty (default).
  Background:
    Given the overlay setting is "Only when the form is empty"

  Scenario: The form is empty
    Given every field is empty (including autofill) and no field has focus
    When the reader taps the overlay
    Then the panel closes

  Scenario: The form has input
    Given a field has a value
    When the reader taps the overlay
    Then the panel stays open

  Scenario: A field has focus
    Given a field has focus
    When the reader taps the overlay
    Then the field loses focus and the keyboard closes
    And the panel stays open

  Scenario: The close button or Esc
    Given the panel is open
    When the reader selects the close button or presses Esc
    Then the panel closes
```

```gherkin
Feature: Social One Tap view · Placement
  Scenario Outline: The panel opens
    Given the reader is on a <device>
    When the Social One Tap view opens
    Then the panel is <placement>

    Examples:
      | device            | placement                                                 |
      | phone (XS, SM)    | docked to the bottom of the screen                        |
      | tablet or desktop | 80px from the top, right-aligned with a 40px margin-right |

  Scenario: No on-screen keyboard
    Given the Social One Tap view has no text fields
    When the reader uses the panel
    Then the on-screen keyboard never opens
  # If a field is ever added: phones follow the bottom-docked keyboard rules; tablets keep the 80px top anchor and cap the height at the visible area.

  Scenario: The error banner shows
    Given the Social One Tap panel fits on the screen
    When the error banner shows
    Then the panel grows to fit the banner and the sign-in buttons
    And no scroll indicator shows

  Scenario: The panel reaches its tallest
    Given the panel is as tall as the screen allows
    When more content shows
    Then the body scrolls and a scroll indicator shows
  # Tallest: the visible area minus the margins. Tablets and desktop: 80px top anchor, 16px at the bottom. Phones: 16px at the top.

## keyboard
7654:1578 Keyboard rules: one rule for every placement :: Keyboard rules: one rule for every placement
```

```gherkin
Feature: On-screen keyboard · Every panel placement
  # Keyboard-closed placements: see the Placements blocks above.

  Scenario Outline: The keyboard opens
    Given the panel is <placement>
    When the on-screen keyboard opens
    Then the panel <outcome>

    Examples:
      | placement     | outcome                                                                 |
      | centered      | stays centered in the visible area, or fills it with 8px gaps if taller |
      | near login    | keeps its top anchor, at most the visible area minus 8px tall           |
      | bottom-docked | rides the top of the keyboard, at most the visible area minus 8px tall  |

  Scenario: The keyboard opens on a small screen
    Given the visible area with the keyboard open is under 560px
    When the on-screen keyboard opens
    Then the panel is in compact mode
    And "Need an account?" and the Terms row move to the end of the body

  Scenario: A field gets focus
    Given the on-screen keyboard is open
    When a field gets focus
    Then the body scrolls, never the page
    And the field's label is at least 24px below the header
    And its hint or error is fully above the footer

  Scenario: The reader moves to the next field
    Given a field has focus
    When the reader moves to the next field (Next or Tab)
    Then the same scroll rule runs again

  Scenario: The body has more content than fits
    Given the on-screen keyboard is open
    When the body content is taller than the body window
    Then a scroll indicator shows

  Scenario: The keyboard closes
    Given the on-screen keyboard is open
    When the keyboard closes
    Then the panel returns to its keyboard-closed placement

  Scenario: The page behind stays still
    Given the panel is open
    When the reader scrolls
    Then only the body scrolls and the page behind does not move
```

```gherkin
Feature: Keyboard example · Phone (XS), email focused
  # XS Fold 340×882 · Samsung keyboard + toolbar ≈ 343px · visible ≈ 539px (under 560px: compact mode)

  Scenario: The reader focuses the email field
    Given the panel is docked to the bottom of the screen
    When the reader focuses the email field
    Then the panel rides the top of the keyboard and moves up with it
    And the panel is in compact mode: 48px header, footer = Continue only
    And the panel is at most the visible area minus 8px tall
    And the email label sits 24px below the header

  Scenario: The keyboard closes
    Given the panel rides the top of the keyboard
    When the keyboard closes
    Then the panel drops back to the bottom edge at its normal height

  # Build note: bottom: 0 plus translateY(−(innerHeight − visualViewport.height − visualViewport.offsetTop)); max-height from visualViewport.height; re-run on every visualViewport resize and scroll event.
  # Where the page does shrink (e.g. Firefox Android) the same formula returns 0 and still works. QA tests both.
  # iOS reports the final keyboard height at the end of the slide: use a 200–250ms ease-out transition so the move reads as one motion.
  # Focus fields with preventScroll so the browser doesn't also scroll the page.

Feature: Keyboard example · Phone (SM), password focused with an error
  # SM 360×800 · iOS Safari · keyboard ≈ 386px · visible ≈ 414px. iOS does not resize the page: size and place the panel from visualViewport (height + offsetTop) and re-check on every resize or scroll event.

  Scenario: The reader focuses a password field that shows an error
    Given the password field shows an error
    When the reader focuses the password field
    Then the body scrolls so the error is fully visible above the footer
    And the keyboard's form bar does not cover the error

  Scenario: The reader submits from the password field
    Given the password field has focus
    When the reader taps the keyboard's Go key
    Then the form is submitted

Feature: Keyboard example · Tablet portrait, email focused
  # MD 768×1024 · iPad keyboard ≈ 380px · visible ≈ 644px (not compact)

  Scenario: The panel is taller than the visible area
    Given the panel is centered on a tablet in portrait
    When the reader focuses the email field
    Then the header stays full height and the footer keeps the button and "Need an account?"
    And the panel moves to the top of the visible area and caps its height to it
    And the body scrolls

  Scenario: The panel fits in the visible area
    Given the whole panel fits in the visible area
    When the keyboard opens
    Then the panel stays centered in the visible area without jumping to the top

Feature: Keyboard example · Tablet landscape, password focused
  # LG 1024×768 · iPad keyboard ≈ 400px · visible ≈ 368px: the tightest case, less room than on a phone.

  Scenario: Compact mode on a tablet
    Given the panel is centered on a tablet in landscape
    When the reader focuses the password field
    Then the panel is in compact mode: 48px header, footer = main button only
    And the panel stays horizontally centered (or right-aligned for near login)
```
