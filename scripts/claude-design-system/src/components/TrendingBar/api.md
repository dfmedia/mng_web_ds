The Masthead's Trending row (1040px and up): "TRENDING:" and the trending links. `Masthead` draws it (its `trending` and `trendingLabel` props); use it alone when you need the row outside the Masthead. Consumer supplies `items` (with `href` or `onClick`).

```js
const { TrendingBar } = window.mng_web_design_system;
h(TrendingBar, { items: [{ label: 'Storm closes schools', href: '/news/storm/' }, { label: 'Election results', href: '/politics/' }] })
```

| Prop | Values | Default |
|---|---|---|
| `items` | strings or `{ label, href, onClick, id }` | the four Fakeville samples |
| `label` | the text before the list | `"Trending:"` |
| `labelId` | an id for the label; the list is then named by it | none (the list is named "Trending") |

Renders a `div` › label `span` and `<ul>` › `<li>` › `<a>`. Give it the page's full width: its sides line up with the page content column on their own (8px at 1040 and 1280px, 88px at 1440px, 328px at 1920px).
