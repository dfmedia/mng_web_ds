# Tab Nav, variant `BlocksDS With Breadcrumbs` (DRAFT)

> **Draft variant** (Karl, 2026-12-17: "add the design system's new navigation into the design system", marked as a draft; named "BlocksDS…" by Karl the same day). In the Claude design system's code only: Figma's Tab Nav (`3629:44974`) doesn't have it yet, and production doesn't either. **Today's Tab Nav stays the default** (`variant: 'Default'`, the For You tabs), so every canvas looks the same until a page picks this one. Wherever it renders it shows the **DRAFT COMPONENT** label. Hand-written: `scripts/component-export/export.py` keeps this `drafts/` folder when it re-exports the Tab Nav.

## Source

- Karl's nav explorations, `dfmedia/best_reviews_ui` `explorations/nav/` (`nav-explorations.js`, `nav-explorations.css`, `specs/blocks-tab-nav-with-breadcrumbs.md`), as on `main` on 2026-12-17 (the 2026-12-16 version, `0915519` and later).
- Figma: WordPress Elements › Homepage › Blocks › [Blocks Tab Nav With Breadcrumbs Container `3924:46401`](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3924-46401): Blocks Tab Nav Item `3924:49502`, Blocks Tab Nav With Breadcrumbs `3924:56886`; it uses Blocks Nav Scroll Arrow `3928:58032`. If this file and Figma disagree, Figma wins.
- Code: `scripts/claude-design-system/src/components/TabNav/` (`TabNav` with `variant: 'BlocksDS With Breadcrumbs'`); the item, Nav Scroll Arrow and fades are shared with Top Nav's draft (`top-nav--blocksds-dropdowns.md`).

## What's in it

- **A nav of links, not ARIA tabs** (Karl, 2026-12-02): `nav aria-label="Breadcrumb"` › `ol`, then `nav aria-label=<the category>` › `ul` › `a`, every link in the Tab order, `aria-current="page"` on the current one. (This is open item 24a's navigation mode, in the new look.)
- **Which tabs** (Karl, 2026-12-04): on a category's page and its subcategories' pages, the category's subcategories, A to Z, with no tab for the category itself (on the category page no tab is current). The section front (fewer than 2 crumbs): no breadcrumbs, only the tabs (All Reviews, the categories, Deals), 8px in from each edge.
- **768px and up, one 48px row** (`color/gray/max`, 1px `color/gray/400` rule): breadcrumbs 16px (`spacing/200`) in, 16px, a 1px × 24px `color/gray/400` divider, then the tabs (the first label 16px after it). Only the tabs scroll; the overflow pieces sit at the tabs' ends.
- **Below 768px, Stacked** (Karl, 2026-12-03: the only phone layout): the breadcrumbs on a 40px row (8px from the top), then the 48px tab row: 88px. When the trail is wider than its row, its highest levels drop one at a time and the current page always stays ("BABY, KIDS, & TOYS › CAR SEATS" at 360 and 340). It never wraps or scrolls.
- **Breadcrumbs:** the Breadcrumbs component's look (Article Page `1110:19469`: Noto Sans Bold, uppercase) at 14 / 22px (Karl, 2026-12-03; production is 16), `color/gray/min`, a 14px arrow in `color/gray/500` with 5px each side; the last crumb is the current page.
- **Tabs:** Noto Sans Regular 14 / 26px, `color/gray/min` (18.4:1); the current one SemiBold with a 3px `color/theme/primary` underline (4.75:1 or more on every site). Hover / Pressed: the label in primary, underlined. Focus: 2px `color/gray/black` ring, 3px in. 12px sides, 8px apart.
- **Overflow:** as the Top Nav draft: the Nav Scroll Arrow, 36px slot and 48px fade at 1280px and up; the fade only below. A focused tab scrolls into view; the current tab is centered on first show.

## The DRAFT COMPONENT label (Karl, 2026-12-17)

As on the Top Nav draft (see `top-nav--blocksds-dropdowns.md`): centered over the whole component (both rows when Stacked), Noto Sans ExtraBold 800, one line, 32px or as large as fits, `#ff00ff` (a raw value on purpose: the Notes colors never go into the Claude design system; Karl, 2026-12-23), the heavy drop shadow, hidden from screen readers (`aria-hidden`) and never in the way (`pointer-events: none`): everything works under it (Karl, 2026-12-17).

## Checked 2026-12-17 (headless Chrome, Bold Coastal; Measured Vibrant and Modern Earthy render without errors)

Sample: BestReviews › Baby, Kids, & Toys › Car Seats, the 15 subcategories, Car Seats current.

| Width | Layout | Breadcrumbs | Label |
|---|---|---|---|
| 340 (Fold) | Stacked, 88px | BABY, KIDS, & TOYS › CAR SEATS (BestReviews dropped) | 32px, centered over both rows |
| 360 (Mobile) | Stacked, 88px | BABY, KIDS, & TOYS › CAR SEATS | 32px, centered |
| 768 (Tablet) | one row | all three | 32px, centered |
| 1024 (Tablet landscape) | one row, fades | all three | 32px, centered |
| 1040 (the Chicago Tribune view) | one row, fades | all three | 32px, centered |
| 1280 (Desktop) | one row, circled arrows | all three | 32px, centered |

At every width the element under the label's center is a tab link (the label doesn't block it), and a tab given keyboard focus scrolls fully into view. Screenshots: `previews/tab-nav--blocksds-with-breadcrumbs-<width>.png`.

