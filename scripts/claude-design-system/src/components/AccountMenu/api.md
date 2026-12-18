The masthead's account control and its menu. Logged in, the avatar (UserPic) and chevron open a 300px dropdown at every width (full width at 340px and below: `fullWidth`). Logged out, below 1040px the user icon opens a panel that slides in from the right; from 1040px up, Subscribe and Log In show instead. `device: '(all widths)'` with `status: 'loggedOut'` draws Figma's proposed logged-out dropdown (Karl, 2026-12-10; not adopted: Karl, 2026-12-18, the logged-out panel behaves as production at all breakpoints): the user icon opens the same 300px dropdown as logged in, with Subscribe Now and Log In, Contact Us, the marketing slot and the newsletter sign-up. The menu opens and closes itself (Esc, a click on the scrim or tabbing past the last link closes it and returns focus to the avatar); `view` forces a state for documentation.

**The button's name.** Logged in, the trigger is named "Account menu", without the reader's name (2026-12-07); `aria-haspopup="true"` and `aria-expanded` already tell a screen reader it opens a menu, so it doesn't add "dropdown" (production says "Account menu dropdown"). Logged out it's "Log in or subscribe". `accountLabel` overrides either, e.g. to add an alert: `'Account menu, 1 alert'`. The name stays the same when the menu opens and closes.

**The avatar** shows the reader's picture or initials, which come from the reader's login email, outside our platform; when nothing is found, the head-and-shoulders outline shows (`graphic: 'unknown'`). The avatar is decorative to the button's name: it isn't announced, and the name doesn't change with it.

**Extra rows** (`items`, 2026-12-07, for the For You prototype, gap F8): links added at the top of the logged-in menu, before Reader Dashboard, drawn with the menu's own row markup (`li role="none"` > `a role="menuitem"`, the label and the arrow). Opening the menu puts focus on the first link, so on a subscriber's menu that's the first extra row. Choosing an extra row runs its `onClick`, then closes the menu the way Esc does (focus back to the trigger). Logged-out readers see no rows, so `items` doesn't affect them.

```js
const { AccountMenu } = window.mng_web_design_system;
h(AccountMenu, {
  status: 'loggedIn', userType: 'subscriber',
  user: { src: reader.photoUrl, name: 'Gritty McGee', email: 'gritty@gmail.com' },
  subscriptionType: 'Premium Digital Subscriber',
  readerDashboardHref: '/dashboard', onLogOut: logOut, onSearchClick: openSearch,
  items: [{ label: 'For You', href: '/for-you', onClick: showForYou }]   // first row, above Reader Dashboard
})
```

| Prop | Values | Default |
|---|---|---|
| `status` | `'loggedOut'`, `'loggedIn'`, `'alert'` (payment issue panel) | `'loggedIn'` |
| `view` | `'Closed'`, `'Open'` (documentation; leave out in use) | interactive |
| `device` | `'(up to 1039px)'`, `'(1040px and up)'` (logged out), `'(all widths)'` (logged in; logged out, Figma's proposed dropdown, not used: the logged-out panel behaves as production, Karl 2026-12-18) | by status |
| `userType` | `'subscriber'`, `'nonSub'` (Subscribe Now and the "Subscribe for access" links) | `'subscriber'` |
| `user` | `{ src, name, email, initials, graphic, status, alert }` (UserPic) | |
| `userName`, `userEmail`, `subscriptionType` | the Figma text properties (group partner text, "Anonymous User") | sample text |
| `fullWidth` | the open menu spans the screen (340px and below) | `false` |
| `accountLabel` | the trigger's accessible name | logged in `'Account menu'`, logged out `'Log in or subscribe'` |
| `panelLabel` | the open menu's accessible name (the logged-in menu list, the logged-out dialog) | `'Account'` |
| `items` | extra rows before Reader Dashboard: `[{ label, href, onClick }]`; without `href` a row is a button, as Log Out | none |
| `subscribeLabel`, `logInLabel` | the logged-out buttons' labels | `'Subscribe'` (the proposed dropdown: `'Subscribe Now'`), `'Log In'` |
| `*Href`, `on*` | links and handlers for every row and button | |
| `marketing` | content for the marketing slot (at most 268px wide) | none |
| `inline` | draw the open panel in the flow (documentation) | `false` |
