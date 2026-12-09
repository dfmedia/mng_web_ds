- Built from the Figma set 7870:17486 (2 variants, Size; exported 2026-12-09).
- **Panel:** `color/gray/max` with a 1px `color/gray/500` border inside, `radius/utility` (5px). Padding 24 Desktop (`spacing/300`), 16 Mobile (`spacing/200`); title to content 16 / 8.
- **Title:** Noto Sans Bold 20 (`font/size/20`), `color/gray/min` (18.4:1 on white). With a close, the title keeps room for it (16 / 24px).
- **Close:** Button In-Line Close (40 × 40, aria-label "Close") pinned to the top-right corner.
- **Content:** a slot; in Figma it's an instance swap (the form or list is its own component).
- Replaces these old InLineMessage Locations once migrated (status open item 6): DashProfileDisplayName, DashSMSEdit, DashSMSSetUpMVP, DashSMSSetUpv2, DashSubsCCupdate, DashSubscriptionCCinfo, DashSubsAcctShareALL (Panel).
- Focus on close: the panel doesn't know who opened it; the page moves focus back to that control after `onClose`.

### Behavior (Gherkin)

```gherkin
Feature: InLine Panel
  # Forms, lists and settings inside a page: a title, the content, a close
  # The panel is a region named by its title: role="region", aria-labelledby the title (a heading)

  Rule: The panel opens in place

    Scenario: The reader opens a panel
      Given the reader chose to change something, such as "Edit Display Name"
      When the panel opens
      Then it shows in place of what it edits
      And focus moves to the panel's title

  Rule: The close button cancels
    # Button In-Line Close: aria-label "Close", 40 x 40

    Scenario: The reader closes the panel
      Given the panel shows the close button
      When the reader presses it
      Then the panel closes without saving
      And focus returns to the control that opened it
```