## Behavior (Gherkin)

```gherkin
Feature: Tab Nav, variant "BlocksDS With Breadcrumbs" (draft)
  # A nav (aria-label "Breadcrumb") with the breadcrumb links, then a nav
  # (aria-label = the category's name) with the tab links. Every tab is an <a>
  # in the Tab order; the current page's tab has aria-current="page".
  # The arrows are pointer aids: aria-hidden and out of the Tab order.
  # The DRAFT COMPONENT label is aria-hidden with pointer-events: none.

  Rule: The breadcrumbs show where the page sits

    Scenario Outline: A page <levels> deep
      Given the reader is on <page>
      When the bar shows
      Then the breadcrumbs read <crumbs>

      Examples:
        | levels       | page                 | crumbs                                         |
        | two levels   | "Baby, Kids, & Toys" | "BestReviews › Baby, Kids, & Toys"             |
        | three levels | "Car Seats"          | "BestReviews › Baby, Kids, & Toys › Car Seats" |

    Scenario: The current page's tab
      Given the reader is on "Car Seats"
      When the bar shows
      Then the "Car Seats" tab is SemiBold with the 3px color/theme/primary underline
      And the other tabs are Regular

    Scenario: A category's tabs
      Given the reader is on a category or one of its subcategories
      When the bar shows
      Then the tabs are the category's subcategories, A to Z
      And on the category page itself no tab is current

    Scenario: A section front
      Given the reader is on the BestReviews section front
      When the bar shows
      Then no breadcrumbs show, only the tabs, 8px in from each edge
      And "All Reviews" is the current tab

  Rule: Arrows show only on desktop, where more tabs are hidden

    Scenario Outline: The tabs are scrolled <where> on desktop
      Given the bar is 1280px or wider
      And the tabs are wider than the space after the breadcrumbs
      When they are scrolled <where>
      Then <arrows> over a 48px fade
      # The breadcrumbs stay put.

      Examples:
        | where            | arrows                                    |
        | to the start     | the right arrow shows                     |
        | between the ends | the left and right arrows show            |
        | to the end       | the left arrow shows, next to the divider |

    Scenario: The tabs overflow on a touch screen
      Given the bar is narrower than 1280px
      When the tabs are wider than the space they have
      Then a 48px fade shows on each side with hidden tabs
      And no arrows show

    Scenario: The reader tabs to a tab that is cut off
      Given a tab is cut off at the edge
      When it gets keyboard focus
      Then the tabs scroll it fully into view

  Rule: Below 768px the breadcrumbs get their own row

    Scenario: A phone
      Given the bar is narrower than 768px
      When the bar shows
      Then the breadcrumbs sit on their own 40px row above the tabs
      And only the tabs scroll
      # Layout = Stacked, 88px in all.

    Scenario: The breadcrumbs don't fit on a phone
      Given the bar is narrower than 768px
      And the breadcrumbs are wider than their row
      When the bar shows
      Then the highest levels drop, one at a time, until the rest fit
      And the current page always stays
      # "Baby, Kids, & Toys › Car Seats" at 360 and 340. Never wraps or scrolls. Bold 14, uppercase.

  Rule: Hover and press underline the label, as the Top Nav

    Scenario: The pointer rests on a tab
      Given the pointer is over a tab
      When it rests there
      Then the label turns the site's primary color and is underlined
```
