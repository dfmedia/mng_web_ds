# Top Nav, variant `BlocksDS Dropdowns` (DRAFT)

> **Draft variant** (Karl, 2026-12-17: "add the design system's new navigation into the design system", marked as a draft; named "BlocksDS…" by Karl the same day). In the Claude design system's code only: Figma's Top Nav (`3949:47041`) doesn't have it yet, and production doesn't either. **Today's Top Nav stays the default** (`variant: 'Default'`), so the Masthead and every canvas look the same until a page picks this one. Wherever it renders it shows the **DRAFT COMPONENT** label. Hand-written: `scripts/component-export/export.py` keeps this `drafts/` folder when it re-exports the Top Nav.

## Source

- Karl's nav explorations, `dfmedia/best_reviews_ui` `explorations/nav/` (`nav-explorations.js`, `nav-explorations.css`, `specs/blocks-top-nav.md`), as on `main` on 2026-12-17 (the 2026-12-16 version, `0915519` and later).
- Figma: WordPress Elements › Homepage › Blocks › [Blocks Top Nav Container `3924:45764`](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3924-45764): Blocks Top Nav Item `3924:47086`, Blocks Nav Dropdown Panel `3924:47391`, Blocks Top Nav `3924:48450`, Blocks Nav Scroll Arrow `3928:58032`; open-menu examples `3924:48491`. If this file and Figma disagree, Figma wins.
- Code: `scripts/claude-design-system/src/components/TopNav/` (`TopNav` with `variant: 'BlocksDS Dropdowns'`; its README in the Claude design system has the props). The Masthead picks it with `navVariant: 'BlocksDS Dropdowns'`.

## What's in it

- **Bar:** 48px, `color/gray/max`, a 1px `color/gray/400` rule at the bottom. Items 8px (`spacing/100`) apart with 12px (`spacing/150`) sides, so labels sit 32px apart, as production; centered when they fit, 8px in at each end.
- **Item:** Noto Sans SemiBold 14 / 26px (`font/size/14`, `font/weight/semibold`), `color/gray/min` (18.4:1 on white). Link (no sub-sections) or Dropdown (a button; the 12px arrow 4px after the label, turning up in 0.18s when open). Hover and Pressed: the label in `color/theme/primary` (4.75:1 or more on every site) with a text underline, the arrow staying `color/gray/min`. Focus: 2px `color/gray/black` ring, 3px in. **Current:** a 3px `color/theme/primary` underline over the bar's rule. **Open:** a 3px `color/gray/400` underline.
- **BestReviews** (the one exception, until BestReviews is established): the item in a `color/theme/tertiary` block, 32px tall, 7px from the top, 4px (`radius/sm`) corners, clear of the bar's rule; its arrow nudges 3px on hover. Its `color/gray/min` label passes 4.5:1 on 7 of the 13 site tertiaries; the other 6 (Mercury News, Baltimore Sun, Hartford Courant, Press Democrat, Modern Earthy, Endless Tributes) need `color/gray/max`.
- **Overflow:** the bar scrolls sideways. At 1280px and up the side with hidden items shows an 8px strip, a 36px slot with the **Nav Scroll Arrow** (part of this variant, not a component of its own; Karl, 2026-12-17: the icon font's `circle-left2` / `circle-right2` at 20px in `color/gray/min`, a 24px target over a white disc, `color/gray/600` on hover) and a 48px fade; below 1280px the fade only. Arrows scroll about 80% of the width in 250ms ease-in-out (instant with reduced motion); they're `aria-hidden` and out of the Tab order.
- **Dropdown panel:** hangs from the item's underline: 2px `color/gray/400` top border, 1px `color/gray/600` sides and bottom, `color/surface/nav-panel` fill, `shadow/lg` (Karl, 2026-12-18; was `0 14px 22px -12px` black 28%); 16px above the first row, 24px under the last, 16px beside the columns (so the sides match the 32px between columns). Columns of up to 4 rows (or the item's `cols`), 220px; rows 36px, Noto Sans SemiBold 14 (SectionMenuItem's look), Title Case, an ellipsis and tooltip when clipped. The first row is the section front. `emphasis` rows are `color/theme/primary` Bold (BestReviews' Deals); `footer` is a row under the columns with the 12px `arrow-right8` (See all reviews). **Third level:** a row with `children` is a header that opens in place (one at a time; Regular rows 16px further in).
- **Layout** (`panelWidth`): `'item'` (default) anchors the panel under its item at 1040px and up, any column count (left edges meet; near the right edge, right edges meet; always inside the bar), the full-width band at 768–1039px; `'full'` is the band from 768px (`panelInset` in from each side); `'mixed'` hugs 1–2 columns under the item and makes 3–4 the band. Below 768px: one full-width list.
- **Open and close:** click only (hover never opens one); pulls down over 0.56s (`motion/duration/560`, `motion/easing/panel`), a 0.16s fade with reduced motion. Closes on Esc, a click outside, focus leaving, following a link, selecting the item again, or **scrolling away** (the page more than 8px, or the bar sideways; focus in the panel goes back to its item). `onOpenChange(index, item)` tells the page, for a scrim.

