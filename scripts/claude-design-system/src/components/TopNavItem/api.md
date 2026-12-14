One link in the Masthead's desktop nav row. Normally used through `TopNav` (which wraps each item in a list item); use it alone only inside your own `nav` list. Consumer supplies `label` and `href` (or `onClick`).

```js
const { TopNavItem } = window.mng_web_design_system;
h('li', null, h(TopNavItem, { label: 'Sportsball', href: '/sports/' }))
```

| Prop | Values | Default |
|---|---|---|
| `label` | text, shown as typed in title case | `"News"` |
| `href` | link target | `"#"` |
| `onClick`, `id`, `aria-current`, … | link attributes | |

Renders `<a>`. Noto Sans SemiBold 15 / 26px, `color/gray/min` on the row's `color/gray/max` (18.4:1).
