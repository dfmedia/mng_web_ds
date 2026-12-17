The site header for every WordPress page type (`page`: Home, SectionFront, Article, Obituaries, Dashboard). Place it as the **first child of the page's scrolling wrapper** (for example `body` or the page column): it renders the top-of-page masthead in the flow, followed by the condensed masthead (the 64px bar; on Obituaries the bar and the obituary search), which sticks to the top once the reader scrolls (production's headroom behavior). The device follows the rendered width; the consumer supplies whether the reader is a subscriber (`adFree`), and handlers for the menu, account, search, Subscribe and Log In.

```js
const { Masthead } = window.mng_web_design_system;
h(Masthead, { onMenuClick: openSections, onSearchClick: openSearch })               // anonymous: ads, Subscribe / Log In
h(Masthead, { adFree: true, user: { name: 'Gina Moreno' }, onAccountClick: open })  // subscriber: no ads, avatar
h(Masthead, { loggedIn: true, user: { name: 'Gina Moreno' } })                     // standard subscriber: avatar, with ads
h(Masthead, { adFree: true, user, accountItems: [{ label: 'For You', href: '/for-you' }] })  // an extra first row in the account menu
h(Masthead, { page: 'Article', sectionName: 'Sports', articleTitle: headline, onShare: share })  // article page
h(Masthead, { page: 'Obituaries', onObitsSearch: findObit, submitObituaryHref: '/submit' })     // Endless Tributes obituaries (search hidden, its space kept)
h(Masthead, { page: 'BestReviews', adFree: true, navItems: categoryLinks })                   // BestReviews: categories as sub-sections, search hidden, its space kept
h(Masthead, { page: 'BestReviews', sectionHref: '/bestreviews/', skipTo: '#main' })         // a sub-section: the name links back; the skip link targets the page's main
h(Masthead, { page: 'Dashboard', user, onDashboardMenuClick: toggle })                          // Reader Dashboard: logged in, no ads
h(Masthead, { state: 'Scrolled', device: 'XL-Desktop' })                             // documentation: one Figma variant
```