## The DRAFT COMPONENT label (Karl, 2026-12-17)

- The words **DRAFT COMPONENT**, all caps, centered over the component's box (the bar; an open dropdown hangs below it).
- Noto Sans ExtraBold 800 (`font/weight/extrabold`), one line, **32px or as large as fits** the box's width and height (it shrinks in half-pixel steps; the words are 322px wide at 32px, so they stay 32px from 340px up).
- Color **`#ff00ff`, a raw value on purpose.** It's Figma's `note/fullMagenta`, and the Notes colors (`note/fullMagenta`) never go into the Claude design system: they're notes for where components aren't ready for it (Karl, 2026-12-23), so the label never reads a token (`base.css`, `.mngds-draft-label__text`).
- A heavy drop shadow: `text-shadow: 3px 3px 0 rgba(0,0,0,.85), 4px 6px 12px rgba(0,0,0,.6)`.
- **Hidden from screen readers** (`aria-hidden="true"`) and **never in the way** (`pointer-events: none`): everything in the menu works under it (Karl, 2026-12-17). The label only tells anyone seeing it that the component design is incomplete.
- Code: the runtime's `DraftLabel` (`scripts/claude-design-system/src/runtime.js`, styles in `base.css`), shared by every draft variant.

## Checked 2026-12-17 (headless Chrome, Bold Coastal; Measured Vibrant and Modern Earthy render without errors)

| Width | Label | Under the label |
|---|---|---|
| 340 (Fold) | 32px, centered, fits (322 × 32 in 340 × 48) | a click opens Sportsball's dropdown (the list); scrolling the page closes it |
| 360 (Mobile) | 32px, centered | opens Sportsball (list); closes on scroll |
| 768 (Tablet) | 32px, centered | opens Business (band); closes on scroll |
| 1024 (Tablet landscape) | 32px, centered | opens Politics (band); closes on scroll |
| 1040 (the Chicago Tribune view) | 32px, centered | opens Politics (anchored); closes on scroll |
| 1280 (Desktop) | 32px, centered | opens Politics (anchored); closes on scroll |

The label shrinks when its box is smaller: 19.5px in a 200 × 60 box, 20px in a 400 × 20 box, 23.5px in a 240px-wide Top Nav. Screenshots: `previews/top-nav--blocksds-dropdowns-<width>.png` (the dropdown opened by clicking under the label).

## Still open (from the exploration)

- All 11 Chicago Tribune items fit at 1280 with only 2px to spare on each side: too tight to count on.
- The BestReviews block's near-black label fails 4.5:1 on 6 of the 13 site tertiaries (above).
- The open item's `color/gray/400` underline and the panel's top border are 2.4:1 on white, below 3:1.
- Left out on purpose: the 16px arrow (dropped 2026-12-02) and stacked two-word labels (an exploration option).
- No tokens yet for the raw sizes above (48px bar, 36px slot, 48px fade, 220px columns, the shadow).

## Behavior (Gherkin)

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
