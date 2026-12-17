The tab nav bar. Two variants (`variant`): **`'Default'`**, today's look and the default (the For You feature's ARIA tabs, below), and **`'BlocksDS With Breadcrumbs'`** (DRAFT, Karl, 2026-12-17; see the end of this section), breadcrumbs then links to sibling pages, which carries the **DRAFT COMPONENT** label.

**Default:** Consumer supplies the `tabs` (label, tab id, panel id), the selection (`selectedIndex` + `onChange`, or `defaultSelectedIndex`), the layout's `breakpoint`, and renders the panels itself (`role="tabpanel"`, `id` = the tab's `panelId`, `aria-labelledby` = the tab's `id`).

```js
const { TabNav } = window.mng_web_design_system;
h(TabNav, {
  breakpoint: 'Desktop', 'aria-label': 'Homepage feeds',
  tabs: [{ label: "Editor's Picks", id: 'tab-picks', panelId: 'panel-picks' },
         { label: 'For You', id: 'tab-for-you', panelId: 'panel-for-you' }],
  selectedIndex: i, onChange: setI
})
```

| Prop | Values | Default |
|---|---|---|
| `breakpoint` | `'Desktop'` (640px and up), `'Mobile'` (below 640px) | `'Desktop'` |
| `tabs` | `[{ label, id?, panelId? }]` | Editor's Picks, For You |
| `selectedIndex` / `defaultSelectedIndex` | index | `0` |
| `onChange` | `(index, event) => void` | |
| `aria-label` | name of the tablist | |

Keyboard (WAI-ARIA Tabs pattern, manual activation): Tab reaches only the selected tab; Left / Right move between tabs (wrapping), Home / End go to the first / last; Enter or Space selects. Choosing a tab doesn't move focus; the page's panel follows `aria-controls`.

Renders a full-width bar: `ul role="tablist"` > `li role="presentation"` > `TabNavItem` (`button role="tab"`, `aria-selected`, `aria-controls`). The bar fills its container; Figma's 1280 / 360 widths are the frame sizes.

More tabs than fit (option C1, Karl, 2026-11-24): the bar stays full width; tabs are 8px apart and the tab at the edge always shows part way (if it wouldn't, the gap narrows or widens in 4px steps: 12, 4, 16px, until it shows 35–75%); the side with more tabs fades over 48px; a chevron (36px, 16px arrow-left / arrow-right icon in color/gray/300, no fill or shadow) sits on each side that has more and scrolls about 80% of the visible width, sliding in 250ms ease-in-out (the section menu drawer's speed; instant with reduced motion). The fade ends just inside the chevron so the cut tab still shows. Chevrons are pointer aids (aria-hidden, not in the Tab order); keyboard and screen-reader users move with the arrow keys. Measured again on resize, scroll and when fonts load.

**`'BlocksDS With Breadcrumbs'` (DRAFT, Karl, 2026-12-17)**: Tab Nav With Breadcrumbs from Karl's nav explorations. Not in Figma's Tab Nav yet, not in production. Consumer supplies `crumbs` (the last is the current page), `tabs` (links) and `currentIndex`.

```js
h(TabNav, {
  variant: 'BlocksDS With Breadcrumbs',
  crumbs: [{ label: 'BestReviews', href: '/bestreviews/' }, { label: 'Baby, Kids, & Toys', href: '/bestreviews/baby/' }, { label: 'Car Seats' }],
  tabs: subcategories.map((s) => ({ label: s.name, href: s.url })),   // the category's subcategories, A to Z
  currentIndex: 3                                                    // none on the category's own page
})
h(TabNav, { variant: 'BlocksDS With Breadcrumbs', crumbs: [{ label: 'BestReviews' }], tabs: categories, currentIndex: 0 })  // a section front: no breadcrumbs
```

| Prop | Values | Default |
|---|---|---|
| `crumbs` | `[{ label, href, onClick }]`; fewer than 2 = a section front (no breadcrumbs, the tabs 8px in from each edge) | BestReviews › Baby, Kids, & Toys |
| `tabs` | strings or `{ label, href, onClick, id }` | Baby, Kids, & Toys' 15 sample subcategories |
| `currentIndex` | the current tab, or none | none |
| `label` | the tab nav's name | the category's name |
| `onNavigate(tab, index)` | called instead of following a link | |

Renders `nav aria-label="Breadcrumb"` › `ol` (the last crumb a `span aria-current="page"`), then `nav aria-label=<category>` › a sideways scroller › `ul` › `li` › `a` (every link in the Tab order; `aria-current="page"` on the current one; **not** ARIA tabs, no roving tabindex). Widths come from the component's own box:

- **768px and up, one 48px row:** breadcrumbs 16px in, a 1px × 24px `color/gray/400` divider, then the tabs; only the tabs scroll. **Below 768px, Stacked:** the breadcrumbs on their own 40px row, then the 48px tab row (88px); when the trail doesn't fit, its highest levels drop one at a time and the current page always stays. It never wraps or scrolls.
- **Breadcrumbs:** the Breadcrumbs component's look (Noto Sans Bold, uppercase) at 14 / 22px, `color/gray/min`; a 14px arrow in `color/gray/500` between levels.
- **Tabs:** Noto Sans Regular 14 / 26px, `color/gray/min` (18.4:1); the current one SemiBold with a 3px `color/theme/primary` underline. Hover / Pressed: the label in primary, underlined. Focus: 2px black ring, 3px in.
- **Overflow:** as Top Nav's draft: the Nav Scroll Arrow and a 48px fade at 1280px and up, the fade only below; a focused tab scrolls into view; the current tab is centered on first show.
- **DRAFT COMPONENT label:** centered over the whole component (both rows when Stacked), as Top Nav's draft.
