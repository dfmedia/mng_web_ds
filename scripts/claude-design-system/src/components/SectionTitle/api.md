Section header for homepage blocks and the For You feed (a Section Title, not an eyebrow: Kristen, 2026-12-18; renamed from Section Title / Eyebrow 2026-12-21). Consumer supplies the `title`, the section link (`href`), and for the For You feed header the subhead and the info button's toggletip wiring (`onInfoClick`, `infoExpanded`, `infoControls`). Title family, size and weight follow the page theme's Section Title tokens (`--mng-font-theme-section-title-*`), and so does the look (Underline or Bold): don't pass `style` unless a page must override its theme.

```js
const { SectionTitle } = window.mng_web_design_system;
h(SectionTitle, { title: 'Latest Headlines', href: '/news/' })
h(SectionTitle, { case: 'Title Case', title: 'Best Reviews', href: '/best-reviews/' })
h(SectionTitle, { style: 'Bold', title: 'Sports', href: '/sports/' })   // override the theme's look (rare)
h(SectionTitle, { title: 'While You Were Away', chevron: false, showSubhead: true,
  onInfoClick: toggle, infoExpanded: open, infoControls: 'feed-tip' })
```

| Prop | Values | Default |
|---|---|---|
| `title` | text (Figma Title) | `'Latest Headlines'` |
| `case` | `'All Caps'` (uppercase), `'Title Case'` (as typed) | `'All Caps'` |
| `style` | `'Underline'`, `'Bold'` (Figma Style; not the CSS attribute, see `rootStyle`): overrides the theme's look | the active theme's look (`src/theme-looks.json`: Underline in Bold Coastal, Measured Vibrant and Modern Earthy) |
| `chevron` | boolean: off where the title doesn't link | `true` |
| `showSubhead` | boolean | `false` |
| `subhead` | text | `'Based on what you read.'` |
| `showInfo` | boolean (shown with the subhead) | `true` |
| `href` | section link around title + chevron | |
| `headingLevel` | `'h2'`… | `'h2'` |
| `onInfoClick`, `infoExpanded`, `infoControls`, `infoLabel` | info button (toggletip) | label `'About this feed'` |
| `rootStyle` | inline style for the root | |

Type the title in Title Case ("Latest Headlines"); with `case: 'All Caps'` it shows in uppercase. No outer padding or margins: the block that uses the title sets the space around it. The info button opens the Toggletip (Content=Text, Placement=Bottom), which the consumer renders.
