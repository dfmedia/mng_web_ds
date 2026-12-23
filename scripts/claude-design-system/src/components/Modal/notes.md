- Built 2026-12-14 from the approved proposal (Modal Panels page, section I) and the Figma set `Modal` (`7913:16851`; documentation in Modal Container `7914:42397`). It replaces `ModalsCenter`, which is OLD in Figma (kept only because live designs use it) and was removed from the repo and this design system on 2026-12-14 (Karl). Account Selector Feat. moved to it 2026-12-14 (all 32 modals).
- One layout for both Devices: the card is `width: 100%` with `max-width` 448px (the component token `device-desktop.root.width`) inside a 24px (`spacing/300`) screen margin, so under 496px it is the screen less 24px each side. `width` sets another maximum (Karl, 2026-12-14: widths aren't variants; Reader Dashboard uses 300 to 674px).
- Height: the card never grows past the screen less its margin; when the content is taller, only the body scrolls (`flex: 1; min-height: 0; overflow: auto`) and the header and footer stay.
- Sticky shadows follow the scroll position: the header gets `shadow/sticky` once the body has left the top, the footer while it hasn't reached the end. `scroll` forces the four Figma states for previews (with `inline`, the card takes the Figma variant's height, 388 or 560, and the body is scrolled to the top, middle or end).
- Header right padding: 16px (`spacing/200`) plus the 40px close space (`spacing/500`), as the Figma `Close space` frame, so the title wraps before the close.
- Scroll indicator: the browser's scroll bar is hidden and the Figma indicator is drawn (4px, `color/gray/300`, `radius/sm`, 4px inside the body's top, right and bottom edges), sized to the visible share; never shorter than 24px, as in ModalsCenter.
- A scrolling body with nothing focusable gets `tabindex="0"`, `role="region"` and the title as its name, with a 2px focus ring inside its edge.
- Stacking: fixed mode uses the modal layer (`--mngds-layer-modal`, 1000), above ads and menus.
- Subtitle (`showSubtitle`), Message box (`showMessage`, High, first in the body) and Form Field (`showFormField`, after the text), as the Figma properties added 2026-12-14. The subtitle is the dialog's description (`aria-describedby`).
- On-screen keyboard and compact mode follow the Figma spec and the Gherkin below (visible area from `window.visualViewport`, 8px gaps while the keyboard is open, compact under 560px); the component draws the normal layout, and the page applies those rules while the keyboard is open.

### Behavior (Gherkin)

The same Gherkin as the Figma spec (Modal Container, 2026-12-14). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: Pop-up modal (Modal)
  # role="dialog" aria-modal="true", aria-labelledby = title (an h2), aria-describedby = subtitle (when shown).
  # role="alertdialog" only for a short message that needs an answer.
  # Everything outside the card is inert; render the modal as a direct child of body.

  Rule: Opening and closing

    Scenario: The modal opens
      When the modal opens
      Then the page behind is covered, scroll-locked and can't be reached by Tab or a screen reader
      And focus moves to the title, so a screen reader announces it
      And a phone does not open the on-screen keyboard yet

    Scenario: The close button
      Given the modal is open
      Then its close button is named "Close"
      And it stays inside the card's top-right corner

    Scenario Outline: The reader closes the modal
      Given the modal is open
      When the reader <action>
      Then the modal closes
      And focus returns to the control that opened it, or its replacement, or the start of the main content

      Examples:
        | action                          |
        | selects the close button        |
        | presses Esc                     |
        | selects an inline text link     |
        | clicks or taps outside the card |
      # Clicking outside is for pointers only: it isn't in the Tab order and isn't announced.

  Rule: Keyboard

    Scenario: Tab stays in the card
      Given focus is on the last control (the close button)
      When the reader presses Tab
      Then focus moves to the first control in the card
      # Order: title area, body and its fields, InLineMessage links, footer links and button, then the close button.

    Scenario: The reader submits from a field
      Given a field has focus
      When the reader presses Enter
      Then the form is submitted

    Scenario: A scrolling body with nothing to focus
      Given the body scrolls and holds no focusable control
      When the reader tabs into it
      Then the body takes focus and scrolls with the arrow keys
      # tabindex="0", named by the title.

  Rule: Sticky header and footer

    Scenario: The content fits
      When the modal opens
      Then the header, body and footer show with no shadows
      And no scroll indicator shows

    Scenario Outline: The body scrolls
      Given the body is taller than the space it has
      When the reader has scrolled the body to the <position>
      Then the header shadow is <header>
      And the footer shadow is <footer>

      Examples:
        | position | header | footer |
        | top      | hidden | shown  |
        | middle   | shown  | shown  |
        | end      | shown  | hidden |

    Scenario Outline: Width
      Given a screen <screen> wide
      When the modal opens
      Then the card is <card> wide

      Examples:
        | screen       | card                        |
        | 496px and up | 448px                       |
        | under 496px  | the screen less 24px a side |

  Rule: Scrolling and the on-screen keyboard

    Scenario: The content is taller than the screen
      When the modal opens
      Then the card fills the screen less 24px top and bottom
      And only the body scrolls and a scroll indicator shows
      And the header and the footer stay in place

    Scenario: The keyboard opens
      Given the modal is centered
      When the on-screen keyboard opens
      Then the modal stays centered in the visible area, or fills it with 8px gaps if taller
      And the overlay and card cover the masthead

    Scenario: The keyboard opens on a small screen
      Given the visible area with the keyboard open is under 560px
      When the on-screen keyboard opens
      Then the modal switches to compact mode
      And the links move to the end of the body until the keyboard closes

    Scenario: A field gets focus
      Given the on-screen keyboard is open
      When a field gets focus (including Next or Tab)
      Then the body scrolls, never the page
      And the field's label sits at least 24px below the top of the body
      And its hint or error is fully above the footer

    Scenario: The visible area changes
      Given the on-screen keyboard is open
      When the keyboard changes height or browser bars hide or show
      Then the modal re-fits to the visible area
      # Measured with window.visualViewport on every resize and scroll.

    Scenario: The keyboard closes
      Given the on-screen keyboard is open
      When it closes
      Then the card returns to its normal placement

  Rule: Errors and steps

    Scenario: An error appears
      When an error appears in the modal
      Then the Message box (Priority High) shows first in the body
      And the body scrolls to it, so it is fully visible
      # The Message box has role="alert"; focus stays where it was.

    Scenario: The modal moves to a new step
      Given the reader finished a step, such as entering an email
      When the next step shows, such as "Enter the code"
      Then the title changes and focus moves to it, so the step is announced

  Rule: Motion and zoom

    Scenario: The reader prefers reduced motion
      Given the reader's device asks for reduced motion
      When the modal opens or closes
      Then it appears and disappears without a fade

    Scenario: The reader zooms to 400%
      Given the page is zoomed to 400% (320px wide)
      When the modal opens
      Then compact mode applies, the body scrolls and nothing is cut off

  Scenario: Inline content is not a modal
    Given a form is inline in an article, such as the Regiwall
    When the reader focuses its field
    Then the page scrolls (no scroll lock) until the field and its button sit 16px above the keyboard
```