| Prop | Values | Default |
|---|---|---|
| `page` | `'Home'`, `'SectionFront'`, `'BestReviews'`, `'Article'`, `'Obituaries'`, `'Dashboard'` | `'Home'` |
| `showSearch` | the search button beside the account menu (AccountMenu's `showSearch`) | shown; hidden on Obituaries (as production) and BestReviews, its space kept |
| `sectionName` | Section Front, BestReviews, Article: the section name (weather row at 1040px and up, wrapping in its column on Section Front and BestReviews; Article's condensed bar) | `'Section Name'`; BestReviews `'BestReviews'` |
| `sectionHref`, `onSectionClick` | Section Front, BestReviews, Article: make the section name (and Article's condensed-bar section) a link to its section front, in the name's color and type, no underline (production links it on article pages; a Section Front's own name stays plain) | plain text |
| `skipTo` | "Skip to content" target, the page's main content (WCAG 2.4.1). Following the link moves focus there (`tabindex="-1"` added if needed) | `'#content'`, as production |
| `skipLabel`, `onSkip`, `showSkipLink` | the skip link's text, a click handler (`e.preventDefault()` to handle it yourself), and `false` to leave it out (only if the page has its own) | `'Skip to content'`, shown |
| `skipLinkFocused` | documentation: show the skip link as when focused (Figma "Skip link focused") | `false` |
| `articleTitle` | Article: the headline in the condensed bar at 1040px and up (one line, ellipsis); `''` hides it | the Figma sample |
| `onShare(network, e)`, `onSave`, `saved` | Article share bar (the `SocialButtons` component): `network` is `'Facebook'`, `'Reddit'`, `'X'`, `'Email'`, `'Link'` or `'Gift'`; `saved` / `onSave` are Save's state | |
| `shareTheme`, `shareNetworks` | passed to `SocialButtons` as `theme` and `networks` | `'Bold Coastal'`; Facebook, Reddit, X, Email, Link, Gift |
| `pageTitle` | Obituaries: the page title | `'Obituaries'` |
| `obitsSearchPlaceholder`, `onObitsSearch(query)`, `onObitsFilter` | Obituaries: the search form (`role="search"`, labelled input) and the filter button | `'Search Obituaries by Name'` |
| `submitObituaryHref`, `onSubmitObituary` | Obituaries: Submit an Obituary | `'#'` |
| `dashboardLabel`, `onDashboardMenuClick`, `dashboardMenuOpen` | Dashboard below 800px: the NavMenu button (`aria-expanded`) | `'Reader Dashboard'` |
| `adFree` | no Sponsorship 1 or Top Leaderboard (AdFree / AdFree-Scrolled). Passed alone, it also logs the reader in (as before 2026-12-10). Dashboard is always logged in and ad-free | `false` |
| `loggedIn` | the avatar and account menu instead of Subscribe / Log In, separate from `adFree`: a standard subscriber is `loggedIn: true, adFree: false` | the value of `adFree` |
| `device` | `'XL-Desktop'`, `'LG-TabletH'`, `'MD-TabletV'`, `'SM-Mobile'`, `'XS-Fold'` | from the width |
| `state` | `'Default'`, `'AdFree'`, `'Scrolled'`, `'AdFree-Scrolled'` (documentation: renders that variant only, no sticking) | unset |
| `sticky` | the condensed bar appears on scroll; also sets `scroll-padding-top: 65px` on the scroll root, so focused controls and the skip link's target land below the pinned bar (WCAG 2.4.11) | `true` |
| `scrollThreshold` | px of scroll before the condensed masthead appears | Home, Section Front, BestReviews, Article: `55` at 1040px and up (production's headroom offset), `1` below. Obituaries, Dashboard: when the whole masthead has scrolled away |
| `scrollRoot` | scroll container element, when it isn't the page | viewport |
| `ads`, `renderAd(name)` | show or replace the Sponsorship 1 / Top Leaderboard placeholders | `true` |
| `navItems`, `trending` | strings or `{ label, href, onClick }`. On Section Front and BestReviews, `navItems` are the sub-section list items | the Figma sample (Section Front: its sub-sections; BestReviews: its categories, then Deals) |
| `navVariant`, `navProps` | 1040px and up: `'BlocksDS Dropdowns'` picks Top Nav's DRAFT variant with dropdowns (it shows the DRAFT COMPONENT label; `navItems` can then carry `rows`, `cols`, `footer`, `bestReviews`); `navProps` passes its other props (`currentIndex`, `panelWidth`, `onOpenChange`…). See `TopNav` | today's Top Nav |
| `date`, `temperature`, `eEditionLabel`, `eEditionHref` | weather bug text (1040px and up; `WeatherBug`, Location = Masthead) | the Figma sample |
| `eveningEdition`, `eveningLabel`, `eveningHref` | the second e-Edition link (several markets) | off |
| `user` | `{ name, initials, imageSrc, status, alert }`: the subscriber's avatar (UserPic Small, 30px); `status: 'Active'` and `alert` show its dots. The picture or initials come from the reader's login email, outside our platform (when nothing is found, the head-and-shoulders outline); the avatar is decorative to the account button's name | initials of "Reader" |
| `onMenuClick`, `menuOpen`, `menuId` | the All Sections / hamburger button (`aria-expanded`, `aria-controls`) | |
| `onSearchClick`, `onSubscribe`, `onLogIn`, `subscribeHref`, `logInHref`, `onAccountClick` | actions | |
| `accountLabel` | the account button's accessible name (AccountMenu's `accountLabel`; since 2026-12-07 the Masthead passes it on) | logged in `'Account menu'` (no reader name), logged out `'Log in or subscribe'` |
| `panelLabel` | the open account menu's accessible name (AccountMenu's `panelLabel`) | `'Account'` |
| `accountItems` | extra rows at the top of the logged-in account menu, before Reader Dashboard (AccountMenu's `items`): `[{ label, href, onClick }]`. The first one gets focus when the menu opens; choosing one closes the menu as Esc does | none |
| `logo`, `siteName`, `homeHref` | replace the Fakeville Daily News placeholder | placeholder |

Renders "Skip to content" first (an `a` to `skipTo`, visually hidden until focused, at the top left of the full masthead), then `header` (top of the page, with the Top Nav as `nav aria-label="Main"`, or the section name and its sub-section nav, labelled with the section name, on a Section Front or BestReviews) and the sticky bar after it. While the bar is hidden it has `visibility: hidden` and `aria-hidden`, so keyboard and screen-reader users meet one set of controls at a time.
