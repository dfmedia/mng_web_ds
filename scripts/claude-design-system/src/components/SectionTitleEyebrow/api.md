Section header for homepage blocks and the For You feed. Consumer supplies the `title`, the section link (`href`), and for the For You feed header the subhead and the info button's toggletip wiring (`onInfoClick`, `infoExpanded`, `infoControls`). Title family, size and weight follow the page theme's eyebrow tokens, and so does the look (Underline or Bold): don't pass `style` unless a page must override its theme.

```js
const { SectionTitleEyebrow } = window.mng_web_design_system;
h(SectionTitleEyebrow, { title: 'Latest Headlines', href: '/news/' })
h(SectionTitleEyebrow, { style: 'Bold', title: 'Sports', href: '/sports/' })   // override the theme's look (rare)
h(SectionTitleEyebrow, { title: 'While You Were Away', chevron: false, showSubhead: true,
  onInfoClick: toggle, infoExpanded: open, infoControls: 'feed-tip' })
```

| Prop | Values | Default |
|---|---|---|
| `style` | `'Underline'`, `'Bold'` (Figma Style; not the CSS attribute, see `rootStyle`): overrides the theme's look | the active theme's look (`src/theme-looks.json`: Underline in Bold Coastal, Measured Vibrant and Modern Earthy) |
| `chevron` | boolean | `true` |
| `showSubhead` | boolean | `false` |
| `subhead` | text | `'Based on what you read.'` |
| `showInfo` | boolean (shown with the subhead) | `true` |
| `title` | text (shown uppercase) | `'Latest Headlines'` |
| `href` | section link around title + chevron | |
| `headingLevel` | `'h2'`… | `'h2'` |
| `onInfoClick`, `infoExpanded`, `infoControls`, `infoLabel` | info button (toggletip) | label `'About this feed'` |
| `rootStyle` | inline style for the root | |

No outer padding or margins: the block that uses the title sets the space around it. The info button opens the Tooltip (Type=Toggletip, Placement=Bottom), which the consumer renders.
