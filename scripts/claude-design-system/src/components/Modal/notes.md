- Built 2026-12-14 from the approved proposal (Modal Panels page, section I) and the new Figma set `Modal` (`7913:16851`). It sits beside `ModalsCenter` until Karl approves moving its instances.
- One layout for both Devices: the card is `width: 100%` with `max-width` 448px (the component token `device-desktop.root.width`) inside a 24px (`spacing/300`) screen margin, so under 496px it is the screen less 24px each side. `width` sets another maximum (Karl, 2026-12-14: widths aren't variants; Reader Dashboard uses 300 to 674px).
- Height: the card never grows past the screen less its margin; when the content is taller, only the body scrolls (`flex: 1; min-height: 0; overflow: auto`) and the header and footer stay.
- Sticky shadows follow the scroll position: the header gets `shadow/sticky` once the body has left the top, the footer while it hasn't reached the end. `scroll` forces the four Figma states for previews (with `inline`, the card takes the Figma variant's height, 388 or 560, and the body is scrolled to the top, middle or end).
- Header right padding: 16px (`spacing/200`) plus the 40px close space (`spacing/500`), as the Figma `Close space` frame, so the title wraps before the close.
- Scroll indicator: the browser's scroll bar is hidden and the Figma indicator is drawn (4px, `color/gray/300`, `radius/sm`, 4px inside the body's top, right and bottom edges), sized to the visible share; never shorter than 24px, as in ModalsCenter.
- A scrolling body with nothing focusable gets `tabindex="0"`, `role="region"` and the title as its name, with a 2px focus ring inside its edge.
- Stacking: fixed mode uses the modal layer (`--mngds-layer-modal`, 1000), above ads and menus, as ModalsCenter.
- Not carried over from ModalsCenter: the subtitle, compact mode and the on-screen keyboard rules; the refined design has none of them yet.

### Behavior (Gherkin)

The same Gherkin as the Figma spec (2026-12-14). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: Modal

  Scenario: Content fits
    Given a modal whose content fits in the card
    When the modal opens
    Then the header, body and footer show with no shadows
    And no scroll indicator shows

  Scenario Outline: The body scrolls
    Given a modal whose body is taller than the space it has
    When the reader has scrolled the body to the <position>
    Then the header shadow is <header>
    And the footer shadow is <footer>
    And the scroll indicator shows at the <position>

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

  Scenario: Tall content
    Given content taller than the screen less 24px top and bottom
    When the modal opens
    Then the card fills that height
    And only the body scrolls; the header and footer stay

  Scenario: Close
    When the reader selects the close button
    Then the modal closes
    # role="dialog" aria-modal="true" aria-labelledby=<title id>
```
