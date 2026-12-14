- From Figma (exported 2026-12-14): `color/gray/max`, 8px top corners (`radius/lg`), no line under the header. Figma variant Shadow = Off (default) / On: `shadow/sticky` (0 0 8, black 25%) only once the body has scrolled, so content is cut off above (Karl, 2026-12-14). Prop `shadow`; LoginPanel sets it from the body's scroll position.
- The logo (32px tall) is centered across the header; Button In-Line Close (40×40) sits in the top-right corner (absolute, as in Figma). In the panel the header has no side padding, so the logo centers on the whole 324px.
- Compact mode (visible area under 560px: every phone with the keyboard open, iPad landscape): 48px, 8px top and bottom (`spacing/600`, `spacing/100`).
- The close button stays visible but disabled while the main button waits for a quick response; it stays active on the panel loading screen (a reader can close a stuck loading screen).
- The logo is decorative inside the dialog only if the panel title names it; the placeholder logo keeps its accessible name by default.

### Behavior (Gherkin)

```gherkin
Feature: Header
  Scenario: The reader scrolls the body
    When the reader scrolls the panel body
    Then the header stays in place

  Scenario: The keyboard opens on a small screen
    Given the visible area with the keyboard open is under 560px
    When the on-screen keyboard opens
    Then the header shrinks to 48px and shows the logo row only

  Scenario: The keyboard closes
    Given the header is in compact mode
    When the on-screen keyboard closes
    Then the header returns to 64px

  Scenario: The body is at the top
    Given nothing is cut off above the body
    When the panel shows
    Then the header shows no line and no shadow

  Scenario: The reader scrolls the body down
    Given the body is taller than its space
    When the reader scrolls the body down
    Then the header shows its shadow
    # shadow/sticky: 0 0 8px, black 25% (Karl, 2026-12-14)
```
