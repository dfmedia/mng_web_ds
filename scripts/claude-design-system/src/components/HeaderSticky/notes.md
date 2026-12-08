- From Figma (2026-12-08): `color/gray/max`, a 1px `color/gray/500` bottom border, 8px top corners (`radius/lg`), a drop shadow blur 8px, #000000 at 25% (raw: no shadow token matches). The Embedded Login page's spec text puts the corners and shadow on the panel; in Figma they are on the header, so they are here.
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
```
