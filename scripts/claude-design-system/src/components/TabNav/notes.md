- The bar is `width: 100%` (spec: "Bar: full width"); the root-width tokens (1280 / 360) are the Figma frame widths and are not applied. The nav uses the 1200px token as `max-width` (spec: "max width 1200px, centered").
- The 1px bottom rule has no height token; 1px is from the skeleton (Bottom Border, `top: 41px; height: 1px`). The nav sits above it so the Active tab's 2px underline overlaps the rule, as the spec says.
- The `tab-nav.…nav.tab-list.tab.width` tokens, `.tab.height` (42px) and `.tab.icon-color` are the exported sizes and placeholder color of the nested instances; the tabs hug their labels instead (the exported widths are each variant's own tab hug widths; title case since 2026-11-30).
- **Nav padding** (Karl, 2026-11-03): 8px (`spacing/100`) on both breakpoints and a 1280px max on Desktop, so the first tab's left edge lines up with the page content (the homepage's 8px gutter). Was a 1200px nav with 24px (`spacing/300`) sides at 640px and up and none below.
- **Keyboard** (Karl, 2026-11-04): WAI-ARIA Tabs pattern with **manual activation**. Roving `tabindex` (selected tab 0, others -1, reset on every render so Tab always lands on the selected tab); Left / Right (wrapping), Home / End move focus; Enter / Space select (native `button`). Manual rather than automatic activation because selecting For You can open the Welcome modal. Figma has no keyboard states beyond Focus; this is documented in the spec and in `components/for-you-interaction-and-accessibility.md`.
- 2026-12-10: the scripted slide stays a 250ms constant in JS (`TAB_NAV_SLIDE_MS`), the same value as `motion/duration/250`; the script's ease-in-out curve matches `motion/easing/ease-in-out`.

- **Draft variant `'BlocksDS With Breadcrumbs'`** (Karl, 2026-12-17: "add the design system's new navigation into the design system", marked as a draft; named "BlocksDS…" by Karl the same day). A variant of this component, not a new one; the Default stays today's look (the For You tabs), so every canvas looks the same until a page picks it. Source: `dfmedia/best_reviews_ui` `explorations/nav/` (`nav-explorations.js` / `.css`, `specs/blocks-tab-nav-with-breadcrumbs.md`), the 2026-12-16 version (`0915519`); Figma: WordPress Elements › Homepage › Blocks › Blocks Tab Nav With Breadcrumbs Container (`3924:46401`), Blocks Tab Nav Item `3924:49502`, Blocks Tab Nav With Breadcrumbs `3924:56886`. Figma's Tab Nav (`3629:44974`) has Breakpoint and Overflow, no property this fits, so `variant` is code only. Spec: `components/wordpress/tab-nav/drafts/tab-nav--blocksds-with-breadcrumbs.md` in the repo.
- **Links, not ARIA tabs** (Karl, 2026-12-02): a `nav` of links with `aria-current="page"`, every link in the Tab order. This is the navigation mode open item 24a asked for (there called `variant="nav"`), in the new look.
- **Shared pieces:** the item, the Nav Scroll Arrow (part of the variant, not a component of its own; Karl, 2026-12-17), the fades and the width / scroll hooks are Top Nav's draft's (`mngds-blocksds-nav__*`, `bdsNav*` in TopNav's code). The breadcrumbs are drawn here: the design system has no Breadcrumbs component yet (Article Page `1110:19469` in Figma).
- **The DRAFT COMPONENT label** is the runtime's `DraftLabel` (see TopNav's notes): centered over the whole component, Noto Sans ExtraBold 800, 32px or as large as fits, `#ff00ff` (a raw value on purpose: the Notes colors (`note/fullMagenta`) never go into the Claude design system: they're notes for where components aren't ready for it (Karl, 2026-12-23)), the heavy drop shadow, hidden from screen readers (`aria-hidden`) and never in the way (`pointer-events: none`): every breadcrumb, tab and arrow works under it (Karl, 2026-12-17).
- **Raw values** (no token yet; the exploration's spec): 48px rows, the 40px breadcrumb row, 1px × 24px divider, 22px breadcrumb line, 5px around the separator, plus Top Nav draft's.
- **Contrast:** tabs and breadcrumbs `color/gray/min` on white 18.4:1; the current tab's primary underline 4.75:1 or more on every site (SemiBold and `aria-current` mark it too); the `color/gray/500` separator is decorative (`aria-hidden`).

### Behavior (Gherkin)

The same Gherkin as the Figma spec (2026-11-24). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: Tab Nav
  # ul role="tablist" with an aria-label; each tab is a button with role="tab", aria-selected and aria-controls (its panel's id).
  # Each panel is role="tabpanel" with aria-labelledby (its tab's id). Scrollbar hidden.

  Rule: Keyboard (WAI-ARIA Tabs, manual activation)

    Scenario: The reader tabs into the bar
      When the reader presses Tab to reach the bar
      Then focus lands on the selected tab only

    Scenario Outline: The reader moves between tabs
      Given a tab has focus
      When the reader presses <key>
      Then focus moves to <target>

      Examples:
        | key         | target                                      |
        | Right Arrow | the next tab (from the last, the first)     |
        | Left Arrow  | the previous tab (from the first, the last) |
        | Home        | the first tab                               |
        | End         | the last tab                                |

    Scenario: The reader selects a tab
      Given a tab has focus
      When the reader presses Enter or Space
      Then that tab becomes the selected tab and its panel shows
      And focus stays on the tab
      # Manual activation, because choosing For You can open the Welcome modal.

  Rule: More tabs than fit (option C1, Karl 2026-11-24)
    # The bar stays full width; tabs 8px apart. Fade 48px; chevron 36px, 16px arrow icon in gray/300, no fill or shadow.
    # Chevrons are aria-hidden and out of the Tab order: keyboard users use the arrow keys.

    Scenario: The bar first shows
      Given the tabs are wider than the bar
      When the page loads
      Then the tab at the right edge shows part way and fades out
      And a right chevron shows at the edge, with no left chevron
      # the edge tab always shows part way: if it wouldn't, the gap narrows or widens in 4px steps (12, 4, 16px)

    Scenario: The reader selects the right chevron
      Given there are more tabs to the right
      When the reader selects the right chevron
      Then the tabs slide left by about one screen in 250ms, ease-in-out
      # the same speed as the section menu drawer (Push Nav)
      And a left chevron and a left fade show

    Scenario Outline: The reader scrolls to <end>
      When the reader swipes, scrolls or uses a chevron to reach <end>
      Then the <side> chevron and fade go away
      And every tab at that end shows in full

      Examples:
        | end           | side  |
        | the last tab  | right |
        | the first tab | left  |

    Scenario: A keyboard user reaches a hidden tab
      When the reader arrows onto a tab that is cut or hidden
      Then the list scrolls so that tab shows in full

    Scenario: The width changes
      When the reader rotates the device or resizes the window
      Then the partly shown tab, the fade and the chevrons are measured again

    Scenario: The reader prefers reduced motion
      Given the reader's device asks for reduced motion
      When the reader selects a chevron
      Then the tabs jump instead of sliding
```

For the draft variant, the exploration's Gherkin (`specs/blocks-tab-nav-with-breadcrumbs.md`; its repeated phone scenario kept once, with the 14px type):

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
