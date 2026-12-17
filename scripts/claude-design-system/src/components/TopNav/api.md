The Masthead's desktop nav row (1040px and up): the site's sections on Home and Article, a section's sub-sections on Section Front and BestReviews. `Masthead` draws it (its `navItems` and `navLabel` props, and `navVariant` for the draft); use it alone when you need the row outside the Masthead. Consumer supplies `items` (with `href` or `onClick`) and, for a sub-section row, `label`.

Two variants (`variant`):

- **`'Default'`**, today's look and the default: what the Masthead and every canvas show unless a page picks the other one.
- **`'BlocksDS Dropdowns'` (DRAFT, Karl, 2026-12-17)**: the Top Nav with click-to-open dropdowns from Karl's nav explorations. It carries the **DRAFT COMPONENT** label over its center wherever it renders. Not in Figma's Top Nav yet, not in production.

```js
const { TopNav } = window.mng_web_design_system;
h(TopNav, { items: [{ label: 'News', href: '/news/' }, { label: 'Sportsball', href: '/sports/', current: true }, 'Obituaries'] })
h(TopNav, { label: 'Things To Do', items: ['Food & Drink', 'Movies', 'Music'] })

// Draft: items with rows open a dropdown (the first row is the section front)
h(TopNav, {
  variant: 'BlocksDS Dropdowns',
  items: [
    { label: 'Business', rows: [{ label: 'Business', href: '/business/' }, { label: 'Real Estate', href: '/real-estate/' }] },
    { label: 'Opinion', href: '/opinion/' },
    { label: 'BestReviews', bestReviews: true, cols: 4, rows: categories.concat([{ label: 'Deals', href: '/deals/', emphasis: true }]),
      footer: { label: 'See all reviews', href: '/bestreviews/' } }
  ],
  currentIndex: 0,
  onOpenChange: (i) => setScrim(i >= 0)
})
```

| Prop | Values | Default |
|---|---|---|
| `variant` | `'Default'`, `'BlocksDS Dropdowns'` (draft) | `'Default'` |
| `items` | strings or `{ label, href, onClick, id, current }`; the draft also takes `rows` (`[{ label, href, onClick, emphasis, children }]`), `cols`, `footer` (`{ label, href }`) and `bestReviews` | the 11 Fakeville sections (draft: 9 sections with sample dropdowns and BestReviews) |
| `label` | the `nav` landmark's name | `"Main"` |
| `currentIndex` | draft: the reader's section (or an item's `current`) | none |
| `panelWidth` | draft: `'item'`, `'full'`, `'mixed'` (see below); `fullWidth: true` = `'full'`; `panelInset` a CSS length for `'full'` | `'item'` |
| `onOpenChange(index, item)` | draft: a dropdown opened, or `-1` when it closed | |
| `onNavigate(item, row)` | draft: called instead of following a link | |
| `defaultOpenIndex` | draft: a dropdown open on first render (previews) | none |

**Default** renders `<nav aria-label>` › `<ul>` › `<li>` › `TopNavItem` (`<a>`). 48px row, items 32px (`spacing/400`) apart, on `color/gray/max`; it keeps its natural width, centered, and clips at both edges when the items don't fit (as production; design-vs-production 9.1).

**BlocksDS Dropdowns** renders `<nav aria-label>` › a sideways scroller › `<ul>` › `<li>`: a link (`<a>`) for an item without rows, a `<button aria-expanded aria-controls>` for one with rows, followed by its panel when open. Widths come from the component's own box, not the window, so it behaves inside fixed-width artboards:

- **Bar:** 48px, `color/gray/max`, a 1px `color/gray/400` rule at the bottom. Items Noto Sans SemiBold 14 / 26px, `color/gray/min` (18.4:1), 12px sides, 8px apart (labels 32px apart); centered when they fit.
- **Current section:** a 3px `color/theme/primary` underline (4.75:1 or more on every site). **Open:** a 3px `color/gray/400` underline and the 12px arrow turned up (0.18s). **Hover / Pressed:** the label in `color/theme/primary`, underlined. **Focus:** 2px `color/gray/black` ring, 3px in.
- **BestReviews** (`bestReviews: true`, the one exception): the item in a `color/theme/tertiary` block, 32px tall, 4px corners; its arrow nudges on hover. Its near-black label passes 4.5:1 on 7 of the 13 site tertiaries; on the others set `--mngds-blocksds-nav-br-label: var(--mng-color-gray-max)`.
- **Overflow:** the bar scrolls sideways. At 1280px and up the side with hidden items shows the Nav Scroll Arrow (circle-left2 / circle-right2, 20px in a 24px target, part of this variant) in a 36px slot and a 48px fade; below 1280px the fade only. Arrows are pointer aids (aria-hidden, out of the Tab order); a focused item scrolls into view.
- **Dropdowns** open on click only (hover never opens one), pull down over 0.56s (`motion/duration/560`, `motion/easing/panel`; a 0.16s fade with reduced motion) and close on Esc, a click outside, focus leaving, following a link, selecting the item again or **scrolling away** (the page more than 8px, or the bar sideways). Layout: `panelWidth: 'item'` anchors the panel under its item at 1040px and up (left edges meet; near the right edge, right edges meet), any column count; the full-width band at 768–1039px; `'full'` is the band from 768px; `'mixed'` hugs 1–2 columns under the item and makes 3–4 the band. Below 768px it's one full-width list. Columns of up to 4 rows (or `cols`), 220px; rows 36px, SemiBold 14 (SectionMenuItem's look). `emphasis` rows are primary, Bold 700 (Deals); `footer` is a row under the columns with the 12px `arrow-right8`; a row with `children` is the **third level**, a header that opens in place.
- **DRAFT COMPONENT label:** centered over the bar, Noto Sans ExtraBold 800, 32px or as large as fits, `#ff00ff`, a heavy drop shadow; hidden from screen readers (`aria-hidden`); `pointer-events: none`, so everything in the menu works under it (Karl, 2026-12-17). It only tells anyone seeing it that the design is incomplete.
