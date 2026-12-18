- Built 2026-11-16 from the 7-variant Figma set (Karl cut it from 21 the same day). Production (design-vs-production 11) differs in 11 places; this component follows the design: Esc and focus return, real links for every row (Log Out included), a scrim that takes the click, newsletter in the logged-in menu, full width at 340px and below, the panel's right edge 54px past the chevron at every width (the closed menu's search space; 24px until 2026-11-17).
- The open panel sits under the trigger (as production: the avatar and up chevron show through its top 48px, 17px down) instead of repeating the avatar inside it, so the trigger keeps focus and its `aria-expanded` state.
- The scrim colors (40% and 50% black) come from production; there is no opacity token, so they are `color-mix()` on `color/gray/black`.
- The payment alert is drawn here (Priority High, HeaderAlert look: `color/gray/600`, `radius/utility`, title `color/feedback/high-error` 4.6:1, text `color/gray/min` 16.0:1) because InLineMessage's alert variants aren't in the system yet (open item 6).
- Chevrons use the icon font's `arrow-down`, `arrow-up` and `arrow-right` at 12px in a 16px box (Figma: arrow-downSMALL, arrow-upSmall, arrow-rightSMALL).
- Masthead draws its closed account area with this component since 2026-11-16.
- 2026-11-17 (Karl): the avatar and chevron are 4px (`spacing/050`) apart. The 0 gap from 2026-11-16 matched production's element boxes but looked too tight: production's caret has 5px of padding inside its box (design-vs-production 11.11).
- 2026-11-17 (Karl): open, the panel's right edge is the closed menu's right edge. The search button's space (16 + 30 + 8px) stays empty, so the avatar and chevron don't move when it opens (was 24px past the chevron). The search icon also sits level with the avatar in every Masthead now (leftover SearchBar padding removed).
- 2026-11-25 (Karl): `showSearch: false` hides the search button but keeps its space, empty (Masthead does this on Obituaries and BestReviews). Production does the same on all 6 review sites' obituaries pages: the search icon is `visibility: hidden`, so its 43–44px stays to the right of the account menu and the account controls sit where they do on every other page. The open panel lines up as usual.
- Stacking (Karl, 2026-11-18): open, the menu lifts itself to the open-menu layer (`--mngds-layer-menu`, 200), so its scrim and panel cover the page and the sticky condensed masthead even when page content sets its own z-index (in the BestReviews hi-fi the page `main` was z-index 1 and covered the open menu). Modals (1000) still go over it.
- 2026-12-07 (For You prototype): logged in, the trigger's default name is "Account menu" (it was "Account menu, <reader name>"). Production (ocregister, logged in, checked 2026-12-04) names it "Account menu dropdown" and shows the reader's picture; "dropdown" is left out because `aria-haspopup` and `aria-expanded` already say it. New `items` for extra rows (gap F8). The Masthead now passes `accountLabel` and `panelLabel` on, and `accountItems` as `items`.
- Found 2026-12-07, logged, not fixed:
  - axe-core's `label-content-name-mismatch` (WCAG 2.5.3, tag wcag21a) flags the logged-in trigger whenever the avatar shows initials ("GM" isn't in the name). It did with the old name too. The initials are `aria-hidden` and decorative, but they are visible text; to clear it the avatar's text would have to stay out of axe's visible-text check, or the name include it. Karl's call.
  - Opening the menu focuses the first link in the panel. For a non-subscriber (Subscribe Now) or a payment alert (Update Payment) that's the header button, not the first row.
  - The fixed rows don't close the menu when chosen (they're links that leave the page); only `items` rows do. A fixed row with both an href and a handler (`logOutHref` and `onLogOut`) only follows the link: the handler is dropped.
  - The "reader active with an alert" preview and UserPic's example still use "Account menu, Gritty McGee, 1 alert" as the override.
