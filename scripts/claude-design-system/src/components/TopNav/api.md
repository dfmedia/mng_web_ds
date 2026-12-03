The Masthead's desktop nav row (1040px and up): the site's sections on Home and Article, a section's sub-sections on Section Front and BestReviews. `Masthead` draws it (its `navItems` and `navLabel` props); use it alone when you need the row outside the Masthead. Consumer supplies `items` (with `href` or `onClick`) and, for a sub-section row, `label`.

```js
const { TopNav } = window.mng_web_design_system;
h(TopNav, { items: [{ label: 'News', href: '/news/' }, { label: 'Sportsball', href: '/sports/', current: true }, 'Obituaries'] })
h(TopNav, { label: 'Things To Do', items: ['Food & Drink', 'Movies', 'Music'] })
```

| Prop | Values | Default |
|---|---|---|
| `items` | strings or `{ label, href, onClick, id, current }` | the 11 Fakeville sections |
| `label` | the `nav` landmark's name | `"Main"` |

Renders `<nav aria-label>` › `<ul>` › `<li>` › `TopNavItem` (`<a>`). 48px row, items 32px (`spacing/400`) apart, on `color/gray/max`; it keeps its natural width, centered, and clips at both edges when the items don't fit (as production; design-vs-production 9.1).
