- **Its own component since 2026-12-03** (Karl): in Figma it replaces the nav frame each XL Masthead variant had (Home, Article, Section Front, BestReviews; Default and AdFree), and here `Masthead` renders it. Before, the Masthead drew the row itself, in Bold.
- **Clipping** stays the Top Nav's own (`overflow: hidden`, centered), so the row behaves the same inside or outside the Masthead. Figma draws the component at its natural width (1271px with 11 items) and lets the Masthead clip it.
- **`current`** on the Default variant only sets `aria-current="page"`; the visual underline is the draft variant's.
- **Draft variant `'BlocksDS Dropdowns'`** (Karl, 2026-12-17: "add the design system's new navigation into the design system", marked as a draft; named "BlocksDS…" by Karl the same day). A variant of this component, not a new one; the Default stays today's look, so the Masthead and every canvas look the same until a page picks it (`variant`, or the Masthead's `navVariant`). Source: `dfmedia/best_reviews_ui` `explorations/nav/` (`nav-explorations.js` / `.css`, `specs/blocks-top-nav.md`), the 2026-12-16 version (`0915519`); Figma: WordPress Elements › Homepage › Blocks › Blocks Top Nav Container (`3924:45764`), Blocks Top Nav Item `3924:47086`, Blocks Nav Dropdown Panel `3924:47391`, Blocks Top Nav `3924:48450`, Blocks Nav Scroll Arrow `3928:58032`. Figma's Top Nav (`3949:47041`) has no variant property, so `variant` is code only. Spec: `components/wordpress/top-nav/drafts/top-nav--blocksds-dropdowns.md` in the repo.
- **Nav Scroll Arrow is part of the variant** (Karl, 2026-12-17), not a component of its own. It, the item, the fades and the hooks are shared with Tab Nav's draft variant (classes `mngds-blocksds-nav__*`, functions `bdsNav*` in this file).
- **Left out of the exploration on purpose:** the 16px arrow (`arrowSize`, dropped 2026-12-02) and two-word labels stacked (`stacked`, still an option in the exploration, not asked for). The sample content is Fakeville (the exploration shows Chicago Tribune's live sections).
- **Panel shadow: `shadow/lg`** (Karl, 2026-12-18; was `0 14px 22px -12px` black 28%, the BestReviews dropdown's).
- **Raw values** (no token yet; the exploration's spec): 48px bar and items, 26px line, 3px underlines, the 32px BestReviews block 7px from the top, 36px slot, 48px fade, 24px arrow target, 220px columns, 36px rows / 19px line, the 0.18s arrow turn and 0.9s nudge, the 5px third-level row padding, the 5px breadcrumb gaps.
- **SVG chevrons:** the dropdown arrows are SVG chevrons, as the exploration (production uses the IcoMoon `arrow-down` / `arrow-up`). The scroll arrows and "See all reviews" arrow use `Icon` (`circle-left2`, `circle-right2`, `arrow-right8`).
- **The DRAFT COMPONENT label** (Karl, 2026-12-17) is the runtime's `DraftLabel`: centered over the component's box (the bar; an open dropdown hangs below it), Noto Sans ExtraBold 800 (`font/weight/extrabold`), one line, 32px or as large as fits the box's width and height (it shrinks in half-pixel steps; "DRAFT COMPONENT" is 322px wide at 32px, so it stays 32px from 340px up and in the 48px bar), color `#ff00ff`, **a raw value on purpose**: it's Figma's `note/fullMagenta`, and the Notes colors (`note/fullMagenta`) never go into the Claude design system: they're notes for where components aren't ready for it (Karl, 2026-12-23), `text-shadow: 3px 3px 0 rgba(0,0,0,.85), 4px 6px 12px rgba(0,0,0,.6)`. **Hidden from screen readers** (`aria-hidden="true"`) and **never in the way** (`pointer-events: none`): everything in the menu works under it, the items, dropdowns, rows, third level, footer link and arrows (Karl, 2026-12-17: the label only tells anyone seeing it that the component design is incomplete). Contrast (a marker, not shipped text): `#ff00ff` on white 3.14:1, on the black shadow 6.70:1.
- **Contrast:** labels `color/gray/min` on white 18.4:1; current underline `color/theme/primary` 4.75:1 or more; the open `color/gray/400` underline and the panel's top border 2.4:1, below 3:1 (the open panel and turned-up arrow also show it; open in the exploration); Deals primary on `color/surface/nav-panel` 4.75:1 or more; the BestReviews label on 6 site tertiaries needs `gray/max` (above).
- **Masthead:** `navVariant: 'BlocksDS Dropdowns'` (and `navProps`) renders this variant in the XL-Desktop masthead; the Masthead's own rule under the nav is left out then, because the bar draws its own.

### Behavior (Gherkin)

The exploration's Gherkin (`specs/blocks-top-nav.md`), for the draft variant. Behavior only; sizes, colors and tokens are above.

```gherkin
Feature: Top Nav, variant "BlocksDS Dropdowns" (draft)
  # A nav (aria-label "Main") holding a list. Link items are <a>; Dropdown items
  # are a button with aria-expanded and aria-controls, followed by the panel.
  # The arrows are pointer aids: aria-hidden and out of the Tab order.
  # The DRAFT COMPONENT label is aria-hidden with pointer-events: none.

  Rule: Arrows show only on desktop, where more items are hidden

    Scenario Outline: The Top Nav is scrolled <where> on desktop
      Given the Top Nav is 1280px or wider
      And the items are wider than the Top Nav
      When the Top Nav is scrolled <where>
      Then <arrows> over a 48px fade

      Examples:
        | where            | arrows                         |
        | to the start     | the right arrow shows          |
        | between the ends | the left and right arrows show |
        | to the end       | the left arrow shows           |

    Scenario: The items overflow on a touch screen
      Given the Top Nav is narrower than 1280px
      When the items are wider than the Top Nav
      Then a 48px fade shows on each side with hidden items
      And no arrows show

    Scenario: The items fit
      Given the items fit the Top Nav
      When the Top Nav shows
      Then the items are centered and no arrows show

    Scenario: The reader selects an arrow
      Given the right arrow shows
      When the reader selects it
      Then the items slide left by most of the bar's width in 250ms
      # instant with reduced motion

    Scenario: The reader tabs to an item that is cut off
      Given an item is cut off at the edge
      When the item gets keyboard focus
      Then the Top Nav scrolls it fully into view

  Rule: The current section is underlined

    Scenario: A page in a Top Nav section
      Given the reader is on a page in "Sportsball"
      When the Top Nav shows
      Then "Sportsball" has the 3px color/theme/primary underline
      # aria-current="page" on a link item, "true" on a dropdown item.

  Rule: BestReviews is the one exception

    Scenario: The BestReviews item
      Given the Top Nav has a "BestReviews" item
      When the Top Nav shows
      Then "BestReviews" sits in a rounded color/theme/tertiary block
      And it has the 12px arrow and opens the BestReviews dropdown
      # Hover, press, focus and Open as every item. No other item is treated this way.

    Scenario: BestReviews is the current section
      Given the reader is on a BestReviews page
      When the Top Nav shows
      Then the block keeps its fill
      And the 3px color/theme/primary underline shows at the bottom of the bar

  Rule: Items with sub-sections open a dropdown

    Scenario Outline: The reader selects <item>
      Given <item> <has>
      When the reader selects it
      Then <result>

      Examples:
        | item          | has             | result                           |
        | "Opinion"     | no sub-sections | the Opinion section front opens  |
        | "Business"    | 3 sub-sections  | its dropdown opens under it      |

    Scenario Outline: A dropdown opens at <width>
      Given the Top Nav is <width> wide and panelWidth is "item"
      When a dropdown opens
      Then it shows as <layout>
      # Columns of up to 4 rows, 220px. The first row is the section front.

      Examples:
        | width         | layout                                  |
        | 1040px and up | 1 to 4 columns, anchored under the item |
        | 768–1039px    | up to 4 columns in a full-width band    |
        | below 768px   | one full-width list                     |

    Scenario: The dropdown opens
      Given a dropdown is closed
      When the reader selects its item
      Then the panel pulls down from the item's underline over 0.56s
      And the item has the 3px color/gray/400 underline
      And the arrow turns up
      # cubic-bezier(.2,.7,.2,1); with reduced motion, a 0.16s fade.

    Scenario Outline: The dropdown closes
      Given a dropdown is open
      When the reader <does>
      Then it closes and the arrow turns down

      Examples:
        | does                     |
        | selects its item again   |
        | presses Esc              |
        | clicks outside it        |
        | moves focus out of it    |
        | follows one of its links |

    Scenario: The reader scrolls away
      Given a dropdown is open
      When the reader scrolls the page or the Top Nav
      Then it closes and the arrow turns down
      # More than 8px. Scrolling inside the dropdown doesn't count.
      # If focus was in the dropdown, it goes back to the item.

    Scenario: Another dropdown opens
      Given a dropdown is open
      When the reader selects another item that has a dropdown
      Then the first closes and the second opens

    Scenario: The reader opens a category in the dropdown
      Given a dropdown row has subcategories
      When the reader selects the row
      Then it opens in place to the category's page and its subcategories
      And any other open category closes
      # The third level. All categories are closed whenever the panel opens.

  Rule: Hover and press underline the label; hover never opens a dropdown

    Scenario: The pointer rests on an item
      Given the pointer is over an item
      When it rests there
      Then the label turns the site's primary color and is underlined
      # The arrow stays color/gray/min; BestReviews' label stays color/gray/min on its block.

    Scenario: The reader presses an item
      Given the pointer is over an item
      When the reader presses it
      Then it keeps the hover look until released
```