- 2026-12-10: the panel slide uses `motion/duration/250` and `motion/easing/ease-in-out`, and the 50% scrim behind the logged-out panel used `opacity/50` with `color/gray/black` (same values; the 40% scrim has no token).
- 2026-12-14 (Karl): the scrim behind the logged-out panel is `color/surface/overlay`, black 33%, like every other overlay (was 50%, production's value; drift 11). Later the same day (Karl): the scrim behind the logged-in menu is `color/surface/overlay` too (was 40%, production's value; drift 11.12).
- 2026-12-18 (Karl: update Account Menu): the 8th Figma variant, **Status=loggedOut, View=Open, Device=(all widths)** (`4014:52303`, added 2026-12-10, "the new menu style; replaces the production-style logged-out panel once Karl approves"), is `status: 'loggedOut', device: '(all widths)'`. The user icon opens the logged-in dropdown (300px under the trigger, `radius/utility` bottom corners, `shadow/lg`, 33% scrim) with Subscribe Now and Log In (Button Primary, 8px above each, 16px below, edges 24px from the sides), a 1px `color/gray/500` line, Contact Us (a row with its chevron), the marketing slot (`marketing`; Figma shows a sample, about 190px tall) and the newsletter sign-up. It uses the same tokens as the logged-in menu (the button rows' 8px is now a base token, since both menus have it). Tab past the last link closes it, as the logged-in menu; the slide-in panel still keeps focus inside. **Karl, 2026-12-18: the logged-out panel behaves as production does today at all breakpoints**: below 1040px the user icon slides the panel in from the right; from 1040px up, Subscribe and Log In with no panel. So the dropdown is only Figma's proposal (`device: '(all widths)'`, never the default); an update that day that made it the default was undone. The slide-in panel's first button reads "Subscribe", as production on all 6 review sites and the 1040px-and-up button (Karl, 2026-12-18: a logged-out menu has the same action items at every width; checked live the same day). Figma's slide-in variant says "Subscribe" too (changed from "Subscribe Now" the same day, Karl: the button matches production).

### Behavior (Gherkin)

The same Gherkin as the Figma spec in WordPress Elements (2026-11-24). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: AccountMenu

  Rule: The closed menu depends on sign-in and screen width
    Scenario Outline: Closed menu, <reader>, <width>
      When the page loads
      Then the masthead shows <trigger>

      Examples:
        | reader     | width         | trigger                               |
        | logged in  | any           | the 30px avatar and a down chevron    |
        | logged out | up to 1039px  | the user icon and a down chevron      |
        | logged out | 1040px and up | Subscribe and Log In buttons, no menu |

  Rule: Logged-in panel
    Scenario: The reader opens the menu
      Given the reader is logged in
      When the reader selects "Account menu"
      Then a 300px panel opens under the trigger
      And the avatar and an up chevron stay where they were
      And the search icon is hidden
      And a 33% black scrim covers the page

    Scenario: The menu on a narrow screen
      Given the screen is 340px wide or less
      When the reader opens the menu
      Then the panel spans the full width

    Scenario: A menu taller than the screen
      Given the panel is taller than the viewport
      When the reader drags the scrollbar or swipes anywhere on the menu
      Then the rows scroll inside the panel
      And the header stays put, with a line below it once scrolling starts

    Scenario Outline: The reader closes the menu: <action>
      Given the menu is open
      When the reader <action>
      Then the menu closes
      And focus goes back to the trigger

      Examples:
        | action                  |
        | presses Esc             |
        | tabs past the last link |
        | selects the scrim       |

  Rule: Logged-out panel (up to 1039px)
    Scenario: The reader opens the panel
      Given the reader is logged out on a screen up to 1039px wide
      When the reader selects the user icon
      Then a 300px panel slides in from the right in 250ms
      And a 33% black scrim covers the page
      And focus stays inside the panel until Esc closes it

  Rule: Keyboard
    Scenario: The reader opens the menu from the keyboard
      Given the trigger has keyboard focus
      When the reader presses Enter or Space
      Then the menu opens
      And focus moves to the first link
      # Tab and Shift+Tab move through the links; every row is a real link, Log Out too

  Rule: Account states
    Scenario Outline: Panel for <state>
      Given the reader is <state>
      When the reader opens the menu
      Then the panel shows <content>

      Examples:
        | state                             | content                             |
        | a non-subscriber                  | "Subscribe Now" under the email     |
        | a subscriber with a payment issue | the "Payment Issue" message         |
        | an anonymous group reader         | "Anonymous User" and the account ID |
```
