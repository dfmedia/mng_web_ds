- **All six pages** (Home 2026-10-30; Section Front, Article, Obituaries and Dashboard added the same day for the For You prototype; BestReviews 2026-11-25). All 110 Figma variants are drawn in the preview (pick the page at the top).
- **Skip to content** (Karl, 2026-12-01; WCAG 2.4.1): the masthead's first focusable element, before the condensed bar, on every page and state. Production (all 6 review sites, checked 2026-12-01) renders it from our WordPress theme: `<a href="#content" class="sr-only">Skip to content</a>`, the first thing in `body`, visually hidden until focused, then white underlined Helvetica 19.2px on `var(--primary)`, padding 10px 30px, bottom-right radius 5px, at the top left of the page. Here: Noto Sans Regular 19 (`font/size/19`), line height 100%, underlined, `color/gray/max` on `color/theme/primary` (4.75:1 or more on all 96 sites with a primary; themes: Bold Coastal 5.5:1, Measured Vibrant 6.9:1, Modern Earthy 5.2:1), padding 8 / 32px (`spacing/100`, `spacing/400`; Karl picked them for production's 10 / 30px), bottom-right `radius/utility`, about 198 × 35px; two states, as production: hidden (1 × 1px, clipped; screen readers still read it) and focused, with a 2px `color/gray/black` focus outline tight to the link, no gap, as production's (Karl, 2026-12-02; production's ring is the browser's default blue); no hover or pressed change (Figma: the Skip Link set, State = Default / Focus, 2026-12-02). It sits in a zero-height positioned wrapper at the top of the full masthead, never on the pinned bar: focusing it while the bar is pinned scrolls back to the top, as production. Following it moves focus to `skipTo` (default `#content`) and adds `tabindex="-1"` if the target can't take focus. While the bar can pin, the Masthead sets `scroll-padding-top: 65px` on the scroll root (2026-12-02), so the target and focused controls land below the 64px bar and its rule (WCAG 2.4.11). Production's link sits outside `#page`, so it picks up the theme's default primary instead of the site's on Denver Post, Orlando Sentinel and The Morning Call (design-vs-production 9.5). Production's keyboard behavior (focus doesn't move, no scroll padding for the pinned bar, the jump lands on the Top Leaderboard ad): design-vs-production 9.6. Karl keeps `#content` as the default target (2026-12-02); a page can pass `skipTo: '#main'`.
- **Section name link** (Karl, 2026-12-01; Kristen's BestReviews ask): `sectionHref` / `onSectionClick` make the section name a link to its section front on Section Front, BestReviews and Article (the weather-row name, and Article's condensed-bar section). Production links it on article pages (`div.section-header > a`, all 6 review sites) in the name's color, no underline and no hover change, so this does the same with the masthead's focus outline. A Section Front's own name stays plain text (production: `h1.section-header`); here it's a paragraph, because pages supply their own H1.
- **Section Front / Article** (1040px and up): the logo moves to the middle of the menus row and the section name (Noto Serif Bold 40, line height 100% on Section Front, Article and BestReviews, as production on the 6 review sites (40px / 40px; Karl, 2026-11-25), `color/theme/primary`, 5.2–6.9:1 on white across the three themes) takes its place in the weather row. Section Front's Top Nav is the section's **sub-section list** (Figma's "Sub-Section Nav" of "Sub-Section List Item"s: Food & Drink … Amusement Parks, Shopping), the same with or without ads (Karl, 2026-11-25: the AdFree variant had dropped Shopping, and both said "Amusements Parks"); its `nav` is labelled with the section name. Production shows the section's own subnav menu at 1040px and up and hides it below (`.nav-primary-bottom`, denverpost.com/things-to-do, 2026-11-25), so the smaller Section Front variants have none. Article keeps the main nav. **Section Front name row** (Figma rebuilt 2026-11-24, here 2026-11-25): three equal columns (weather, name, sponsorship) in a grid, the name centered with line height 100% and `overflow-wrap: anywhere`, so a long name wraps onto two lines and the row (64px minimum) grows, and a word wider than its column breaks with no hyphen (production on the 6 sites at 1728px). Article's row isn't rebuilt in Figma, so it keeps the old flex row; at 1040px and up with ads it's 66px (8px around the sponsorship), as Home and Section Front. Below 1040px both match Home. Article's condensed bar at 1040px and up: 64px hamburger, 176×36 logo, the section name (`color/theme/primary-dark`, 5.8–9.3:1) and headline (`color/gray/min`) in Noto Serif Bold 16 on one line with an ellipsis, and the share bar, which is the `SocialButtons` component (Karl, 2026-11-12; Theme = Bold Coastal as in Figma, or `shareTheme`): Save with its divider, then Facebook, Reddit, X, Email, Link, Gift in SocialButtons' order. The account menu is hidden in that bar, as in Figma. Figma's XL Article bar has the logo touching the section name (open item); here the row has its 14px gap.
- **BestReviews** (Karl, 2026-11-25): the Section Front with two changes, for the BestReviews landing page and its category pages (sub-sections): the sub-section list is the BestReviews categories, alphabetical, then Deals (`Baby, Kids, & Toys` … `Sports, Outdoors, & Travel`, `Deals`; BestReviews UI decisions log, Miscellaneous hidden), and there is no search button by the account menu (`showSearch` false; the page's own BestReviews search replaces it). The section name defaults to "BestReviews". Everything else, ads included, is the Section Front's; BestReviews pages themselves run without ads (`adFree` or `ads: false`).
- **No search button on Obituaries, its space kept** (Karl, 2026-11-25): production's obituaries hide the search icon but keep its space (`visibility: hidden`, 43–44px, on all 6 review sites' obituaries pages, checked 2026-11-25), so the account controls sit where they do on every other page. Masthead passes `showSearch: false` to AccountMenu on Obituaries and BestReviews, which keeps the empty space; `showSearch` overrides it on any page. Figma's Obituaries variants match (the Search frame at 0% opacity, 2026-11-25).
- **Obituaries:** 40px top padding at 1040px and up, 8px at 640–1039px; the page title (at 1040px and up it's the Section Front name: Noto Serif Bold 40, line height 100%, as production's `.section-header` on all 6 review sites' obituaries pages (Karl, 2026-11-25); 26 below, also line height 100% (production 1.6em = 25.6px, line height 1em, at 320–1039px); `color/theme/primary`). Section Front, Article and BestReviews show no section name below 1040px: production hides the whole name row there (`.nav-primary-middle { display: none }` below 1040px on all 6 review sites); only obituaries keep it (`.obits-content-header`). Sub-sites with their own logo (e.g. The Know) get a separate mobile logo bar below 1040px (`.tribune-logo-header.mobile-logo`, `subsite-custom` background), not drawn in Figma yet; Sponsorship 1 300x50 to the right of the title at 800px and up (a hidden 300px twin on the left keeps the title centered), under it below 800px, and no Top Leaderboard. Then the Obits Nav: the search field (16px placeholder, 1px `color/gray/300`, radius 3px at 640px and up; 14px, 1px `color/gray/min`, `radius/sm` below; placeholder `color/gray/200`, 6.6:1), `search` and `equalizer2` (filter) at 26px, "Powered by" (12px, uppercase, 10% tracking at 640px and up; sentence case, no tracking below, as in Figma) with the Endless Tributes logo (106×28; 75×20 below 640px), and Submit an Obituary (`color/theme/primary`, `radius/utility`, Noto Sans Bold 16 `color/gray/max`, 5.2–6.9:1). Below 640px the logo is 100×20 and the panel has a 1px `color/gray/min` bottom edge. The condensed state keeps the bar and the Obits Nav.
- **Obituaries title and ads** (Karl, 2026-10-30): the title is centered horizontally and vertically in its row at every width, and the Sponsorship 1 300x50 shows wherever ads are expected (Default). At 800px and up it sits right of the title; below 800px it has its own centered row under the title (Figma updated the same day: the old 801px offset title row had pushed the ad off the frame). AdFree has no ad.
- **Dashboard** (Reader Dashboard): always logged in (the avatar) and no ads; Figma has Default and Scrolled only. 1040px and up: menus row with an empty middle, then an 80px row with the weather bug, the 235×48 logo and an empty right column, and the rule. 800–1039px: the 64px bar and the rule. Below 800px: the bar, the rule and NavMenu (View = Closed): "Reader Dashboard" Noto Serif Bold 26 `color/gray/min` and a 16px `arrow-down` (Figma `arrow-down2`, not in the icon font), 40px tall, 16px left padding, 1px `color/gray/min` bottom edge.
- **Endless Tributes logo:** partner artwork (WordPress Elements `456:3443`), inlined as SVG from the Figma export with its own colors (`#141414`, `#A7A6A3`, white); not themed.
- **Scroll behavior:** the condensed masthead sits in a zero-height `position: sticky` wrapper just before the header (so it takes no space whatever its height, and is pinned to the top of the scroll area from the start; until 2026-11-16 it came after the header, so it appeared under the full masthead and only reached the top once the whole masthead had scrolled away), shown when an IntersectionObserver sentinel inside the header leaves the scroll area. At that moment the full masthead is hidden but keeps its space, the way production swaps its header for an empty `.header-placeholder` of the same height (denverpost.com at 1728px, 2026-11-16: header 226px, placeholder 224px), so only one masthead shows and the page doesn't jump; the Top Leaderboard, which is outside production's header, stays and scrolls away. The switch is instant, as in production (the condensed bar's 150ms fade-in was removed 2026-11-16: with 55px it showed both mastheads, or neither, for a moment). The sentinel is 1px and ends at the threshold, so a threshold of 55 switches at 56px of scrolling, as production (checked in a headless render 2026-11-16). Thresholds on Home, Section Front and Article: 55px at 1040px and up and 1px below, from production. On denverpost.com and mcall.com (checked 2026-11-16 in a 1728px window) `header.site-header` gets `.headroom--not-top` and becomes `position: fixed`, 65px tall (64px row + 1px rule), at 56px of scrolling, and is still the full masthead at 55px; the condensed bar stays shown scrolling down (`headroom--unpinned`) and back up (`headroom--pinned`) and never hides (`components/navigation.md` §2.2). Below 1040px the 65px row stays pinned and only the ad scrolls away. Until 2026-11-16 the 1040px-and-up threshold was 450px, read from the 2026-09-15 audit's "after ~450px scroll", which was how far that check scrolled, not production's offset. 1040–1279px wasn't measured separately; the same offset is used across XL-Desktop. Obituaries and Dashboard switch once the whole masthead has scrolled away (no production measurement yet).
- **Device from the width**, not the viewport, so several mastheads at different widths can sit on one canvas (ResizeObserver on the header). Breakpoints are the WordPress grid (1040 / 800 / 640); XS-Fold is used below 360px (Figma builds it at 340px; production treats everything below 640px the same except the ad size).
- **shadow/masthead** (WordPress Elements effect style, production values on purpose): exported 2026-12-10 as `shadow.masthead` (`tokens/wordpress/shadow.tokens.json`); the condensed bar uses `var(--mng-shadow-masthead)` (0 3px 3px 0, black 25%).
- **Raw values from the token file** with no variable: the 14px minimum gap in the weather row, the 440px empty middle of the 1040px menus row, and the monogram avatar's `#FF702C` (UserImage; initials `color/gray/min`, 6.7:1).
- **Icons:** the account chevron is `arrow-down` at 12px, in a 16px box (Figma uses `arrow-downSMALL`, a 12 × 8 arrow in a 16px icon, which isn't in the icon font; the font's `arrow-down` at 12px draws the same 12px-wide arrow. It was 10px until 2026-11-09). The weather bug's tornado is an external Figma library icon, inlined as SVG from the Figma export.
- **Logo:** the placeholder logos' Fakeville Daily News stacked art (same artwork as the Figma masthead), 235×48 at 800px and up and 147×30 below.
- **Top Nav** is the `TopNav` component (its own component in Figma and here since 2026-12-03, Karl; items Noto Sans SemiBold 15 / 26px, Bold before). It keeps the Figma Default's 11 items and clips at both edges at 1040–1322px, as production does (design-vs-production 9.1). The Figma AdFree variant shows 7 items; here both use the same list (`navItems` changes it).
- **Trending is the `TrendingBar` component** (its own in Figma and here since 2026-12-04, Karl); `trending` and `trendingLabel` pass through to it.
- **Trending lines up with the page content** (Karl, 2026-12-04): at 1040px and up the Trending row's sides follow the page content column, 1280px centered with 8px (`spacing/100`) sides, the same column as the Tab Nav and the homepage zones. Its side padding is `max(spacing/100, (100% − 1280px) / 2 + spacing/100)`, where 100% is the masthead's width (the masthead is full width, as production's header), so "TRENDING:" starts where the content starts: 8px at 1040 and 1280px, 88px at 1440px, 328px at 1920px (it was a fixed 40px, `spacing/500`). The list is clipped the same distance from the right (a `clip-path` on the list, so the links' focus outline isn't cut at the top, bottom or left). 1280px is `breakpoint/wordpress-grid/xl` (the WordPress grid's 1280 container; there's no layout-width token yet). Only the Trending row changed: the Top Nav stays centered and clipped at both edges, and the rule and the condensed bar are as before. Figma's XL-Desktop variants are drawn at 1040px, so they show 8px; Figma clips the row at the frame's edge, 8px further right than here. Production (all 6 review sites, 2026-12-04): its Trending has its own 1280px wrapper with 5px sides centered on the window, scrollbar included, while the content is a 1300px column with 10px sides centered on the page, so it's 5–12.5px off the content (design-vs-production 9.8). Pages that set their own Trending padding (the For You prototype did) no longer need to.
- The 1040px menus row's Subscribe / Log In are `ButtonPrimary` with their 8px side margin removed (UserStatus instances carry it as padding inside the 15px gap).
- Not built: the open section menu drawer (SectionMenu, View = Open), the account dropdown (AccountMenu, View = Open) and the open search field (SearchBar, Status = Open). They're exported to `components/wordpress/` for later.
- The Weather Bug temperature is a third-party widget and stays Helvetica Bold, in Figma and here (Karl, 2026-10-30): `Helvetica, Arial, sans-serif` (Arial where Helvetica isn't installed). The date and E Edition link are Noto Sans.
- **Fixed 2026-10-30:** the 800–1039px and 640–799px rules never applied (the CSS used `--lg-tableth` / `--md-tabletv`; the class names are `--lg-tablet-h` / `--md-tablet-v`). The 800–1039px bar now spreads its three columns and the 640–799px hamburger is 88px, as in Figma.
- **Raw values on the other pages:** the 3px search-field radius (no radius token; `radius/sm` is 4px), the 10% "Powered by" tracking (no letter-spacing token), the 14px title-row gap and the 2px gap in the small "Powered by" lockup, all from Figma.
- 2026-12-07 (For You prototype): `accountLabel`, `panelLabel` and `accountItems` reach the AccountMenu (the account props object never had `accountLabel`, so a page couldn't name the button, and React warned about an unknown `accountLabel` attribute on the header). Found, not fixed: the object also leaves out `searchLabel`, `subscribeLabel` and `logInLabel`, which the account area reads, and none of the menu's row links or handlers (`readerDashboardHref` … `logOutHref`, `onLogOut`), so in the Masthead every fixed row goes to `#` and Log Out does nothing.
- 2026-12-10 (For You, Karl's Dec 7 list): `loggedIn` is its own setting. Before, `adFree` set both the avatar / account menu and no ads; now `loggedIn` sets the account area and `adFree` only the ads (Sponsorship 1 at 1040px and up and the Top Leaderboard). A standard subscriber is `loggedIn: true, adFree: false`. `loggedIn` defaults to `adFree`, so pages that pass only `adFree` don't change. Figma's Masthead has no logged-in-with-ads variant (State = Default, AdFree, Scrolled, AdFree-Scrolled); this combination is drawn in code from the same parts (AccountMenu, AdBlocks).

### Behavior (Gherkin)

The same Gherkin as the Figma spec (2026-11-24; skip link and section name link 2026-12-01; Trending alignment 2026-12-04). Behavior only; sizes, colors and tokens are in the spec above.

```gherkin
Feature: Masthead
  # A header landmark; the section links are in a nav (aria-label "Main").
  # The hamburger is a button with aria-expanded; search is a button with a label.

  Rule: "Skip to content" comes first (WCAG 2.4.1)

    Scenario: The reader starts tabbing through the page
      Given the page has just loaded
      When the reader presses Tab
      Then "Skip to content" shows at the top left of the page, over the masthead
      # <a href="#content">, the first focusable element; visually hidden until focused.
      # Focus: a 2px color/gray/black ring, tight to the link. No hover or pressed change.

    Scenario: The reader follows the skip link
      Given "Skip to content" has focus
      When the reader presses Enter
      Then focus moves to the main content, past the masthead
      # skipTo sets the target (default "#content", as production).

    Scenario: The reader tabs past it
      Given "Skip to content" has focus
      When the reader presses Tab
      Then the link is hidden again and focus moves to the first masthead control

    Scenario: The bar is pinned
      Given the reader has scrolled down and the bar is pinned
      When focus moves back to "Skip to content"
      Then the page scrolls to the top and the link shows over the full masthead
      # As production: the link sits at the top of the page, never on the bar.

  Rule: The Section Front name wraps instead of being cut

    Scenario Outline: A Section Front at 1040px and up
      Given the section is named <name>
      When the page loads
      Then the name is centered under the logo <how>

      Examples:
        | name                           | how                                                |
        | "Things To Do"                 | on one line                                        |
        | "Restaurants, Food And Drink"  | on two lines, and the row grows taller             |
        | one word wider than its column | with the word broken onto the next line, no hyphen |

  Rule: The section name links to its section front when the page gives it one

    Scenario Outline: The section name on a <page> page
      Given the page <link>
      When the masthead shows
      Then the section name is <what>
      # sectionHref sets the link; it keeps the name's color and type, no underline.

      Examples:
        | page                    | link                 | what                         |
        | Section Front           | gives no link        | plain text (the page itself) |
        | Article                 | links to its section | a link to that section front |
        | BestReviews sub-section | links to BestReviews | a link to BestReviews        |

  Rule: A Section Front's Top Nav lists its sub-sections (1040px and up)

    Scenario Outline: A Section Front or BestReviews page at 1040px and up
      Given the reader is on a <page> page
      When the page loads
      Then the Top Nav lists <items>
      # nav aria-label = the section name.

      Examples:
        | page          | items                                      |
        | Section Front | the section's sub-sections                 |
        | BestReviews   | the BestReviews categories, then "Deals"   |

    Scenario: A Section Front below 1040px
      Given the screen is narrower than 1040px
      When the page loads
      Then no sub-section list shows
      # As production (.nav-primary-bottom is hidden).

  Rule: Obituaries and BestReviews hide the search button by the account menu and keep its space

    Scenario Outline: The account menu on a <page> page
      Given the reader is on a <page> page
      When the masthead shows
      Then the account menu shows <what>

      Examples:
        | page        | what                                                    |
        | Home        | the search button beside the account control            |
        | Obituaries  | the account control, with an empty space for the search |
        | BestReviews | the account control, with an empty space for the search |

  Rule: The masthead condenses when the reader scrolls (1040px and up)

    Scenario: The reader scrolls down
      Given the reader is at the top of the page
      When the reader scrolls past 55px
      Then the full masthead is replaced by the 64px bar pinned to the top
      And the ads under it scroll away

    Scenario: The reader scrolls back to the top
      Given the bar is pinned
      When the reader scrolls back to the top
      Then the full masthead returns, with no shadow

    Scenario: An article page
      Given the reader is on an article
      When the bar is pinned
      Then it shows the section name, the headline and the share buttons

  Rule: The Trending row lines up with the page content (1040px and up)

    Scenario Outline: The masthead at <width>
      Given the page content sits in a 1280px column, centered, with 8px sides
      When the masthead shows at <width>
      Then "TRENDING:" starts <inset> from the left edge, where the content starts
      And the list is clipped the same distance from the right edge
      # padding-inline: max(spacing/100, (100% - 1280px) / 2 + spacing/100)
      # The Top Nav, the rule and the scrolled bar don't move.

      Examples:
        | width  | inset |
        | 1040px | 8px   |
        | 1280px | 8px   |
        | 1440px | 88px  |
        | 1920px | 328px |

  Scenario: More Top Nav items than fit
    Given a site has more Top Nav items than fit (11 on Chicago Tribune and Orlando Sentinel)
    When the masthead shows
    Then the Top Nav keeps its natural width and is clipped at the edges
    # As production does; design-vs-production 9.1.

  Scenario: Keyboard focus near the top of the page
    Given the bar is pinned
    When the reader tabs to a control near the top
    Then the page scrolls so the control is not hidden under the bar
    # scroll-padding-top: 65px.

  Rule: Logged in and ad-free are separate (code, 2026-12-10)
    # loggedIn: the avatar and account menu; adFree: no Sponsorship 1 and no Top Leaderboard
    # Passing only adFree sets both, as before

    Scenario Outline: A <reader> opens a page
      Given a <reader>
      When the page loads
      Then the masthead shows <account>
      And it shows <ads>

      Examples:
        | reader              | account              | ads                                                |
        | logged-out reader   | Subscribe and Log In | Sponsorship 1 (1040px and up) and Top Leaderboard  |
        | standard subscriber | the avatar           | Sponsorship 1 (1040px and up) and Top Leaderboard  |
        | ad-free subscriber  | the avatar           | no ads                                             |
```
